export type CaptureMode = 'single' | 'multi';

export type ScreenName = 'home' | 'count' | 'camera' | 'crop' | 'label';

export type SeedLabel =
  | 'normal'
  | 'shrivelled'
  | 'broken'
  | 'discolored'
  | 'moisture';

export type CropRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type CapturedPhoto = {
  uri: string;
  width: number;
  height: number;
};

export type DatasetStats = {
  singleCount: number;
  multiCount: number;
  directoryUri: string | null;
};

export const LABEL_OPTIONS: readonly {
  code: string;
  value: SeedLabel;
  title: string;
  color: string;
}[] = [
  { code: 'No', value: 'normal', title: 'Normal', color: '#357A5B' },
  { code: 'Sh', value: 'shrivelled', title: 'Shrivelled', color: '#A56A20' },
  { code: 'Br', value: 'broken', title: 'Broken', color: '#A64A3A' },
  { code: 'Dc', value: 'discolored', title: 'Discolored', color: '#76528C' },
  { code: 'Ma', value: 'moisture', title: 'Moisture affected', color: '#39758E' },
];
