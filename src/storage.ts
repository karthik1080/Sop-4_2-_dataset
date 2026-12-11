import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as IntentLauncher from 'expo-intent-launcher';
import { Platform } from 'react-native';

import {
  csvFileForMode,
  fileNameFromUri,
  formatPhotoName,
  INDIVIDUAL_CSV,
  makeCsvRow,
  maxSequenceInNames,
  MULTI_CSV,
} from './domain';
import { CaptureMode, DatasetStats, SeedLabel } from './types';
import { folderDocumentUri } from './folders';

const STATE_KEY = '@seed-classification/state-v1';
const ROOT = `${FileSystem.documentDirectory}SeedClassification/`;
const IMAGES = `${ROOT}images/`;

type SaveResult = {
  fileName: string;
  stats: DatasetStats;
  externalWarning?: string;
};

const DEFAULT_STATE: DatasetStats = {
  singleCount: 0,
  multiCount: 0,
  directoryUri: null,
};

async function ensureLocalDataset(): Promise<void> {
  await FileSystem.makeDirectoryAsync(IMAGES, { intermediates: true });
  for (const csvName of [INDIVIDUAL_CSV, MULTI_CSV]) {
    const uri = `${ROOT}${csvName}`;
    const info = await FileSystem.getInfoAsync(uri);
    if (!info.exists) await FileSystem.writeAsStringAsync(uri, '');
  }
}

async function readState(): Promise<DatasetStats> {
  const raw = await AsyncStorage.getItem(STATE_KEY);
  if (!raw) return { ...DEFAULT_STATE };
  try {
    const parsed = JSON.parse(raw) as Partial<DatasetStats>;
    return {
      singleCount: Number(parsed.singleCount) || 0,
      multiCount: Number(parsed.multiCount) || 0,
      directoryUri: typeof parsed.directoryUri === 'string' ? parsed.directoryUri : null,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

async function writeState(state: DatasetStats): Promise<void> {
  await AsyncStorage.setItem(STATE_KEY, JSON.stringify(state));
}

async function localImageNames(): Promise<string[]> {
  try {
    return await FileSystem.readDirectoryAsync(IMAGES);
  } catch {
    return [];
  }
}

export async function initializeDataset(): Promise<DatasetStats> {
  await ensureLocalDataset();
  const [stored, names] = await Promise.all([readState(), localImageNames()]);
  const next: DatasetStats = {
    ...stored,
    singleCount: Math.max(stored.singleCount, maxSequenceInNames(names, 'single')),
    multiCount: Math.max(stored.multiCount, maxSequenceInNames(names, 'multi')),
  };
  await writeState(next);
  return next;
}

async function appendLocalCsv(mode: CaptureMode, row: string): Promise<void> {
  const uri = `${ROOT}${csvFileForMode(mode)}`;
  const current = await FileSystem.readAsStringAsync(uri);
  await FileSystem.writeAsStringAsync(uri, `${current}${row}`);
}

async function findChild(directoryUri: string, fileName: string): Promise<string | null> {
  const entries = await FileSystem.StorageAccessFramework.readDirectoryAsync(directoryUri);
  return entries.find((entry) => fileNameFromUri(entry) === fileName) ?? null;
}

async function ensureExternalFile(
  directoryUri: string,
  fileName: string,
  mimeType: string,
): Promise<string> {
  const existing = await findChild(directoryUri, fileName);
  if (existing) return existing;
  const dot = fileName.lastIndexOf('.');
  const baseName = dot > 0 ? fileName.slice(0, dot) : fileName;
  return FileSystem.StorageAccessFramework.createFileAsync(
    directoryUri,
    baseName,
    mimeType,
  );
}

async function exportText(
  directoryUri: string,
  fileName: string,
  contents: string,
): Promise<void> {
  const uri = await ensureExternalFile(directoryUri, fileName, 'text/csv');
  await FileSystem.writeAsStringAsync(uri, contents);
}

async function exportImage(
  directoryUri: string,
  fileName: string,
  localUri: string,
): Promise<void> {
  const existing = await findChild(directoryUri, fileName);
  if (existing) return;
  const baseName = fileName.replace(/\.png$/i, '');
  const uri = await FileSystem.StorageAccessFramework.createFileAsync(
    directoryUri,
    baseName,
    'image/png',
  );
  const base64 = await FileSystem.readAsStringAsync(localUri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  await FileSystem.writeAsStringAsync(uri, base64, {
    encoding: FileSystem.EncodingType.Base64,
  });
}

async function syncCsvFiles(directoryUri: string): Promise<void> {
  for (const name of [INDIVIDUAL_CSV, MULTI_CSV]) {
    const contents = await FileSystem.readAsStringAsync(`${ROOT}${name}`);
    await exportText(directoryUri, name, contents);
  }
}

export async function saveLabeledPhoto(params: {
  mode: CaptureMode;
  seedCount: number;
  photoUri: string;
  labels: (SeedLabel | null)[];
}): Promise<SaveResult> {
  await ensureLocalDataset();
  const state = await initializeDataset();
  const nextNumber =
    params.mode === 'single' ? state.singleCount + 1 : state.multiCount + 1;
  const fileName = formatPhotoName(params.mode, params.seedCount, nextNumber);
  const localUri = `${IMAGES}${fileName}`;
  const row = makeCsvRow(fileName, params.labels);

  await FileSystem.copyAsync({ from: params.photoUri, to: localUri });
  await appendLocalCsv(params.mode, row);

  const nextState: DatasetStats = {
    ...state,
    singleCount: params.mode === 'single' ? nextNumber : state.singleCount,
    multiCount: params.mode === 'multi' ? nextNumber : state.multiCount,
  };
  await writeState(nextState);

  let externalWarning: string | undefined;
  if (nextState.directoryUri) {
    try {
      await exportImage(nextState.directoryUri, fileName, localUri);
      await syncCsvFiles(nextState.directoryUri);
    } catch {
      externalWarning =
        'The photo is safe inside the app, but the Downloads folder could not be updated. Use Sync now from the home screen.';
    }
  }

  return { fileName, stats: nextState, externalWarning };
}

export async function chooseExportFolder(): Promise<DatasetStats | null> {
  if (Platform.OS !== 'android') return null;

  let initialUri: string | undefined;
  try {
    initialUri = FileSystem.StorageAccessFramework.getUriForDirectoryInRoot('Download');
  } catch {
    initialUri = undefined;
  }

  const permission =
    await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync(initialUri);
  if (!permission.granted) return null;

  const directoryUri = permission.directoryUri;

  const state = await initializeDataset();
  const externalNames = (
    await FileSystem.StorageAccessFramework.readDirectoryAsync(directoryUri)
  ).map(fileNameFromUri);
  const next: DatasetStats = {
    directoryUri,
    singleCount: Math.max(state.singleCount, maxSequenceInNames(externalNames, 'single')),
    multiCount: Math.max(state.multiCount, maxSequenceInNames(externalNames, 'multi')),
  };
  await writeState(next);
  await syncAllToExportFolder(next);
  return next;
}

export async function syncAllToExportFolder(
  stateOverride?: DatasetStats,
): Promise<DatasetStats> {
  await ensureLocalDataset();
  const state = stateOverride ?? (await initializeDataset());
  if (!state.directoryUri) throw new Error('Choose a Downloads folder first.');

  const names = await localImageNames();
  for (const name of names) {
    if (!name.toLowerCase().endsWith('.png')) continue;
    await exportImage(state.directoryUri, name, `${IMAGES}${name}`);
  }
  await syncCsvFiles(state.directoryUri);
  return state;
}

export async function openExportFolder(): Promise<void> {
  const state = await initializeDataset();
  if (!state.directoryUri) throw new Error('Choose a storage folder first.');
  const documentUri = folderDocumentUri(state.directoryUri);
  try {
    await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
      data: documentUri,
      flags: 1,
      type: 'vnd.android.document/directory',
    });
  } catch {
    // Some vendor file managers do not handle directory VIEW intents. Android's
    // built-in folder browser receives a correctly typed initial Uri through SAF.
    // Browsing must never replace the app's selected save location.
    await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync(documentUri);
  }
}
