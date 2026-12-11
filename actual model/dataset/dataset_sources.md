# Moong seed dataset – where every image came from

All 524 images are 512×512 PNGs of one seed on a standard paper background (cropped, lighting matched, sharpened, sharpness evened out across sources). `labels.csv` lists each image and its label.

Image types:

- **Real – single photo**: a seed photographed on its own (original file in the main download folder).
- **Real – from photo 110**: a seed cut out of the multi-seed photo `Moong_1_110.png`.
- **Real – from group photo**: a seed cut out of one of the group photos in the `sop` folder.
- **Synthetic**: a new image made from a real seed in this dataset (rotated/mirrored, slightly reshaped, light/colour/focus varied, shadow faded). When you split into train/test, keep it on the same side as its source seed.

## Totals

| Label | Images |
|---|---|
| broken | 41 |
| discolored | 46 |
| moisture | 69 |
| normal | 272 |
| shrivelled | 96 |
| **total** | **524** |

| Type | Images |
|---|---|
| Real – single photo | 104 |
| Real – from photo 110 | 52 |
| Real – from group photo | 286 |
| Synthetic | 82 |

## Changes after model review (25 Nov)

- 182 very sharp images were softened slightly so every source has about the same sharpness (fine surface grain was making normal seeds look discolored).
- 6 labels corrected after review: Moong_1_054_normal.png (was moisture); Moong_1_399_normal.png (was shrivelled); Moong_1_404_normal.png (was shrivelled); Moong_1_441_discolored.png (was shrivelled); Moong_1_177_shrivelled.png (was normal); Moong_1_179_shrivelled.png (was normal).
- Removed: the old `Moong_1_051_moisture.png` — the same seed as old 050 photographed twice (kept in `../dataset_needs_review`).
- All images renumbered 001–524 with no gaps. Old → new names: `../rename_map_25nov.csv`. Previous version: `../dataset_backup_v1`.

## Every image

| Image | Label | Type | Origin |
|---|---|---|---|
| Moong_1_001_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_01.png` |
| Moong_1_002_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_02.png` |
| Moong_1_003_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_03.png` |
| Moong_1_004_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_04.png` |
| Moong_1_005_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_05.png` |
| Moong_1_006_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_06.png` (finger in original frame - cropped out) |
| Moong_1_007_broken.png | broken | Real – single photo | original photo `Moong_1_07.png` |
| Moong_1_008_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_08.png` |
| Moong_1_009_broken.png | broken | Real – single photo | original photo `Moong_1_09.png` |
| Moong_1_010_discolored.png | discolored | Real – single photo | original photo `Moong_1_10.png` |
| Moong_1_011_broken.png | broken | Real – single photo | original photo `Moong_1_11.png` |
| Moong_1_012_broken.png | broken | Real – single photo | original photo `Moong_1_12.png` |
| Moong_1_013_broken.png | broken | Real – single photo | original photo `Moong_1_13.png` |
| Moong_1_014_broken.png | broken | Real – single photo | original photo `Moong_1_14.png` |
| Moong_1_015_broken.png | broken | Real – single photo | original photo `Moong_1_15.png` |
| Moong_1_016_broken.png | broken | Real – single photo | original photo `Moong_1_16.png` |
| Moong_1_017_discolored.png | discolored | Real – single photo | original photo `Moong_1_17.png` |
| Moong_1_018_discolored.png | discolored | Real – single photo | original photo `Moong_1_18.png` |
| Moong_1_019_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_19.png` |
| Moong_1_020_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_20.png` |
| Moong_1_021_normal.png | normal | Real – single photo | original photo `Moong_1_21.png` |
| Moong_1_022_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_22.png` |
| Moong_1_023_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_24.png` |
| Moong_1_024_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_25.png` |
| Moong_1_025_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_26.png` |
| Moong_1_026_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_27.png` |
| Moong_1_027_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_28.png` |
| Moong_1_028_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_29.png` |
| Moong_1_029_discolored.png | discolored | Real – single photo | original photo `Moong_1_30.png` |
| Moong_1_030_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_31.png` |
| Moong_1_031_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_32.png` |
| Moong_1_032_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_33.png` |
| Moong_1_033_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_34.png` |
| Moong_1_034_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_35.png` |
| Moong_1_035_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_36.png` |
| Moong_1_036_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_37.png` |
| Moong_1_037_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_38.png` |
| Moong_1_038_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_39.png` |
| Moong_1_039_discolored.png | discolored | Real – single photo | original photo `Moong_1_40.png` |
| Moong_1_040_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_41.png` |
| Moong_1_041_moisture.png | moisture | Real – single photo | original photo `Moong_1_42.png` |
| Moong_1_042_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_43.png` |
| Moong_1_043_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_44.png` |
| Moong_1_044_moisture.png | moisture | Real – single photo | original photo `Moong_1_45.png` |
| Moong_1_045_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_46.png` |
| Moong_1_046_normal.png | normal | Real – single photo | original photo `Moong_1_47.png` |
| Moong_1_047_normal.png | normal | Real – single photo | original photo `Moong_1_48.png` |
| Moong_1_048_normal.png | normal | Real – single photo | original photo `Moong_1_50.png` |
| Moong_1_049_discolored.png | discolored | Real – single photo | original photo `Moong_1_52.png` |
| Moong_1_050_moisture.png | moisture | Real – single photo | original photo `Moong_1_53.png` (looks like the same seed as 54 (near-duplicate)) |
| Moong_1_051_normal.png | normal | Real – single photo | original photo `Moong_1_55.png` |
| Moong_1_052_moisture.png | moisture | Real – single photo | original photo `Moong_1_56.png` |
| Moong_1_053_moisture.png | moisture | Real – single photo | original photo `Moong_1_57.png` |
| Moong_1_054_normal.png | normal | Real – single photo | original photo `Moong_1_58.png` — relabelled from moisture to normal after review |
| Moong_1_055_normal.png | normal | Real – single photo | original photo `Moong_1_59.png` |
| Moong_1_056_moisture.png | moisture | Real – single photo | original photo `Moong_1_60.png` |
| Moong_1_057_moisture.png | moisture | Real – single photo | original photo `Moong_1_61.png` |
| Moong_1_058_moisture.png | moisture | Real – single photo | original photo `Moong_1_62.png` |
| Moong_1_059_moisture.png | moisture | Real – single photo | original photo `Moong_1_63.png` |
| Moong_1_060_moisture.png | moisture | Real – single photo | original photo `Moong_1_64.png` |
| Moong_1_061_moisture.png | moisture | Real – single photo | original photo `Moong_1_65.png` |
| Moong_1_062_moisture.png | moisture | Real – single photo | original photo `Moong_1_66.png` |
| Moong_1_063_moisture.png | moisture | Real – single photo | original photo `Moong_1_67.png` |
| Moong_1_064_moisture.png | moisture | Real – single photo | original photo `Moong_1_68.png` |
| Moong_1_065_moisture.png | moisture | Real – single photo | original photo `Moong_1_69.png` |
| Moong_1_066_moisture.png | moisture | Real – single photo | original photo `Moong_1_70.png` |
| Moong_1_067_moisture.png | moisture | Real – single photo | original photo `Moong_1_71.png` |
| Moong_1_068_moisture.png | moisture | Real – single photo | original photo `Moong_1_72.png` |
| Moong_1_069_moisture.png | moisture | Real – single photo | original photo `Moong_1_73.png` |
| Moong_1_070_moisture.png | moisture | Real – single photo | original photo `Moong_1_74.png` |
| Moong_1_071_moisture.png | moisture | Real – single photo | original photo `Moong_1_75.png` |
| Moong_1_072_moisture.png | moisture | Real – single photo | original photo `Moong_1_76.png` |
| Moong_1_073_moisture.png | moisture | Real – single photo | original photo `Moong_1_77.png` |
| Moong_1_074_moisture.png | moisture | Real – single photo | original photo `Moong_1_78.png` |
| Moong_1_075_moisture.png | moisture | Real – single photo | original photo `Moong_1_80.png` |
| Moong_1_076_broken.png | broken | Real – single photo | original photo `Moong_1_81.png` |
| Moong_1_077_moisture.png | moisture | Real – single photo | original photo `Moong_1_82.png` |
| Moong_1_078_discolored.png | discolored | Real – single photo | original photo `Moong_1_83.png` |
| Moong_1_079_moisture.png | moisture | Real – single photo | original photo `Moong_1_84.png` |
| Moong_1_080_moisture.png | moisture | Real – single photo | original photo `Moong_1_85.png` |
| Moong_1_081_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_86.png` |
| Moong_1_082_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_87.png` |
| Moong_1_083_moisture.png | moisture | Real – single photo | original photo `Moong_1_88.png` |
| Moong_1_084_broken.png | broken | Real – single photo | original photo `Moong_1_89.png` |
| Moong_1_085_broken.png | broken | Real – single photo | original photo `Moong_1_90.png` |
| Moong_1_086_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_91.png` |
| Moong_1_087_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_92.png` |
| Moong_1_088_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_93.png` |
| Moong_1_089_moisture.png | moisture | Real – single photo | original photo `Moong_1_94.png` |
| Moong_1_090_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_95.png` |
| Moong_1_091_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_96.png` |
| Moong_1_092_moisture.png | moisture | Real – single photo | original photo `Moong_1_97.png` |
| Moong_1_093_moisture.png | moisture | Real – single photo | original photo `Moong_1_98.png` |
| Moong_1_094_normal.png | normal | Real – single photo | original photo `Moong_1_99.png` |
| Moong_1_095_normal.png | normal | Real – single photo | original photo `Moong_1_100.png` |
| Moong_1_096_normal.png | normal | Real – single photo | original photo `Moong_1_101.png` (original slightly out of focus) |
| Moong_1_097_shrivelled.png | shrivelled | Real – single photo | original photo `Moong_1_102.png` (original is motion-blurred; sharpening helps only partly) |
| Moong_1_098_broken.png | broken | Real – single photo | original photo `Moong_1_103.png` |
| Moong_1_099_moisture.png | moisture | Real – single photo | original photo `Moong_1_104.png` |
| Moong_1_100_normal.png | normal | Real – single photo | original photo `Moong_1_105.png` |
| Moong_1_101_normal.png | normal | Real – single photo | original photo `Moong_1_106.png` |
| Moong_1_102_normal.png | normal | Real – single photo | original photo `Moong_1_107.png` |
| Moong_1_103_normal.png | normal | Real – single photo | original photo `Moong_1_108.png` |
| Moong_1_104_normal.png | normal | Real – single photo | original photo `Moong_1_109.png` |
| Moong_1_105_normal.png | normal | Real – from photo 110 | seed 01 cut from `Moong_1_110.png` |
| Moong_1_106_normal.png | normal | Real – from photo 110 | seed 02 cut from `Moong_1_110.png` |
| Moong_1_107_normal.png | normal | Real – from photo 110 | seed 03 cut from `Moong_1_110.png` |
| Moong_1_108_normal.png | normal | Real – from photo 110 | seed 04 cut from `Moong_1_110.png` |
| Moong_1_109_normal.png | normal | Real – from photo 110 | seed 05 cut from `Moong_1_110.png` |
| Moong_1_110_normal.png | normal | Real – from photo 110 | seed 06 cut from `Moong_1_110.png` |
| Moong_1_111_normal.png | normal | Real – from photo 110 | seed 07 cut from `Moong_1_110.png` |
| Moong_1_112_normal.png | normal | Real – from photo 110 | seed 08 cut from `Moong_1_110.png` |
| Moong_1_113_normal.png | normal | Real – from photo 110 | seed 09 cut from `Moong_1_110.png` |
| Moong_1_114_normal.png | normal | Real – from photo 110 | seed 10 cut from `Moong_1_110.png` |
| Moong_1_115_normal.png | normal | Real – from photo 110 | seed 11 cut from `Moong_1_110.png` |
| Moong_1_116_normal.png | normal | Real – from photo 110 | seed 12 cut from `Moong_1_110.png` |
| Moong_1_117_normal.png | normal | Real – from photo 110 | seed 13 cut from `Moong_1_110.png` |
| Moong_1_118_normal.png | normal | Real – from photo 110 | seed 14 cut from `Moong_1_110.png` |
| Moong_1_119_normal.png | normal | Real – from photo 110 | seed 15 cut from `Moong_1_110.png` |
| Moong_1_120_normal.png | normal | Real – from photo 110 | seed 16 cut from `Moong_1_110.png` |
| Moong_1_121_normal.png | normal | Real – from photo 110 | seed 17 cut from `Moong_1_110.png` |
| Moong_1_122_normal.png | normal | Real – from photo 110 | seed 18 cut from `Moong_1_110.png` |
| Moong_1_123_normal.png | normal | Real – from photo 110 | seed 19 cut from `Moong_1_110.png` |
| Moong_1_124_normal.png | normal | Real – from photo 110 | seed 20 cut from `Moong_1_110.png` |
| Moong_1_125_normal.png | normal | Real – from photo 110 | seed 21 cut from `Moong_1_110.png` |
| Moong_1_126_normal.png | normal | Real – from photo 110 | seed 22 cut from `Moong_1_110.png` |
| Moong_1_127_normal.png | normal | Real – from photo 110 | seed 23 cut from `Moong_1_110.png` |
| Moong_1_128_normal.png | normal | Real – from photo 110 | seed 24 cut from `Moong_1_110.png` |
| Moong_1_129_normal.png | normal | Real – from photo 110 | seed 25 cut from `Moong_1_110.png` |
| Moong_1_130_normal.png | normal | Real – from photo 110 | seed 26 cut from `Moong_1_110.png` |
| Moong_1_131_normal.png | normal | Real – from photo 110 | seed 27 cut from `Moong_1_110.png` |
| Moong_1_132_normal.png | normal | Real – from photo 110 | seed 28 cut from `Moong_1_110.png` |
| Moong_1_133_normal.png | normal | Real – from photo 110 | seed 29 cut from `Moong_1_110.png` |
| Moong_1_134_normal.png | normal | Real – from photo 110 | seed 30 cut from `Moong_1_110.png` |
| Moong_1_135_normal.png | normal | Real – from photo 110 | seed 31 cut from `Moong_1_110.png` |
| Moong_1_136_normal.png | normal | Real – from photo 110 | seed 32 cut from `Moong_1_110.png` |
| Moong_1_137_normal.png | normal | Real – from photo 110 | seed 33 cut from `Moong_1_110.png` |
| Moong_1_138_normal.png | normal | Real – from photo 110 | seed 34 cut from `Moong_1_110.png` |
| Moong_1_139_normal.png | normal | Real – from photo 110 | seed 35 cut from `Moong_1_110.png` |
| Moong_1_140_normal.png | normal | Real – from photo 110 | seed 36 cut from `Moong_1_110.png` |
| Moong_1_141_normal.png | normal | Real – from photo 110 | seed 37 cut from `Moong_1_110.png` |
| Moong_1_142_normal.png | normal | Real – from photo 110 | seed 38 cut from `Moong_1_110.png` |
| Moong_1_143_normal.png | normal | Real – from photo 110 | seed 39 cut from `Moong_1_110.png` |
| Moong_1_144_normal.png | normal | Real – from photo 110 | seed 40 cut from `Moong_1_110.png` |
| Moong_1_145_normal.png | normal | Real – from photo 110 | seed 41 cut from `Moong_1_110.png` |
| Moong_1_146_normal.png | normal | Real – from photo 110 | seed 42 cut from `Moong_1_110.png` |
| Moong_1_147_normal.png | normal | Real – from photo 110 | seed 43 cut from `Moong_1_110.png` |
| Moong_1_148_normal.png | normal | Real – from photo 110 | seed 44 cut from `Moong_1_110.png` |
| Moong_1_149_normal.png | normal | Real – from photo 110 | seed 45 cut from `Moong_1_110.png` |
| Moong_1_150_normal.png | normal | Real – from photo 110 | seed 46 cut from `Moong_1_110.png` |
| Moong_1_151_normal.png | normal | Real – from photo 110 | seed 47 cut from `Moong_1_110.png` |
| Moong_1_152_normal.png | normal | Real – from photo 110 | seed 48 cut from `Moong_1_110.png` |
| Moong_1_153_normal.png | normal | Real – from photo 110 | seed 49 cut from `Moong_1_110.png` |
| Moong_1_154_normal.png | normal | Real – from photo 110 | seed 50 cut from `Moong_1_110.png` |
| Moong_1_155_normal.png | normal | Real – from photo 110 | seed 51 cut from `Moong_1_110.png` |
| Moong_1_156_normal.png | normal | Real – from photo 110 | seed 52 cut from `Moong_1_110.png` |
| Moong_1_157_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_158_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_159_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_160_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_161_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_162_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_163_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_164_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_165_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_166_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_167_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_168_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_169_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_170_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_171_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_172_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_173_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_174_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_175_normal.png | normal | Real – from group photo | seed 19 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_176_normal.png | normal | Real – from group photo | seed 20 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_177_shrivelled.png | shrivelled | Real – from group photo | seed 21 cut from `sop/Moong-normal-2.jpg` — relabelled from normal to shrivelled after review |
| Moong_1_178_normal.png | normal | Real – from group photo | seed 22 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_179_shrivelled.png | shrivelled | Real – from group photo | seed 23 cut from `sop/Moong-normal-2.jpg` — relabelled from normal to shrivelled after review |
| Moong_1_180_normal.png | normal | Real – from group photo | seed 24 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_181_normal.png | normal | Real – from group photo | seed 25 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_182_normal.png | normal | Real – from group photo | seed 26 cut from `sop/Moong-normal-2.jpg` |
| Moong_1_183_broken.png | broken | Real – from group photo | seed 01 cut from `sop/Moong_Broken-1.jpg` |
| Moong_1_184_broken.png | broken | Real – from group photo | seed 02 cut from `sop/Moong_Broken-1.jpg` |
| Moong_1_185_broken.png | broken | Real – from group photo | seed 03 cut from `sop/Moong_Broken-1.jpg` |
| Moong_1_186_broken.png | broken | Real – from group photo | seed 04 cut from `sop/Moong_Broken-1.jpg` |
| Moong_1_187_discolored.png | discolored | Real – from group photo | seed 01 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_188_discolored.png | discolored | Real – from group photo | seed 02 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_189_discolored.png | discolored | Real – from group photo | seed 03 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_190_discolored.png | discolored | Real – from group photo | seed 04 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_191_discolored.png | discolored | Real – from group photo | seed 05 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_192_discolored.png | discolored | Real – from group photo | seed 06 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_193_discolored.png | discolored | Real – from group photo | seed 07 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_194_discolored.png | discolored | Real – from group photo | seed 08 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_195_discolored.png | discolored | Real – from group photo | seed 09 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_196_discolored.png | discolored | Real – from group photo | seed 10 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_197_discolored.png | discolored | Real – from group photo | seed 11 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_198_discolored.png | discolored | Real – from group photo | seed 12 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_199_discolored.png | discolored | Real – from group photo | seed 13 cut from `sop/Moong_discolored-1.jpg` |
| Moong_1_200_moisture.png | moisture | Real – from group photo | seed 01 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_201_moisture.png | moisture | Real – from group photo | seed 02 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_202_moisture.png | moisture | Real – from group photo | seed 03 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_203_moisture.png | moisture | Real – from group photo | seed 04 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_204_moisture.png | moisture | Real – from group photo | seed 05 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_205_moisture.png | moisture | Real – from group photo | seed 06 cut from `sop/Moong_moistureAffeted-1.jpg` |
| Moong_1_206_moisture.png | moisture | Real – from group photo | seed 01 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_207_moisture.png | moisture | Real – from group photo | seed 02 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_208_moisture.png | moisture | Real – from group photo | seed 03 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_209_moisture.png | moisture | Real – from group photo | seed 04 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_210_moisture.png | moisture | Real – from group photo | seed 05 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_211_moisture.png | moisture | Real – from group photo | seed 06 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_212_moisture.png | moisture | Real – from group photo | seed 07 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_213_moisture.png | moisture | Real – from group photo | seed 08 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_214_moisture.png | moisture | Real – from group photo | seed 09 cut from `sop/Moong_moistureAffeted-2.jpg` |
| Moong_1_215_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_216_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_217_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_218_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_219_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_220_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_221_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_222_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_223_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_224_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_225_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_226_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_227_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_228_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_229_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_230_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_231_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_232_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_233_normal.png | normal | Real – from group photo | seed 19 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_234_normal.png | normal | Real – from group photo | seed 20 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_235_normal.png | normal | Real – from group photo | seed 21 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_236_normal.png | normal | Real – from group photo | seed 22 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_237_normal.png | normal | Real – from group photo | seed 23 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_238_normal.png | normal | Real – from group photo | seed 24 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_239_normal.png | normal | Real – from group photo | seed 25 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_240_normal.png | normal | Real – from group photo | seed 26 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_241_normal.png | normal | Real – from group photo | seed 27 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_242_normal.png | normal | Real – from group photo | seed 28 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_243_normal.png | normal | Real – from group photo | seed 29 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_244_normal.png | normal | Real – from group photo | seed 30 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_245_normal.png | normal | Real – from group photo | seed 31 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_246_normal.png | normal | Real – from group photo | seed 32 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_247_normal.png | normal | Real – from group photo | seed 33 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_248_normal.png | normal | Real – from group photo | seed 34 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_249_normal.png | normal | Real – from group photo | seed 35 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_250_normal.png | normal | Real – from group photo | seed 36 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_251_normal.png | normal | Real – from group photo | seed 37 cut from `sop/Moong_normal-1.jpg` |
| Moong_1_252_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_253_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_254_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_255_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_256_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_257_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_258_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_259_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_260_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_261_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_262_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_263_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_264_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_265_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_266_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_267_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_268_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_269_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_270_normal.png | normal | Real – from group photo | seed 19 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_271_normal.png | normal | Real – from group photo | seed 20 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_272_normal.png | normal | Real – from group photo | seed 21 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_273_normal.png | normal | Real – from group photo | seed 22 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_274_normal.png | normal | Real – from group photo | seed 23 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_275_normal.png | normal | Real – from group photo | seed 24 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_276_normal.png | normal | Real – from group photo | seed 25 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_277_normal.png | normal | Real – from group photo | seed 26 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_278_normal.png | normal | Real – from group photo | seed 27 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_279_normal.png | normal | Real – from group photo | seed 28 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_280_normal.png | normal | Real – from group photo | seed 29 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_281_normal.png | normal | Real – from group photo | seed 30 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_282_normal.png | normal | Real – from group photo | seed 31 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_283_normal.png | normal | Real – from group photo | seed 32 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_284_normal.png | normal | Real – from group photo | seed 33 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_285_normal.png | normal | Real – from group photo | seed 34 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_286_normal.png | normal | Real – from group photo | seed 35 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_287_normal.png | normal | Real – from group photo | seed 36 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_288_normal.png | normal | Real – from group photo | seed 37 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_289_normal.png | normal | Real – from group photo | seed 38 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_290_normal.png | normal | Real – from group photo | seed 39 cut from `sop/Moong_normal-3.jpg` |
| Moong_1_291_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_292_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_293_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_294_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_295_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_296_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_297_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_298_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_299_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_300_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_301_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_302_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_303_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_304_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_305_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_306_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_307_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_308_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong_normal-4.jpg` |
| Moong_1_309_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_310_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_311_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_312_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_313_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_314_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_315_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_316_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_317_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_318_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_319_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_320_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_321_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_322_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_323_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_324_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_325_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_326_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_327_normal.png | normal | Real – from group photo | seed 19 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_328_normal.png | normal | Real – from group photo | seed 20 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_329_normal.png | normal | Real – from group photo | seed 21 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_330_normal.png | normal | Real – from group photo | seed 22 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_331_normal.png | normal | Real – from group photo | seed 23 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_332_normal.png | normal | Real – from group photo | seed 24 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_333_normal.png | normal | Real – from group photo | seed 25 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_334_normal.png | normal | Real – from group photo | seed 26 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_335_normal.png | normal | Real – from group photo | seed 27 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_336_normal.png | normal | Real – from group photo | seed 28 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_337_normal.png | normal | Real – from group photo | seed 29 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_338_normal.png | normal | Real – from group photo | seed 30 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_339_normal.png | normal | Real – from group photo | seed 31 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_340_normal.png | normal | Real – from group photo | seed 32 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_341_normal.png | normal | Real – from group photo | seed 33 cut from `sop/Moong_normal-5.jpg` |
| Moong_1_342_normal.png | normal | Real – from group photo | seed 01 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_343_normal.png | normal | Real – from group photo | seed 02 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_344_normal.png | normal | Real – from group photo | seed 03 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_345_normal.png | normal | Real – from group photo | seed 04 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_346_normal.png | normal | Real – from group photo | seed 05 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_347_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_348_normal.png | normal | Real – from group photo | seed 07 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_349_normal.png | normal | Real – from group photo | seed 08 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_350_normal.png | normal | Real – from group photo | seed 09 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_351_normal.png | normal | Real – from group photo | seed 10 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_352_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_353_normal.png | normal | Real – from group photo | seed 12 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_354_normal.png | normal | Real – from group photo | seed 13 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_355_normal.png | normal | Real – from group photo | seed 14 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_356_normal.png | normal | Real – from group photo | seed 15 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_357_normal.png | normal | Real – from group photo | seed 16 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_358_normal.png | normal | Real – from group photo | seed 17 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_359_normal.png | normal | Real – from group photo | seed 18 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_360_normal.png | normal | Real – from group photo | seed 19 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_361_normal.png | normal | Real – from group photo | seed 20 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_362_normal.png | normal | Real – from group photo | seed 21 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_363_normal.png | normal | Real – from group photo | seed 22 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_364_normal.png | normal | Real – from group photo | seed 23 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_365_normal.png | normal | Real – from group photo | seed 24 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_366_normal.png | normal | Real – from group photo | seed 25 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_367_normal.png | normal | Real – from group photo | seed 26 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_368_normal.png | normal | Real – from group photo | seed 27 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_369_normal.png | normal | Real – from group photo | seed 28 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_370_normal.png | normal | Real – from group photo | seed 29 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_371_normal.png | normal | Real – from group photo | seed 30 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_372_normal.png | normal | Real – from group photo | seed 31 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_373_normal.png | normal | Real – from group photo | seed 32 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_374_normal.png | normal | Real – from group photo | seed 33 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_375_normal.png | normal | Real – from group photo | seed 34 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_376_normal.png | normal | Real – from group photo | seed 35 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_377_normal.png | normal | Real – from group photo | seed 36 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_378_normal.png | normal | Real – from group photo | seed 37 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_379_normal.png | normal | Real – from group photo | seed 38 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_380_normal.png | normal | Real – from group photo | seed 39 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_381_normal.png | normal | Real – from group photo | seed 40 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_382_normal.png | normal | Real – from group photo | seed 41 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_383_normal.png | normal | Real – from group photo | seed 42 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_384_normal.png | normal | Real – from group photo | seed 43 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_385_normal.png | normal | Real – from group photo | seed 44 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_386_normal.png | normal | Real – from group photo | seed 45 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_387_normal.png | normal | Real – from group photo | seed 46 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_388_normal.png | normal | Real – from group photo | seed 47 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_389_normal.png | normal | Real – from group photo | seed 48 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_390_normal.png | normal | Real – from group photo | seed 49 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_391_normal.png | normal | Real – from group photo | seed 50 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_392_normal.png | normal | Real – from group photo | seed 51 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_393_normal.png | normal | Real – from group photo | seed 52 cut from `sop/Moong_normal-6.jpg` (small in that photo, so softer) |
| Moong_1_394_shrivelled.png | shrivelled | Real – from group photo | seed 01 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_395_shrivelled.png | shrivelled | Real – from group photo | seed 02 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_396_shrivelled.png | shrivelled | Real – from group photo | seed 03 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_397_shrivelled.png | shrivelled | Real – from group photo | seed 04 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_398_shrivelled.png | shrivelled | Real – from group photo | seed 05 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_399_normal.png | normal | Real – from group photo | seed 06 cut from `sop/Moong_shrivelled-1.jpg` — relabelled from shrivelled to normal after review |
| Moong_1_400_shrivelled.png | shrivelled | Real – from group photo | seed 07 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_401_shrivelled.png | shrivelled | Real – from group photo | seed 08 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_402_shrivelled.png | shrivelled | Real – from group photo | seed 09 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_403_shrivelled.png | shrivelled | Real – from group photo | seed 10 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_404_normal.png | normal | Real – from group photo | seed 11 cut from `sop/Moong_shrivelled-1.jpg` — relabelled from shrivelled to normal after review |
| Moong_1_405_shrivelled.png | shrivelled | Real – from group photo | seed 12 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_406_shrivelled.png | shrivelled | Real – from group photo | seed 13 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_407_shrivelled.png | shrivelled | Real – from group photo | seed 14 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_408_shrivelled.png | shrivelled | Real – from group photo | seed 15 cut from `sop/Moong_shrivelled-1.jpg` |
| Moong_1_409_shrivelled.png | shrivelled | Real – from group photo | seed 01 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_410_shrivelled.png | shrivelled | Real – from group photo | seed 02 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_411_shrivelled.png | shrivelled | Real – from group photo | seed 03 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_412_shrivelled.png | shrivelled | Real – from group photo | seed 04 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_413_shrivelled.png | shrivelled | Real – from group photo | seed 05 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_414_shrivelled.png | shrivelled | Real – from group photo | seed 06 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_415_shrivelled.png | shrivelled | Real – from group photo | seed 07 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_416_shrivelled.png | shrivelled | Real – from group photo | seed 08 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_417_shrivelled.png | shrivelled | Real – from group photo | seed 09 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_418_shrivelled.png | shrivelled | Real – from group photo | seed 10 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_419_shrivelled.png | shrivelled | Real – from group photo | seed 11 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_420_shrivelled.png | shrivelled | Real – from group photo | seed 12 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_421_shrivelled.png | shrivelled | Real – from group photo | seed 13 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_422_shrivelled.png | shrivelled | Real – from group photo | seed 14 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_423_shrivelled.png | shrivelled | Real – from group photo | seed 15 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_424_shrivelled.png | shrivelled | Real – from group photo | seed 16 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_425_shrivelled.png | shrivelled | Real – from group photo | seed 17 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_426_shrivelled.png | shrivelled | Real – from group photo | seed 18 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_427_shrivelled.png | shrivelled | Real – from group photo | seed 19 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_428_shrivelled.png | shrivelled | Real – from group photo | seed 20 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_429_shrivelled.png | shrivelled | Real – from group photo | seed 21 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_430_shrivelled.png | shrivelled | Real – from group photo | seed 22 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_431_shrivelled.png | shrivelled | Real – from group photo | seed 23 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_432_shrivelled.png | shrivelled | Real – from group photo | seed 24 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_433_shrivelled.png | shrivelled | Real – from group photo | seed 25 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_434_shrivelled.png | shrivelled | Real – from group photo | seed 26 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_435_shrivelled.png | shrivelled | Real – from group photo | seed 27 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_436_shrivelled.png | shrivelled | Real – from group photo | seed 28 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_437_shrivelled.png | shrivelled | Real – from group photo | seed 29 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_438_shrivelled.png | shrivelled | Real – from group photo | seed 30 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_439_shrivelled.png | shrivelled | Real – from group photo | seed 31 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_440_shrivelled.png | shrivelled | Real – from group photo | seed 32 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_441_discolored.png | discolored | Real – from group photo | seed 33 cut from `sop/Moong_shrivelled-2.jpg` — relabelled from shrivelled to discolored after review |
| Moong_1_442_shrivelled.png | shrivelled | Real – from group photo | seed 34 cut from `sop/Moong_shrivelled-2.jpg` |
| Moong_1_443_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_429_shrivelled.png** — rotated 278 deg, mirrored, reshaped, light/colour varied |
| Moong_1_444_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_418_shrivelled.png** — rotated 284 deg, reshaped, light/colour varied |
| Moong_1_445_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_401_shrivelled.png** — rotated 40 deg, mirrored, reshaped, light/colour varied |
| Moong_1_446_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_034_shrivelled.png** — rotated 212 deg, reshaped, light/colour varied |
| Moong_1_447_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_442_shrivelled.png** — rotated 231 deg, reshaped, light/colour varied |
| Moong_1_448_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_400_shrivelled.png** — rotated 115 deg, reshaped, light/colour varied |
| Moong_1_449_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_091_shrivelled.png** — rotated 144 deg, reshaped, light/colour varied |
| Moong_1_450_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_019_shrivelled.png** — rotated 294 deg, mirrored, reshaped, light/colour varied |
| Moong_1_451_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_414_shrivelled.png** — rotated 309 deg, mirrored, reshaped, light/colour varied |
| Moong_1_452_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_439_shrivelled.png** — rotated 189 deg, reshaped, light/colour varied |
| Moong_1_453_shrivelled.png | shrivelled | Synthetic | made from **Moong_1_397_shrivelled.png** — rotated 96 deg, mirrored, reshaped, light/colour varied |
| Moong_1_454_moisture.png | moisture | Synthetic | made from **Moong_1_080_moisture.png** — rotated 79 deg, reshaped, light/colour varied |
| Moong_1_455_moisture.png | moisture | Synthetic | made from **Moong_1_050_moisture.png** (a duplicate photo of this same seed) — rotated 152 deg, reshaped, light/colour varied |
| Moong_1_456_moisture.png | moisture | Synthetic | made from **Moong_1_210_moisture.png** — rotated 253 deg, reshaped, light/colour varied |
| Moong_1_457_moisture.png | moisture | Synthetic | made from **Moong_1_056_moisture.png** — rotated 119 deg, mirrored, reshaped, light/colour varied |
| Moong_1_458_moisture.png | moisture | Synthetic | made from **Moong_1_079_moisture.png** — rotated 87 deg, mirrored, reshaped, light/colour varied |
| Moong_1_459_moisture.png | moisture | Synthetic | made from **Moong_1_052_moisture.png** — rotated 167 deg, mirrored, reshaped, light/colour varied |
| Moong_1_460_moisture.png | moisture | Synthetic | made from **Moong_1_044_moisture.png** — rotated 64 deg, mirrored, reshaped, light/colour varied |
| Moong_1_461_moisture.png | moisture | Synthetic | made from **Moong_1_204_moisture.png** — rotated 106 deg, reshaped, light/colour varied |
| Moong_1_462_moisture.png | moisture | Synthetic | made from **Moong_1_073_moisture.png** — rotated 68 deg, reshaped, light/colour varied |
| Moong_1_463_moisture.png | moisture | Synthetic | made from **Moong_1_214_moisture.png** — rotated 320 deg, mirrored, reshaped, light/colour varied |
| Moong_1_464_moisture.png | moisture | Synthetic | made from **Moong_1_075_moisture.png** — rotated 228 deg, mirrored, reshaped, light/colour varied |
| Moong_1_465_moisture.png | moisture | Synthetic | made from **Moong_1_093_moisture.png** — rotated 309 deg, reshaped, light/colour varied |
| Moong_1_466_moisture.png | moisture | Synthetic | made from **Moong_1_072_moisture.png** — rotated 104 deg, mirrored, reshaped, light/colour varied |
| Moong_1_467_moisture.png | moisture | Synthetic | made from **Moong_1_059_moisture.png** — rotated 150 deg, mirrored, reshaped, light/colour varied |
| Moong_1_468_moisture.png | moisture | Synthetic | made from **Moong_1_089_moisture.png** — rotated 108 deg, mirrored, reshaped, light/colour varied |
| Moong_1_469_moisture.png | moisture | Synthetic | made from **Moong_1_209_moisture.png** — rotated 49 deg, mirrored, reshaped, light/colour varied |
| Moong_1_470_moisture.png | moisture | Synthetic | made from **Moong_1_053_moisture.png** — rotated 282 deg, mirrored, reshaped, light/colour varied |
| Moong_1_471_moisture.png | moisture | Synthetic | made from **Moong_1_071_moisture.png** — rotated 111 deg, reshaped, light/colour varied |
| Moong_1_472_moisture.png | moisture | Synthetic | made from **Moong_1_074_moisture.png** — rotated 47 deg, mirrored, reshaped, light/colour varied |
| Moong_1_473_moisture.png | moisture | Synthetic | made from **Moong_1_092_moisture.png** — rotated 93 deg, mirrored, reshaped, light/colour varied |
| Moong_1_474_moisture.png | moisture | Synthetic | made from **Moong_1_083_moisture.png** — rotated 143 deg, reshaped, light/colour varied |
| Moong_1_475_discolored.png | discolored | Synthetic | made from **Moong_1_198_discolored.png** — rotated 83 deg, reshaped, light/colour varied |
| Moong_1_476_discolored.png | discolored | Synthetic | made from **Moong_1_188_discolored.png** — rotated 80 deg, reshaped, light/colour varied |
| Moong_1_477_discolored.png | discolored | Synthetic | made from **Moong_1_187_discolored.png** — rotated 78 deg, reshaped, light/colour varied |
| Moong_1_478_discolored.png | discolored | Synthetic | made from **Moong_1_191_discolored.png** — rotated 43 deg, reshaped, light/colour varied |
| Moong_1_479_discolored.png | discolored | Synthetic | made from **Moong_1_189_discolored.png** — rotated 50 deg, reshaped, light/colour varied |
| Moong_1_480_discolored.png | discolored | Synthetic | made from **Moong_1_039_discolored.png** — rotated 75 deg, reshaped, light/colour varied |
| Moong_1_481_discolored.png | discolored | Synthetic | made from **Moong_1_078_discolored.png** — rotated 47 deg, reshaped, light/colour varied |
| Moong_1_482_discolored.png | discolored | Synthetic | made from **Moong_1_190_discolored.png** — rotated 72 deg, reshaped, light/colour varied |
| Moong_1_483_discolored.png | discolored | Synthetic | made from **Moong_1_195_discolored.png** — rotated 73 deg, reshaped, light/colour varied |
| Moong_1_484_discolored.png | discolored | Synthetic | made from **Moong_1_029_discolored.png** — rotated 80 deg, reshaped, light/colour varied |
| Moong_1_485_discolored.png | discolored | Synthetic | made from **Moong_1_017_discolored.png** — rotated 47 deg, reshaped, light/colour varied |
| Moong_1_486_discolored.png | discolored | Synthetic | made from **Moong_1_196_discolored.png** — rotated 80 deg, reshaped, light/colour varied |
| Moong_1_487_discolored.png | discolored | Synthetic | made from **Moong_1_049_discolored.png** — rotated 225 deg, mirrored, reshaped, light/colour varied |
| Moong_1_488_discolored.png | discolored | Synthetic | made from **Moong_1_199_discolored.png** — rotated 246 deg, mirrored, reshaped, light/colour varied |
| Moong_1_489_discolored.png | discolored | Synthetic | made from **Moong_1_187_discolored.png** — rotated 229 deg, mirrored, reshaped, light/colour varied |
| Moong_1_490_discolored.png | discolored | Synthetic | made from **Moong_1_197_discolored.png** — rotated 253 deg, mirrored, reshaped, light/colour varied |
| Moong_1_491_discolored.png | discolored | Synthetic | made from **Moong_1_191_discolored.png** — rotated 226 deg, mirrored, reshaped, light/colour varied |
| Moong_1_492_discolored.png | discolored | Synthetic | made from **Moong_1_192_discolored.png** — rotated 236 deg, mirrored, reshaped, light/colour varied |
| Moong_1_493_discolored.png | discolored | Synthetic | made from **Moong_1_193_discolored.png** — rotated 233 deg, mirrored, reshaped, light/colour varied |
| Moong_1_494_discolored.png | discolored | Synthetic | made from **Moong_1_010_discolored.png** — rotated 217 deg, mirrored, reshaped, light/colour varied |
| Moong_1_495_discolored.png | discolored | Synthetic | made from **Moong_1_194_discolored.png** — rotated 236 deg, mirrored, reshaped, light/colour varied |
| Moong_1_496_discolored.png | discolored | Synthetic | made from **Moong_1_029_discolored.png** — rotated 240 deg, mirrored, reshaped, light/colour varied |
| Moong_1_497_discolored.png | discolored | Synthetic | made from **Moong_1_017_discolored.png** — rotated 249 deg, mirrored, reshaped, light/colour varied |
| Moong_1_498_discolored.png | discolored | Synthetic | made from **Moong_1_196_discolored.png** — rotated 245 deg, mirrored, reshaped, light/colour varied |
| Moong_1_499_discolored.png | discolored | Synthetic | made from **Moong_1_018_discolored.png** — rotated 218 deg, mirrored, reshaped, light/colour varied |
| Moong_1_500_broken.png | broken | Synthetic | made from **Moong_1_009_broken.png** — rotated 36 deg, reshaped, light/colour varied |
| Moong_1_501_broken.png | broken | Synthetic | made from **Moong_1_016_broken.png** — rotated 62 deg, reshaped, light/colour varied |
| Moong_1_502_broken.png | broken | Synthetic | made from **Moong_1_085_broken.png** — rotated 69 deg, reshaped, light/colour varied |
| Moong_1_503_broken.png | broken | Synthetic | made from **Moong_1_084_broken.png** — rotated 72 deg, reshaped, light/colour varied |
| Moong_1_504_broken.png | broken | Synthetic | made from **Moong_1_012_broken.png** — rotated 44 deg, reshaped, light/colour varied |
| Moong_1_505_broken.png | broken | Synthetic | made from **Moong_1_007_broken.png** — rotated 54 deg, reshaped, light/colour varied |
| Moong_1_506_broken.png | broken | Synthetic | made from **Moong_1_015_broken.png** — rotated 55 deg, reshaped, light/colour varied |
| Moong_1_507_broken.png | broken | Synthetic | made from **Moong_1_076_broken.png** — rotated 68 deg, reshaped, light/colour varied |
| Moong_1_508_broken.png | broken | Synthetic | made from **Moong_1_098_broken.png** — rotated 55 deg, reshaped, light/colour varied |
| Moong_1_509_broken.png | broken | Synthetic | made from **Moong_1_011_broken.png** — rotated 65 deg, reshaped, light/colour varied |
| Moong_1_510_broken.png | broken | Synthetic | made from **Moong_1_014_broken.png** — rotated 186 deg, mirrored, reshaped, light/colour varied |
| Moong_1_511_broken.png | broken | Synthetic | made from **Moong_1_183_broken.png** — rotated 172 deg, mirrored, reshaped, light/colour varied |
| Moong_1_512_broken.png | broken | Synthetic | made from **Moong_1_185_broken.png** — rotated 172 deg, mirrored, reshaped, light/colour varied |
| Moong_1_513_broken.png | broken | Synthetic | made from **Moong_1_084_broken.png** — rotated 183 deg, mirrored, reshaped, light/colour varied |
| Moong_1_514_broken.png | broken | Synthetic | made from **Moong_1_013_broken.png** — rotated 155 deg, mirrored, reshaped, light/colour varied |
| Moong_1_515_broken.png | broken | Synthetic | made from **Moong_1_012_broken.png** — rotated 261 deg, mirrored, reshaped, light/colour varied |
| Moong_1_516_broken.png | broken | Synthetic | made from **Moong_1_184_broken.png** — rotated 234 deg, mirrored, reshaped, light/colour varied |
| Moong_1_517_broken.png | broken | Synthetic | made from **Moong_1_098_broken.png** — rotated 256 deg, mirrored, reshaped, light/colour varied |
| Moong_1_518_broken.png | broken | Synthetic | made from **Moong_1_011_broken.png** — rotated 250 deg, mirrored, reshaped, light/colour varied |
| Moong_1_519_broken.png | broken | Synthetic | made from **Moong_1_186_broken.png** — rotated 303 deg, reshaped, light/colour varied |
| Moong_1_520_broken.png | broken | Synthetic | made from **Moong_1_009_broken.png** — rotated 316 deg, reshaped, light/colour varied |
| Moong_1_521_broken.png | broken | Synthetic | made from **Moong_1_183_broken.png** — rotated 307 deg, reshaped, light/colour varied |
| Moong_1_522_broken.png | broken | Synthetic | made from **Moong_1_016_broken.png** — rotated 308 deg, reshaped, light/colour varied |
| Moong_1_523_broken.png | broken | Synthetic | made from **Moong_1_085_broken.png** — rotated 281 deg, reshaped, light/colour varied |
| Moong_1_524_broken.png | broken | Synthetic | made from **Moong_1_185_broken.png** — rotated 292 deg, reshaped, light/colour varied |
