import { CaptureMode, SeedLabel } from './types';

export const INDIVIDUAL_CSV = 'individual_seeds.csv';
export const MULTI_CSV = 'multiple_seeds.csv';

export function formatPhotoName(
  mode: CaptureMode,
  seedCount: number,
  nextNumber: number,
): string {
  const count = mode === 'single' ? 1 : seedCount;
  const sequence =
    mode === 'single' ? String(nextNumber).padStart(2, '0') : String(nextNumber);
  return `Moong_${count}_${sequence}.png`;
}

export function csvFileForMode(mode: CaptureMode): string {
  return mode === 'single' ? INDIVIDUAL_CSV : MULTI_CSV;
}

export function makeCsvRow(fileName: string, labels: (SeedLabel | null)[]): string {
  return `${fileName},${labels.map((label) => label ?? '').join(',')}\n`;
}

export function fileNameFromUri(uri: string): string {
  try {
    return decodeURIComponent(uri).split('/').pop() ?? '';
  } catch {
    return uri.split('/').pop() ?? '';
  }
}

export function maxSequenceInNames(names: string[], mode: CaptureMode): number {
  let max = 0;
  for (const name of names) {
    const match = /^Moong_(\d+)_(\d+)\.png$/i.exec(name);
    if (!match) continue;
    const seedCount = Number(match[1]);
    const sequence = Number(match[2]);
    const isRequestedMode = mode === 'single' ? seedCount === 1 : seedCount > 1;
    if (isRequestedMode && Number.isFinite(sequence)) max = Math.max(max, sequence);
  }
  return max;
}
