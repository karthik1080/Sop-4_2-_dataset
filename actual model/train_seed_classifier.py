# %% [markdown]
# # Moong seed classifier: 5-fold cross-validation -> accuracy -> final model
# Runs as a normal script (`python train_seed_classifier.py`) or cell by cell
# in VS Code / Jupyter (each `# %%` line starts a cell).
#
# ResNet18 pretrained on ImageNet, fine-tuned on our 5 classes at 320px, with
# label smoothing + dropout, and test-time augmentation (TTA) when predicting.
# Uses only the 443 real seeds (synthetic copies dropped); rare classes are
# balanced by sampling + random rotation/flip instead. Every image is tested
# exactly once across the 5 folds, so the accuracy covers the whole dataset.

# %% 1. Imports and settings
import os, re, time, random, shutil
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from PIL import Image
from torch.utils.data import Dataset, DataLoader, WeightedRandomSampler
from torchvision import models, transforms
from sklearn.model_selection import StratifiedGroupKFold
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

HERE = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.getcwd()
DATA_DIR = os.path.join(HERE, "dataset")
MISS_DIR = os.path.join(HERE, "misclassified")
EPOCHS = int(os.environ.get("EPOCHS", 15))
FOLDS = int(os.environ.get("FOLDS", 5))
FOLDS_TO_RUN = int(os.environ.get("FOLDS_TO_RUN", FOLDS))   # e.g. 1 for a quick check
TRAIN_FINAL = os.environ.get("TRAIN_FINAL", "1") == "1"    # retrain on all data at the end
USE_SYNTHETIC = os.environ.get("USE_SYNTHETIC", "0") == "1" # 0 = real seeds only; balance by sampling
IMG_SIZE = 320
BATCH_SIZE = 16
LR = 3e-4
SEED = 42

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
torch.set_num_threads(os.cpu_count() or 4)
print("Device:", device)

def set_seed(s):
    random.seed(s); np.random.seed(s); torch.manual_seed(s)

# %% 2. Load labels and work out which real seed each image comes from
df = pd.read_csv(os.path.join(DATA_DIR, "labels.csv"))

# Synthetic images are edited copies of a real seed. They MUST go on the same
# side of the split as that seed, otherwise the test set leaks into training.
source_of = {}
with open(os.path.join(DATA_DIR, "dataset_sources.md"), encoding="utf-8") as f:
    for line in f:
        m = re.match(r"\|\s*(\S+\.png)\s*\|.*\|\s*Synthetic\s*\|\s*made from \*\*(\S+\.png)\*\*", line)
        if m:
            source_of[m.group(1)] = m.group(2)

def root_seed(name):
    while name in source_of:          # follow chains (synthetic made from synthetic)
        name = source_of[name]
    return name

df["group"] = df["image"].map(root_seed)
if not USE_SYNTHETIC:   # drop the copies; balanced sampling + augmentation replace them
    df = df[~df["image"].isin(source_of)].reset_index(drop=True)
classes = sorted(df["label"].unique())
df["y"] = df["label"].map({c: i for i, c in enumerate(classes)})
print(f"{len(df)} images, {len(classes)} classes, {df['group'].nunique()} unique real seeds")
print(df["label"].value_counts().to_string())

# %% 3. Load every image once into RAM, plus transforms
print("Loading images...")
ALL_IMGS = [Image.open(os.path.join(DATA_DIR, n)).convert("RGB").resize((352, 352))
            for n in df["image"]]
MEAN, STD = [0.485, 0.456, 0.406], [0.229, 0.224, 0.225]
train_tf = transforms.Compose([
    transforms.RandomResizedCrop(IMG_SIZE, scale=(0.8, 1.0)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomVerticalFlip(),
    transforms.RandomRotation(180),                  # a seed has no "up"
    transforms.ColorJitter(0.15, 0.15, 0.1, 0.02),   # keep small: colour matters (discolored class)
    transforms.ToTensor(),
    transforms.Normalize(MEAN, STD),
])
test_tf = transforms.Compose([transforms.Resize(IMG_SIZE), transforms.ToTensor(),
                              transforms.Normalize(MEAN, STD)])

class SeedDataset(Dataset):
    def __init__(self, idx, tf):
        self.idx, self.tf = list(idx), tf
    def __len__(self):
        return len(self.idx)
    def __getitem__(self, i):
        j = self.idx[i]
        return self.tf(ALL_IMGS[j]), int(df["y"].iloc[j]), j

# %% 4. Model, training and TTA prediction
def make_model():
    m = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)  # downloads ~45 MB once
    m.fc = nn.Sequential(nn.Dropout(0.3), nn.Linear(m.fc.in_features, len(classes)))
    return m.to(device)

def train(idx, tag):
    set_seed(SEED)
    model = make_model()
    ys = df["y"].iloc[idx].to_numpy()
    # Balanced sampling: every class is drawn equally often, so a rare seed is seen
    # several times per epoch, each time with a different random rotation/flip/crop.
    counts = np.bincount(ys, minlength=len(classes))
    sampler = WeightedRandomSampler(torch.tensor(1.0 / counts[ys], dtype=torch.double),
                                    num_samples=len(idx), replacement=True)
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)  # no class weights: sampler balances
    opt = torch.optim.AdamW(model.parameters(), lr=LR, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=EPOCHS)
    dl = DataLoader(SeedDataset(idx, train_tf), batch_size=BATCH_SIZE, sampler=sampler)
    for epoch in range(1, EPOCHS + 1):
        model.train()
        t0, tot_loss, correct, seen = time.time(), 0.0, 0, 0
        for x, y, _ in dl:
            x, y = x.to(device), y.to(device)
            opt.zero_grad()
            out = model(x)
            loss = criterion(out, y)
            loss.backward()
            opt.step()
            tot_loss += loss.item() * len(y); correct += (out.argmax(1) == y).sum().item(); seen += len(y)
        sched.step()
        print(f"[{tag}] epoch {epoch:2d}/{EPOCHS}  loss {tot_loss/seen:.4f}  "
              f"train acc {correct/seen:.3f}  ({time.time()-t0:.0f}s)")
    return model

def predict_tta(model, idx):
    """Average softmax over 8 views: 4 rotations x (plain, mirrored)."""
    model.eval()
    out_idx, out_pred = [], []
    with torch.no_grad():
        for x, _, j in DataLoader(SeedDataset(idx, test_tf), batch_size=BATCH_SIZE):
            x = x.to(device)
            probs = sum(model(torch.rot90(v, k, dims=(2, 3))).softmax(1)
                        for v in (x, x.flip(3)) for k in range(4))
            out_pred += probs.argmax(1).cpu().tolist(); out_idx += j.tolist()
    return out_idx, out_pred

# %% 5. Cross-validation: each fold trains on 80% and tests on the other 20%
sgkf = StratifiedGroupKFold(n_splits=FOLDS, shuffle=True, random_state=SEED)
oof_pred = np.full(len(df), -1)        # out-of-fold prediction for every image
fold_accs = []
for fold, (tr, te) in enumerate(sgkf.split(df, df["y"], groups=df["group"]), 1):
    if fold > FOLDS_TO_RUN:
        break
    assert not set(df["group"].iloc[tr]) & set(df["group"].iloc[te]), "group leak!"
    print(f"\n===== Fold {fold}/{FOLDS}: train {len(tr)}, test {len(te)} =====")
    model = train(tr, f"fold {fold}")
    idx, pred = predict_tta(model, te)
    oof_pred[idx] = pred
    acc = accuracy_score(df["y"].iloc[idx], pred)
    fold_accs.append(acc)
    print(f"Fold {fold} test accuracy: {acc*100:.2f}%")

# %% 6. Results over all tested images
done = oof_pred >= 0
y_true, y_pred = df["y"].to_numpy()[done], oof_pred[done]
print("\n================ RESULTS ================")
print("Per-fold accuracy:", ", ".join(f"{a*100:.1f}%" for a in fold_accs))
print(f"MEAN ACCURACY: {np.mean(fold_accs)*100:.2f}% +/- {np.std(fold_accs)*100:.2f}%")
print(f"Overall: {(y_true==y_pred).sum()}/{len(y_true)} images correct\n")
print(classification_report(y_true, y_pred, labels=range(len(classes)),
                            target_names=classes, digits=3, zero_division=0))
cm = confusion_matrix(y_true, y_pred, labels=range(len(classes)))
print("Confusion matrix (rows = true, cols = predicted):")
print(pd.DataFrame(cm, index=classes, columns=classes).to_string())

# %% 7. Copy misclassified images into misclassified/<true>_as_<predicted>/ to inspect
shutil.rmtree(MISS_DIR, ignore_errors=True)
n_miss = 0
for i in np.where(done & (oof_pred != df["y"].to_numpy()))[0]:
    folder = os.path.join(MISS_DIR, f"{df['label'].iloc[i]}_as_{classes[oof_pred[i]]}")
    os.makedirs(folder, exist_ok=True)
    shutil.copy(os.path.join(DATA_DIR, df["image"].iloc[i]), folder)
    n_miss += 1
print(f"\nCopied {n_miss} misclassified images into {MISS_DIR}")

# %% 8. Train a final model on ALL images and save it (the CV score above is its estimate)
if TRAIN_FINAL:
    print("\n===== Training final model on all images =====")
    final = train(np.arange(len(df)), "final")
    torch.save({"state_dict": final.state_dict(), "classes": classes, "img_size": IMG_SIZE},
               os.path.join(HERE, "seed_classifier.pt"))
    print("Saved model to seed_classifier.pt")
