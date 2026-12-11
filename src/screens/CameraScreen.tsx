import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '../components/TopBar';
import { colors } from '../theme';
import { CapturedPhoto } from '../types';

type Props = {
  seedCount: number;
  onClose: () => void;
  onCaptured: (photo: CapturedPhoto) => void;
};

export function CameraScreen({ seedCount, onClose, onCaptured }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [ready, setReady] = useState(false);
  const [taking, setTaking] = useState(false);

  const takePhoto = async () => {
    if (!ready || taking || !cameraRef.current) return;
    setTaking(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 1 });
      if (photo) {
        onCaptured({ uri: photo.uri, width: photo.width, height: photo.height });
      }
    } catch {
      Alert.alert('Camera error', 'The photo could not be taken. Please try again.');
    } finally {
      setTaking(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.permissionPage}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionPage}>
        <View style={styles.permissionContent}>
          <Text style={styles.permissionTitle}>Camera access is needed</Text>
          <Text style={styles.permissionCopy}>
            The camera stays inside the app and photos are stored only in your seed dataset.
          </Text>
          <Pressable onPress={requestPermission} style={styles.permissionButton}>
            <Text style={styles.permissionButtonText}>Allow camera</Text>
          </Pressable>
          <Pressable onPress={onClose} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Back to home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <TopBar
        dark
        leftLabel="Close"
        onLeft={onClose}
        title={`${seedCount} ${seedCount === 1 ? 'seed' : 'seeds'}`}
      />
      <CameraView
        facing="back"
        onCameraReady={() => setReady(true)}
        ref={cameraRef}
        style={styles.camera}
      >
        <View style={styles.guide} pointerEvents="none">
          <View style={styles.guideCornerTopLeft} />
          <View style={styles.guideCornerTopRight} />
          <View style={styles.guideCornerBottomLeft} />
          <View style={styles.guideCornerBottomRight} />
        </View>
        <Text style={styles.cameraHint}>Keep every seed inside the frame</Text>
        <View style={styles.shutterArea}>
          <Pressable
            accessibilityLabel="Take photo"
            accessibilityRole="button"
            disabled={!ready || taking}
            onPress={takePhoto}
            style={({ pressed }) => [
              styles.shutterOuter,
              (!ready || taking) && styles.shutterDisabled,
              pressed && styles.shutterPressed,
            ]}
          >
            {taking ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <View style={styles.shutterInner} />
            )}
          </Pressable>
        </View>
      </CameraView>
    </SafeAreaView>
  );
}

const cornerBase = {
  borderColor: 'rgba(255,255,255,0.85)',
  height: 34,
  position: 'absolute' as const,
  width: 34,
};

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.black, flex: 1 },
  camera: { flex: 1 },
  guide: { bottom: 170, left: 28, position: 'absolute', right: 28, top: 52 },
  guideCornerTopLeft: { ...cornerBase, borderLeftWidth: 3, borderTopWidth: 3, left: 0, top: 0 },
  guideCornerTopRight: { ...cornerBase, borderRightWidth: 3, borderTopWidth: 3, right: 0, top: 0 },
  guideCornerBottomLeft: { ...cornerBase, borderBottomWidth: 3, borderLeftWidth: 3, bottom: 0, left: 0 },
  guideCornerBottomRight: { ...cornerBase, borderBottomWidth: 3, borderRightWidth: 3, bottom: 0, right: 0 },
  cameraHint: { alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 18, bottom: 132, color: colors.white, fontSize: 13, overflow: 'hidden', paddingHorizontal: 15, paddingVertical: 8, position: 'absolute' },
  shutterArea: { alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.52)', bottom: 0, height: 116, justifyContent: 'center', left: 0, position: 'absolute', right: 0 },
  shutterOuter: { alignItems: 'center', backgroundColor: 'transparent', borderColor: colors.white, borderRadius: 43, borderWidth: 4, height: 86, justifyContent: 'center', width: 86 },
  shutterInner: { backgroundColor: colors.white, borderRadius: 34, height: 68, width: 68 },
  shutterPressed: { transform: [{ scale: 0.92 }] },
  shutterDisabled: { opacity: 0.45 },
  permissionPage: { alignItems: 'center', backgroundColor: colors.background, flex: 1, justifyContent: 'center' },
  permissionContent: { padding: 30 },
  permissionTitle: { color: colors.text, fontSize: 27, fontWeight: '800', textAlign: 'center' },
  permissionCopy: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 12, textAlign: 'center' },
  permissionButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 14, marginTop: 28, paddingVertical: 16 },
  permissionButtonText: { color: colors.white, fontSize: 16, fontWeight: '800' },
  cancelButton: { alignItems: 'center', marginTop: 12, paddingVertical: 14 },
  cancelText: { color: colors.muted, fontSize: 15, fontWeight: '600' },
});
