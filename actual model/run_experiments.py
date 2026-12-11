# %% [markdown]
# # Moong seed classifier - experiments for the paper
#
# Runs every experiment with the SAME 5 folds (split by seed, real images tested),
# saves the results, and builds the tables and figures for the paper.
#
#   E1  Model comparison on the cleaned images: ResNet-18, EfficientNet-B0, MobileNetV3-Large
#   E2  Effect of image cleaning: ResNet-18 on crop-only images vs cleaned images
#   E3  Effect of synthetic images: ResNet-18 trained with vs without synthetic copies
#   E4  Effect of test-time augmentation (TTA): measured inside every run (8 views vs 1 view)
#   +   Grad-CAM heatmaps (ResNet-18, cleaned) and speed / size of each model
#
# Usage (from the "actual model" folder):
#   python run_experiments.py                    # everything (several hours on CPU)
#   set EXPERIMENTS=resnet18_clean,effnetb0_clean   (Windows)  -> only these
#   set EPOCHS=1 & set FOLDS_TO_RUN=1             -> quick test (saved in results_quick_test/)
# Finished experiments are saved in results/ and skipped on the next run, so you can
# stop and restart at any time.

# %% 1. Imports and settings
import os, re, time, json, math, random, csv
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from PIL import Image
from torch.utils.data import Dataset, DataLoader, WeightedRandomSampler
from torchvision import models, transforms
from sklearn.model_selection import StratifiedGroupKFold
from sklearn.metrics import accuracy_score, f1_score, classification_report, confusion_matrix
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

HERE = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.getcwd()
CLEAN_DIR = os.path.join(HERE, "dataset")              # 524 cleaned images (442 real + 82 synthetic)
CROP_DIR = os.path.join(HERE, "dataset_crop_only")     # the 442 real seeds, cropped only (no cleaning)
OUT = os.path.join(HERE, "results")
EPOCHS = int(os.environ.get("EPOCHS", 15))
FOLDS = 5
FOLDS_TO_RUN = int(os.environ.get("FOLDS_TO_RUN", FOLDS))
IMG_SIZE, BATCH_SIZE, LR, SEED = 320, 16, 3e-4, 42
PRETRAINED = os.environ.get("PRETRAINED", "1") == "1"   # ImageNet weights (download once)
if EPOCHS != 15 or FOLDS_TO_RUN != FOLDS:   # quick test runs never mix with the real results
    OUT = os.path.join(HERE, "results_quick_test")
os.makedirs(OUT, exist_ok=True)

EXPERIMENTS = {
    # name                 model          images   synthetic copies in training
    "resnet18_clean":     ("resnet18",    "clean", False),   # baseline (your current setup)
    "effnetb0_clean":     ("effnet_b0",   "clean", False),
    "mobilenetv3_clean":  ("mobilenet_v3","clean", False),
    "resnet18_croponly":  ("resnet18",    "crop",  False),
    "resnet18_synthetic": ("resnet18",    "clean", True),
    "effnetb0_croponly":  ("effnet_b0",   "crop",  False),   # cleaning test with the best model
    "effnetb0_synthetic": ("effnet_b0",   "clean", True),    # synthetic test with the best model
}
# each experiment is compared (McNemar) with the same model on cleaned images, or with the baseline
COMPARE_WITH = {"effnetb0_croponly": "effnetb0_clean", "effnetb0_synthetic": "effnetb0_clean"}
RUN = [e.strip() for e in os.environ.get("EXPERIMENTS", ",".join(EXPERIMENTS)).split(",") if e.strip()]
BASELINE = "resnet18_clean"

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
torch.set_num_threads(os.cpu_count() or 4)
print("Device:", device, "| epochs:", EPOCHS, "| experiments:", RUN)

def set_seed(s):
    random.seed(s); np.random.seed(s); torch.manual_seed(s)
    if torch.cuda.is_available(): torch.cuda.manual_seed_all(s)

# %% 2. Labels, real vs synthetic, and ONE fixed set of folds for every experiment
lab = pd.read_csv(os.path.join(CLEAN_DIR, "labels.csv"))
source_of = {}
with open(os.path.join(CLEAN_DIR, "dataset_sources.md"), encoding="utf-8") as f:
    for line in f:
        m = re.match(r"\|\s*(\S+\.png)\s*\|.*\|\s*Synthetic\s*\|\s*made from \*\*(\S+\.png)\*\*", line)
        if m: source_of[m.group(1)] = m.group(2)
def root_seed(n):
    while n in source_of: n = source_of[n]
    return n
lab["seed"] = lab["image"].map(root_seed)
lab["synthetic"] = lab["image"].isin(source_of)
classes = sorted(lab["label"].unique())
lab["y"] = lab["label"].map({c: i for i, c in enumerate(classes)})
real = lab[~lab["synthetic"]].reset_index(drop=True)
synth = lab[lab["synthetic"]].reset_index(drop=True)
print(f"{len(real)} real images, {len(synth)} synthetic, classes: {classes}")

sgkf = StratifiedGroupKFold(n_splits=FOLDS, shuffle=True, random_state=SEED)
FOLD_SPLITS = list(sgkf.split(real, real["y"], groups=real["seed"]))   # indices into `real`
fold_of = np.zeros(len(real), int)
for k, (_, te) in enumerate(FOLD_SPLITS, 1): fold_of[te] = k
pd.DataFrame({"image": real["image"], "label": real["label"], "fold": fold_of}).to_csv(os.path.join(OUT, "folds.csv"), index=False)

# %% 3. Images and transforms
MEAN, STD = [0.485, 0.456, 0.406], [0.229, 0.224, 0.225]
train_tf = transforms.Compose([
    transforms.RandomResizedCrop(IMG_SIZE, scale=(0.8, 1.0)),
    transforms.RandomHorizontalFlip(), transforms.RandomVerticalFlip(),
    transforms.RandomRotation(180),
    transforms.ColorJitter(0.15, 0.15, 0.1, 0.02),
    transforms.ToTensor(), transforms.Normalize(MEAN, STD)])
test_tf = transforms.Compose([transforms.Resize(IMG_SIZE), transforms.ToTensor(), transforms.Normalize(MEAN, STD)])
_cache = {}
def load(folder, name):
    k = (folder, name)
    if k not in _cache:
        _cache[k] = Image.open(os.path.join(folder, name)).convert("RGB").resize((352, 352))
    return _cache[k]

class SeedDS(Dataset):
    def __init__(self, items, tf): self.items, self.tf = items, tf      # items: list of (folder, name, y)
    def __len__(self): return len(self.items)
    def __getitem__(self, i):
        folder, name, y = self.items[i]
        return self.tf(load(folder, name)), y, i

# %% 4. Models
def make_model(arch, pretrained=PRETRAINED):
    n = len(classes)
    if arch == "resnet18":
        m = models.resnet18(weights=models.ResNet18_Weights.DEFAULT if pretrained else None)
        m.fc = nn.Sequential(nn.Dropout(0.3), nn.Linear(m.fc.in_features, n)); cam_layer = m.layer4
    elif arch == "effnet_b0":
        m = models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.DEFAULT if pretrained else None)
        m.classifier = nn.Sequential(nn.Dropout(0.3), nn.Linear(m.classifier[1].in_features, n)); cam_layer = m.features[-1]
    elif arch == "mobilenet_v3":
        m = models.mobilenet_v3_large(weights=models.MobileNet_V3_Large_Weights.DEFAULT if pretrained else None)
        m.classifier[-1] = nn.Linear(m.classifier[-1].in_features, n); cam_layer = m.features[-1]
    else:
        raise ValueError(arch)
    return m.to(device), cam_layer

def train(arch, items):
    set_seed(SEED)
    model, _ = make_model(arch)
    ys = np.array([y for _, _, y in items])
    counts = np.bincount(ys, minlength=len(classes))
    sampler = WeightedRandomSampler(torch.tensor(1.0 / counts[ys], dtype=torch.double),
                                    num_samples=len(items), replacement=True)
    crit = nn.CrossEntropyLoss(label_smoothing=0.1)
    opt = torch.optim.AdamW(model.parameters(), lr=LR, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=EPOCHS)
    dl = DataLoader(SeedDS(items, train_tf), batch_size=BATCH_SIZE, sampler=sampler)
    for ep in range(1, EPOCHS + 1):
        model.train(); t0 = time.time(); tot = cor = seen = 0
        for x, y, _ in dl:
            x, y = x.to(device), y.to(device)
            opt.zero_grad(); out = model(x); loss = crit(out, y); loss.backward(); opt.step()
            tot += loss.item() * len(y); cor += (out.argmax(1) == y).sum().item(); seen += len(y)
        sched.step()
        print(f"    epoch {ep:2d}/{EPOCHS} loss {tot/seen:.4f} train acc {cor/seen:.3f} ({time.time()-t0:.0f}s)", flush=True)
    return model

@torch.no_grad()
def predict(model, items):
    """Returns probabilities from 1 view and from 8 views (4 rotations x mirror)."""
    model.eval(); p1, p8 = [], []
    for x, _, _ in DataLoader(SeedDS(items, test_tf), batch_size=BATCH_SIZE):
        x = x.to(device)
        p1.append(model(x).softmax(1).cpu())
        p8.append((sum(model(torch.rot90(v, k, dims=(2, 3))).softmax(1)
                       for v in (x, x.flip(3)) for k in range(4)) / 8).cpu())
    return torch.cat(p1).numpy(), torch.cat(p8).numpy()

# %% 5. Grad-CAM (which part of the seed the model looks at)
def gradcam(model, layer, x, target):
    acts, grads = {}, {}
    def fwd(m, i, o):
        acts["a"] = o
        o.register_hook(lambda g: grads.__setitem__("g", g))
    h = layer.register_forward_hook(fwd)
    model.eval(); model.zero_grad()
    out = model(x); out[0, target].backward()
    h.remove()
    w = grads["g"].mean(dim=(2, 3), keepdim=True)
    cam = torch.relu((w * acts["a"]).sum(1))[0].detach().cpu().numpy()
    cam = np.array(Image.fromarray(cam).resize((IMG_SIZE, IMG_SIZE), Image.BILINEAR))
    return (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)

def save_cams(model, layer, items, pred, fold):
    """Keep a few correct and wrong examples per class from this fold's test set."""
    rows = []
    d = os.path.join(OUT, "gradcam_cache"); os.makedirs(d, exist_ok=True)
    for i, (folder, name, y) in enumerate(items):
        ok = pred[i] == y
        if sum(1 for r in rows if r["y"] == y and r["ok"] == ok) >= (3 if ok else 2): continue
        x = test_tf(load(folder, name)).unsqueeze(0).to(device).requires_grad_(True)
        cam = gradcam(model, layer, x, int(pred[i]))
        np.save(os.path.join(d, name.replace(".png", ".npy")), cam)
        rows.append({"image": name, "y": int(y), "pred": int(pred[i]), "ok": bool(ok), "fold": fold})
    return rows

# %% 6. Run one experiment
def run_experiment(name):
    arch, imgs, use_syn = EXPERIMENTS[name]
    d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
    if os.path.exists(os.path.join(d, "metrics.json")):
        print(f"\n### {name}: already done, skipping"); return
    folder = CLEAN_DIR if imgs == "clean" else CROP_DIR
    oof = []; fold_rows = []; cam_rows = []
    for k, (tr, te) in enumerate(FOLD_SPLITS, 1):
        if k > FOLDS_TO_RUN: break
        tr_items = [(folder, real["image"][i], int(real["y"][i])) for i in tr]
        if use_syn:
            train_seeds = set(real["seed"].iloc[tr])
            tr_items += [(CLEAN_DIR, r.image, int(r.y)) for r in synth.itertuples() if r.seed in train_seeds]
        te_items = [(folder, real["image"][i], int(real["y"][i])) for i in te]
        assert not set(real["seed"].iloc[tr]) & set(real["seed"].iloc[te]), "seed leak!"
        print(f"\n### {name} | fold {k}/{FOLDS} | train {len(tr_items)} | test {len(te_items)}", flush=True)
        t0 = time.time(); model = train(arch, tr_items); train_min = (time.time() - t0) / 60
        p1, p8 = predict(model, te_items)
        y = np.array([t[2] for t in te_items])
        for j, it in enumerate(te_items):
            oof.append({"image": it[1], "fold": k, "y": int(y[j]),
                        "pred_1view": int(p1[j].argmax()), "pred_tta": int(p8[j].argmax()),
                        **{f"p_{c}": float(p8[j][ci]) for ci, c in enumerate(classes)}})
        fr = {"fold": k, "acc_tta": accuracy_score(y, p8.argmax(1)), "acc_1view": accuracy_score(y, p1.argmax(1)),
              "macro_f1_tta": f1_score(y, p8.argmax(1), average="macro", labels=range(len(classes)), zero_division=0),
              "macro_f1_1view": f1_score(y, p1.argmax(1), average="macro", labels=range(len(classes)), zero_division=0),
              "train_minutes": train_min}
        fold_rows.append(fr)
        print(f"    fold {k}: acc {fr['acc_tta']*100:.1f}% (TTA) / {fr['acc_1view']*100:.1f}% (1 view), "
              f"macro F1 {fr['macro_f1_tta']:.3f}", flush=True)
        if name == BASELINE:
            layer = model.layer4 if arch == "resnet18" else model.features[-1]
            cam_rows += save_cams(model, layer, te_items, p8.argmax(1), k)
    oof = pd.DataFrame(oof); oof.to_csv(os.path.join(d, "oof_predictions.csv"), index=False)
    folds = pd.DataFrame(fold_rows); folds.to_csv(os.path.join(d, "per_fold.csv"), index=False)
    if cam_rows: pd.DataFrame(cam_rows).to_csv(os.path.join(OUT, "gradcam_cache", "index.csv"), index=False)
    yt, yp = oof["y"].to_numpy(), oof["pred_tta"].to_numpy()
    rep = classification_report(yt, yp, labels=range(len(classes)), target_names=classes, output_dict=True, zero_division=0)
    cm = confusion_matrix(yt, yp, labels=range(len(classes)))
    metrics = {
        "experiment": name, "model": arch, "images": imgs, "synthetic_in_training": use_syn, "epochs": EPOCHS,
        "acc_mean": folds["acc_tta"].mean(), "acc_std": folds["acc_tta"].std(ddof=0),
        "acc_1view_mean": folds["acc_1view"].mean(), "acc_1view_std": folds["acc_1view"].std(ddof=0),
        "macro_f1_mean": folds["macro_f1_tta"].mean(), "macro_f1_std": folds["macro_f1_tta"].std(ddof=0),
        "macro_f1_1view_mean": folds["macro_f1_1view"].mean(),
        "overall_correct": int((yt == yp).sum()), "overall_n": int(len(yt)),
        "per_class": {c: {k: rep[c][k] for k in ("precision", "recall", "f1-score", "support")} for c in classes},
        "confusion_matrix": cm.tolist(), "train_minutes_total": folds["train_minutes"].sum(),
    }
    json.dump(metrics, open(os.path.join(d, "metrics.json"), "w"), indent=2)
    print(f"\n### {name} DONE: accuracy {metrics['acc_mean']*100:.2f}% +/- {metrics['acc_std']*100:.2f}%, "
          f"macro F1 {metrics['macro_f1_mean']:.3f}")
    print(classification_report(yt, yp, labels=range(len(classes)), target_names=classes, digits=3, zero_division=0))

for name in RUN:
    run_experiment(name)

# %% 7. Speed and size of each model (CPU, one image)
def speed_table():
    rows = []
    cpu = torch.device("cpu")
    for arch in ("resnet18", "effnet_b0", "mobilenet_v3"):
        m, _ = make_model(arch, pretrained=False); m = m.to(cpu).eval()
        params = sum(p.numel() for p in m.parameters())
        tmp = os.path.join(OUT, "_tmp.pt"); torch.save(m.state_dict(), tmp)
        size_mb = os.path.getsize(tmp) / 1e6; os.remove(tmp)
        x = torch.randn(1, 3, IMG_SIZE, IMG_SIZE)
        with torch.no_grad():
            for _ in range(5): m(x)
            t = []
            for _ in range(30):
                t0 = time.perf_counter(); m(x); t.append(time.perf_counter() - t0)
            x8 = torch.randn(8, 3, IMG_SIZE, IMG_SIZE); t8 = []
            for _ in range(10):
                t0 = time.perf_counter(); m(x8); t8.append(time.perf_counter() - t0)
        rows.append({"model": arch, "parameters_millions": params / 1e6, "file_size_MB": size_mb,
                     "cpu_ms_per_image_1view": 1000 * np.median(t), "cpu_ms_per_image_tta8": 1000 * np.median(t8)})
    df = pd.DataFrame(rows); df.to_csv(os.path.join(OUT, "speed_and_size.csv"), index=False)
    print("\nSpeed and size (CPU):\n", df.round(2).to_string(index=False))
speed_table()

# %% 8. Summary table, significance tests and figures
def mcnemar(a_ok, b_ok):
    """Exact McNemar test on paired right/wrong outcomes (two-sided p-value)."""
    b = int(np.sum(a_ok & ~b_ok)); c = int(np.sum(~a_ok & b_ok)); n = b + c
    if n == 0: return 1.0, b, c
    p = sum(math.comb(n, i) for i in range(0, min(b, c) + 1)) / 2 ** n * 2
    return min(1.0, p), b, c

done = [e for e in EXPERIMENTS if os.path.exists(os.path.join(OUT, e, "metrics.json"))]
summ = []
for e in done:
    ref = COMPARE_WITH.get(e, BASELINE)
    base = pd.read_csv(os.path.join(OUT, ref, "oof_predictions.csv")) if ref in done else None
    m = json.load(open(os.path.join(OUT, e, "metrics.json")))
    row = {"experiment": e, "model": m["model"], "images": m["images"], "synthetic": m["synthetic_in_training"],
           "accuracy_%": f"{m['acc_mean']*100:.1f} ± {m['acc_std']*100:.1f}",
           "macro_F1": f"{m['macro_f1_mean']:.3f} ± {m['macro_f1_std']:.3f}",
           "accuracy_1view_%": f"{m['acc_1view_mean']*100:.1f}",
           **{f"F1_{c}": round(m["per_class"][c]["f1-score"], 3) for c in classes}}
    if base is not None and e != ref:
        o = pd.read_csv(os.path.join(OUT, e, "oof_predictions.csv")).set_index("image").loc[base["image"]]
        p, b_, c_ = mcnemar((base["pred_tta"] == base["y"]).to_numpy(), (o["pred_tta"] == o["y"]).to_numpy())
        row["compared_with"] = ref
        row["McNemar_p"] = round(p, 4); row["only_reference_right"] = b_; row["only_this_right"] = c_
    summ.append(row)
    cm = np.array(m["confusion_matrix"])
    fig, ax = plt.subplots(figsize=(4.6, 4))
    ax.imshow(cm, cmap="Blues")
    for i in range(len(classes)):
        for j in range(len(classes)):
            ax.text(j, i, cm[i, j], ha="center", va="center", color="white" if cm[i, j] > cm.max() / 2 else "black", fontsize=9)
    ax.set_xticks(range(len(classes))); ax.set_xticklabels(classes, rotation=40, ha="right", fontsize=8)
    ax.set_yticks(range(len(classes))); ax.set_yticklabels(classes, fontsize=8)
    ax.set_xlabel("Predicted"); ax.set_ylabel("True"); ax.set_title(e, fontsize=9)
    fig.tight_layout(); fig.savefig(os.path.join(OUT, e, "confusion_matrix.png"), dpi=300); plt.close(fig)
if summ:
    pd.DataFrame(summ).to_csv(os.path.join(OUT, "summary.csv"), index=False)
    print("\n================ SUMMARY ================\n", pd.DataFrame(summ).to_string(index=False))

# Grad-CAM figure: per class, correct examples (and one mistake where available)
idx_path = os.path.join(OUT, "gradcam_cache", "index.csv")
if os.path.exists(idx_path):
    ix = pd.read_csv(idx_path)
    fig, axes = plt.subplots(len(classes), 4, figsize=(8, 2.1 * len(classes)))
    for r, c in enumerate(classes):
        sel = pd.concat([ix[(ix.y == r) & ix.ok].head(3), ix[(ix.y == r) & ~ix.ok].head(1)]).head(4)
        for col in range(4):
            ax = axes[r, col]; ax.axis("off")
            if col >= len(sel): continue
            s = sel.iloc[col]
            img = np.array(load(CLEAN_DIR, s.image).resize((IMG_SIZE, IMG_SIZE))) / 255.0
            cam = np.load(os.path.join(OUT, "gradcam_cache", s.image.replace(".png", ".npy")))
            ax.imshow(img); ax.imshow(cam, cmap="jet", alpha=0.4)
            ax.set_title(f"{c} → {classes[s.pred]}" if not s.ok else c, fontsize=8, color="black" if s.ok else "red")
    fig.tight_layout(); fig.savefig(os.path.join(OUT, "gradcam_grid.png"), dpi=300); plt.close(fig)
    print("Saved results/gradcam_grid.png")
print("\nAll results are in", OUT)
