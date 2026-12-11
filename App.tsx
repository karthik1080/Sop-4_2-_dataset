import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, BackHandler } from 'react-native';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

import { formatPhotoName } from './src/domain';
import { exportFolderName } from './src/folders';
import { CameraScreen } from './src/screens/CameraScreen';
import { CountScreen } from './src/screens/CountScreen';
import { CropScreen } from './src/screens/CropScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LabelScreen } from './src/screens/LabelScreen';
import {
  chooseExportFolder,
  initializeDataset,
  openExportFolder,
  saveLabeledPhoto,
  syncAllToExportFolder,
} from './src/storage';
import {
  CapturedPhoto,
  CaptureMode,
  DatasetStats,
  ScreenName,
  SeedLabel,
} from './src/types';

const EMPTY_STATS: DatasetStats = {
  singleCount: 0,
  multiCount: 0,
  directoryUri: null,
};

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('home');
  const [mode, setMode] = useState<CaptureMode>('single');
  const [seedCount, setSeedCount] = useState(6);
  const [rawPhoto, setRawPhoto] = useState<CapturedPhoto | null>(null);
  const [croppedPhoto, setCroppedPhoto] = useState<CapturedPhoto | null>(null);
  const [stats, setStats] = useState<DatasetStats>(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [storageBusy, setStorageBusy] = useState(false);
  const openingFolderRef = useRef(false);

  useEffect(() => {
    initializeDataset()
      .then(setStats)
      .catch(() => {
        Alert.alert('Storage unavailable', 'The app could not prepare its local dataset folder.');
      })
      .finally(() => setLoading(false));
  }, []);

  const discardAndGoHome = useCallback(() => {
    setRawPhoto(null);
    setCroppedPhoto(null);
    setScreen('home');
  }, []);

  const confirmDiscard = useCallback(() => {
    if (screen !== 'label') {
      discardAndGoHome();
      return;
    }
    Alert.alert('Discard this photo?', 'It has not been saved yet.', [
      { text: 'Keep labeling', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: discardAndGoHome },
    ]);
  }, [discardAndGoHome, screen]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (saving) return true;
      if (screen === 'home') return false;
      if (screen === 'count') {
        setScreen('home');
      } else if (screen === 'camera') {
        discardAndGoHome();
      } else if (screen === 'crop') {
        setRawPhoto(null);
        setScreen('camera');
      } else {
        confirmDiscard();
      }
      return true;
    });
    return () => subscription.remove();
  }, [confirmDiscard, discardAndGoHome, saving, screen]);

  const startSingle = () => {
    setMode('single');
    setSeedCount(1);
    setScreen('camera');
  };

  const chooseFolder = async () => {
    setStorageBusy(true);
    try {
      const next = await chooseExportFolder();
      if (next) setStats(next);
    } catch {
      Alert.alert(
        'Could not connect that folder',
        'Select your storage folder and tap “Use this folder”, then try again.',
      );
    } finally {
      setStorageBusy(false);
    }
  };

  const syncFolder = async () => {
    setStorageBusy(true);
    try {
      const next = await syncAllToExportFolder();
      setStats(next);
      Alert.alert('Folder is up to date', 'All photos and both CSV files are synced.');
    } catch {
      Alert.alert(
        'Sync failed',
        'The folder permission may have changed. Use Change folder to reconnect it and try again.',
      );
    } finally {
      setStorageBusy(false);
    }
  };

  const openFolder = async () => {
    if (openingFolderRef.current) return;
    openingFolderRef.current = true;
    try {
      await openExportFolder();
    } catch {
      Alert.alert(
        'Could not open the folder',
        `Android could not open the folder browser. Open your Files app and look for “${exportFolderName(stats.directoryUri)}”, or use Change folder to reconnect it.`,
      );
    } finally {
      openingFolderRef.current = false;
    }
  };

  const onCaptured = (photo: CapturedPhoto) => {
    setRawPhoto(photo);
    setScreen('crop');
  };

  const onCropped = (photo: CapturedPhoto) => {
    setCroppedPhoto(photo);
    setScreen('label');
  };

  const savePhoto = async (
    labels: (SeedLabel | null)[],
    action: 'next' | 'done',
  ) => {
    if (!croppedPhoto || saving) return;
    setSaving(true);
    try {
      const result = await saveLabeledPhoto({
        labels,
        mode,
        photoUri: croppedPhoto.uri,
        seedCount,
      });
      setStats(result.stats);
      setRawPhoto(null);
      setCroppedPhoto(null);
      setScreen(action === 'next' ? 'camera' : 'home');
      if (result.externalWarning) {
        Alert.alert('Saved locally', result.externalWarning);
      }
    } catch {
      Alert.alert(
        'Photo not saved',
        'Nothing was counted. Please keep this screen open and try again.',
      );
    } finally {
      setSaving(false);
    }
  };

  const nextNumber = mode === 'single' ? stats.singleCount + 1 : stats.multiCount + 1;
  const fileName = formatPhotoName(mode, seedCount, nextNumber);
  const darkStatusBar = screen === 'camera' || screen === 'crop';

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style={darkStatusBar ? 'light' : 'dark'} />
      {screen === 'home' ? (
        <HomeScreen
          loading={loading}
          onChooseFolder={chooseFolder}
          onMulti={() => setScreen('count')}
          onOpenFolder={openFolder}
          onSingle={startSingle}
          onSync={syncFolder}
          stats={stats}
          storageBusy={storageBusy}
        />
      ) : null}

      {screen === 'count' ? (
        <CountScreen
          initialCount={seedCount}
          onBack={() => setScreen('home')}
          onContinue={(count) => {
            setMode('multi');
            setSeedCount(count);
            setScreen('camera');
          }}
        />
      ) : null}

      {screen === 'camera' ? (
        <CameraScreen
          onCaptured={onCaptured}
          onClose={discardAndGoHome}
          seedCount={seedCount}
        />
      ) : null}

      {screen === 'crop' && rawPhoto ? (
        <CropScreen
          onCropped={onCropped}
          onRetake={() => {
            setRawPhoto(null);
            setScreen('camera');
          }}
          photo={rawPhoto}
        />
      ) : null}

      {screen === 'label' && croppedPhoto ? (
        <LabelScreen
          fileName={fileName}
          onSave={savePhoto}
          photo={croppedPhoto}
          saving={saving}
          seedCount={seedCount}
        />
      ) : null}
    </SafeAreaProvider>
  );
}
