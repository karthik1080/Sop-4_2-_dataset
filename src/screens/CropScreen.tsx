import * as ImageManipulator from 'expo-image-manipulator';
import { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  LayoutChangeEvent,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '../components/TopBar';
import { colors } from '../theme';
import { CapturedPhoto, CropRect } from '../types';

type Props = {
  photo: CapturedPhoto;
  onRetake: () => void;
  onCropped: (photo: CapturedPhoto) => void;
};

type Handle = 'move' | 'nw' | 'ne' | 'sw' | 'se';
const INITIAL_CROP: CropRect = { x: 0.06, y: 0.06, width: 0.88, height: 0.88 };
const MIN_SIZE = 0.12;
const HANDLE_SIZE = 48;
const IMAGE_MARGIN = HANDLE_SIZE / 2;
const CORNERS = [
  { id: 'nw', label: 'Top left' },
  { id: 'ne', label: 'Top right' },
  { id: 'sw', label: 'Bottom left' },
  { id: 'se', label: 'Bottom right' },
] as const;

function clamp(value: number, low: number, high: number) {
  return Math.min(high, Math.max(low, value));
}

export function CropScreen({ photo, onRetake, onCropped }: Props) {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [crop, setCrop] = useState<CropRect>(INITIAL_CROP);
  const [working, setWorking] = useState(false);
  const cropRef = useRef(crop);
  const workingRef = useRef(false);

  const changeCrop = (next: CropRect) => {
    cropRef.current = next;
    setCrop(next);
  };

  const imageRect = useMemo(() => {
    const scale = Math.min(
      Math.max(1, viewport.width - IMAGE_MARGIN * 2) / photo.width,
      Math.max(1, viewport.height - IMAGE_MARGIN * 2) / photo.height,
    );
    const width = photo.width * scale;
    const height = photo.height * scale;
    return {
      x: (viewport.width - width) / 2,
      y: (viewport.height - height) / 2,
      width,
      height,
    };
  }, [photo.height, photo.width, viewport.height, viewport.width]);

  // Keep responders stable throughout a drag. Each handle is a sibling of the
  // move surface so touches outside the crop rectangle still reach the corner.
  const responders = useMemo(() => {
    const createResponder = (handle: Handle) => {
      let start = INITIAL_CROP;
      return PanResponder.create({
        onStartShouldSetPanResponder: () => !workingRef.current,
        onMoveShouldSetPanResponder: () => !workingRef.current,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => { start = cropRef.current; },
        onPanResponderMove: (_, gesture) => {
          const dx = gesture.dx / imageRect.width;
          const dy = gesture.dy / imageRect.height;
          let next: CropRect;
          if (handle === 'move') {
            next = {
              ...start,
              x: clamp(start.x + dx, 0, 1 - start.width),
              y: clamp(start.y + dy, 0, 1 - start.height),
            };
          } else {
            const left = handle === 'nw' || handle === 'sw';
            const top = handle === 'nw' || handle === 'ne';
            const startRight = start.x + start.width;
            const startBottom = start.y + start.height;
            const x = left ? clamp(start.x + dx, 0, startRight - MIN_SIZE) : start.x;
            const y = top ? clamp(start.y + dy, 0, startBottom - MIN_SIZE) : start.y;
            const right = left ? startRight : clamp(startRight + dx, start.x + MIN_SIZE, 1);
            const bottom = top ? startBottom : clamp(startBottom + dy, start.y + MIN_SIZE, 1);
            next = { x, y, width: right - x, height: bottom - y };
          }
          cropRef.current = next;
          setCrop(next);
        },
      });
    };
    return {
      move: createResponder('move'),
      nw: createResponder('nw'),
      ne: createResponder('ne'),
      sw: createResponder('sw'),
      se: createResponder('se'),
    };
  }, [imageRect.height, imageRect.width]);

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setViewport({ width, height });
  };

  const applyCrop = async () => {
    if (workingRef.current || viewport.width === 0) return;
    workingRef.current = true;
    setWorking(true);
    try {
      const current = cropRef.current;
      const originX = clamp(Math.round(current.x * photo.width), 0, photo.width - 1);
      const originY = clamp(Math.round(current.y * photo.height), 0, photo.height - 1);
      const cropPixels = {
        originX,
        originY,
        width: clamp(Math.round(current.width * photo.width), 1, photo.width - originX),
        height: clamp(Math.round(current.height * photo.height), 1, photo.height - originY),
      };
      const actions: ImageManipulator.Action[] = [{ crop: cropPixels }];
      if (Math.max(cropPixels.width, cropPixels.height) > 2400) {
        actions.push(cropPixels.width >= cropPixels.height
          ? { resize: { width: 2400 } }
          : { resize: { height: 2400 } });
      }
      const result = await ImageManipulator.manipulateAsync(photo.uri, actions, {
        compress: 1,
        format: ImageManipulator.SaveFormat.PNG,
      });
      onCropped({ uri: result.uri, width: result.width, height: result.height });
    } catch {
      Alert.alert('Could not crop photo', 'Try adjusting the crop again, or tap Retake.');
    } finally {
      workingRef.current = false;
      setWorking(false);
    }
  };

  const left = imageRect.x + crop.x * imageRect.width;
  const top = imageRect.y + crop.y * imageRect.height;
  const width = crop.width * imageRect.width;
  const height = crop.height * imageRect.height;

  return (
    <SafeAreaView style={styles.safe}>
      <TopBar
        dark
        leftLabel="Retake"
        leftDisabled={working}
        onLeft={onRetake}
        onRight={applyCrop}
        rightDisabled={working || viewport.width === 0}
        rightLabel="Use crop"
        title="Crop photo"
      />
      <View onLayout={onLayout} style={styles.workspace}>
        {viewport.width > 0 ? (
          <>
            <Image
              resizeMode="contain"
              source={{ uri: photo.uri }}
              style={[styles.image, {
                left: imageRect.x, top: imageRect.y,
                width: imageRect.width, height: imageRect.height,
              }]}
            />
            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
              <View style={[styles.shade, { left: 0, right: 0, top: 0, height: top }]} />
              <View style={[styles.shade, { left: 0, top, width: left, height }]} />
              <View style={[styles.shade, { left: left + width, right: 0, top, height }]} />
              <View style={[styles.shade, { left: 0, right: 0, top: top + height, bottom: 0 }]} />
            </View>
            <View
              accessibilityLabel="Move crop area"
              testID="crop-area"
              style={[styles.cropBox, { left, top, width, height }]}
              {...responders.move.panHandlers}
            >
              <View style={styles.gridVerticalOne} pointerEvents="none" />
              <View style={styles.gridVerticalTwo} pointerEvents="none" />
              <View style={styles.gridHorizontalOne} pointerEvents="none" />
              <View style={styles.gridHorizontalTwo} pointerEvents="none" />
            </View>
            {CORNERS.map(({ id, label }) => (
              <View
                accessibilityLabel={`${label} crop handle`}
                testID={`crop-handle-${id}`}
                key={id}
                style={[styles.handleTarget, {
                  left: left + (id === 'ne' || id === 'se' ? width : 0) - HANDLE_SIZE / 2,
                  top: top + (id === 'sw' || id === 'se' ? height : 0) - HANDLE_SIZE / 2,
                }]}
                {...responders[id].panHandlers}
              >
                <View pointerEvents="none" style={styles.handleDot} />
              </View>
            ))}
          </>
        ) : null}
        {working ? (
          <View style={styles.workingOverlay}>
            <ActivityIndicator color={colors.white} size="large" />
            <Text style={styles.workingText}>Preparing photo…</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.instructions}>
        <Text style={styles.instructionText}>Drag inside to move · drag corners to resize</Text>
        <Pressable
          accessibilityRole="button"
          disabled={working}
          onPress={() => changeCrop({ x: 0, y: 0, width: 1, height: 1 })}
          style={styles.resetButton}
        >
          <Text style={styles.resetText}>Reset to full image</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.black, flex: 1 },
  workspace: { flex: 1, overflow: 'hidden' },
  image: { position: 'absolute' },
  shade: { backgroundColor: 'rgba(0,0,0,0.58)', position: 'absolute' },
  cropBox: { borderColor: colors.white, borderWidth: 2, position: 'absolute' },
  handleTarget: {
    alignItems: 'center', justifyContent: 'center', position: 'absolute',
    height: HANDLE_SIZE, width: HANDLE_SIZE, zIndex: 2,
  },
  handleDot: {
    backgroundColor: colors.white, borderColor: colors.primary,
    borderRadius: 14, borderWidth: 2, height: 28, width: 28,
  },
  gridVerticalOne: { backgroundColor: 'rgba(255,255,255,0.45)', bottom: 0, left: '33.333%', position: 'absolute', top: 0, width: StyleSheet.hairlineWidth },
  gridVerticalTwo: { backgroundColor: 'rgba(255,255,255,0.45)', bottom: 0, left: '66.666%', position: 'absolute', top: 0, width: StyleSheet.hairlineWidth },
  gridHorizontalOne: { backgroundColor: 'rgba(255,255,255,0.45)', height: StyleSheet.hairlineWidth, left: 0, position: 'absolute', right: 0, top: '33.333%' },
  gridHorizontalTwo: { backgroundColor: 'rgba(255,255,255,0.45)', height: StyleSheet.hairlineWidth, left: 0, position: 'absolute', right: 0, top: '66.666%' },
  instructions: { alignItems: 'center', backgroundColor: colors.black, paddingTop: 12 },
  instructionText: { color: '#D4D7D5', fontSize: 13 },
  resetButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 16 },
  resetText: { color: colors.white, fontSize: 14, fontWeight: '700' },
  workingOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', zIndex: 3 },
  workingText: { color: colors.white, fontSize: 14, fontWeight: '700', marginTop: 12 },
});
