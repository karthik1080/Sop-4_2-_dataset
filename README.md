# Seed Classification

An offline-first Android app for photographing, cropping, and labeling Moong seed images.

## What it does

- Captures one seed or a user-selected number of seeds with an in-app camera.
- Provides an adjustable crop box after each photo.
- Labels each seed as `No`, `Sh`, `Br`, `Dc`, or `Ma`; tapping an active label clears it.
- Leaves unselected labels blank in the CSV.
- Uses independent, persistent counters for single-seed and multi-seed photos.
- Keeps an internal copy and can sync all images plus both CSV files to
  any folder you select using Android's folder picker, such as `Downloads/sop`.

Single-seed files use a two-digit minimum sequence; multi-seed files use their
independent plain-number sequence, matching the requested examples:

```text
Moong_1_01.png
Moong_1_02.png
Moong_6_1.png
```

The two CSV files are `individual_seeds.csv` and `multiple_seeds.csv`. They have no
header row, matching the requested training-data format:

```csv
Moong_1_01.png,normal
Moong_6_1.png,normal,shrivelled,broken,,moisture,discolored
```

## Install on Android

The standalone APK is generated at:

```text
android/app/build/outputs/apk/release/app-release.apk
```

Copy it to the phone, open it, and allow installation from the file manager when
Android asks. On first use, grant camera access. To expose the dataset outside the
app, tap **Choose storage folder**, create or open a folder such as `sop` in the
Android picker, and tap **Use this folder**. Files are written directly into that
folder; the app does not create a fixed-name subfolder. Use **Change folder** to
connect a different location. Existing connections remain unchanged after updating.

**Open folder** opens Android's file browser at the saved location. On phones that
do not support opening a directory directly, it falls back to Android's folder
picker. Close that browser with Back when finished; browsing does not change the
save location.

## Development

```sh
npm install
npm run typecheck
npm run android
```

Build a standalone local APK with:

```sh
cd android
./gradlew assembleRelease
```

The local release APK is signed with the Android debug certificate for direct
device installation. A private production signing key is required before publishing
to Google Play.
