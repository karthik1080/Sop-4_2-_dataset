import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radii } from '../theme';
import { DatasetStats } from '../types';
import { exportFolderName } from '../folders';

type Props = {
  stats: DatasetStats;
  loading: boolean;
  storageBusy: boolean;
  onSingle: () => void;
  onMulti: () => void;
  onChooseFolder: () => void;
  onOpenFolder: () => void;
  onSync: () => void;
};

export function HomeScreen({
  stats,
  loading,
  storageBusy,
  onSingle,
  onMulti,
  onChooseFolder,
  onOpenFolder,
  onSync,
}: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <View style={styles.seedShape} />
          </View>
          <Text style={styles.brand}>SEED CAPTURE</Text>
        </View>

        <Text style={styles.title}>How many seeds are in this photo?</Text>
        <Text style={styles.subtitle}>
          Choose a capture mode. You can keep taking photos without returning here.
        </Text>

        <View style={styles.modeRow}>
          <Pressable
            accessibilityRole="button"
            onPress={onSingle}
            style={({ pressed }) => [
              styles.modeCard,
              styles.singleCard,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.oneSeed} />
            <Text style={styles.modeTitle}>1 seed</Text>
            <Text style={styles.modeDescription}>One label per photo</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onMulti}
            style={({ pressed }) => [styles.modeCard, pressed && styles.pressed]}
          >
            <View style={styles.seedCluster}>
              <View style={[styles.miniSeed, styles.miniOne]} />
              <View style={[styles.miniSeed, styles.miniTwo]} />
              <View style={[styles.miniSeed, styles.miniThree]} />
            </View>
            <Text style={styles.modeTitle}>Many seeds</Text>
            <Text style={styles.modeDescription}>Label each seed in order</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>PHOTOS SAVED</Text>
        <View style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{loading ? '—' : stats.singleCount}</Text>
            <Text style={styles.statLabel}>Single</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{loading ? '—' : stats.multiCount}</Text>
            <Text style={styles.statLabel}>Multi-seed</Text>
          </View>
        </View>

        <View style={styles.storageCard}>
          <View style={styles.storageHeadingRow}>
            <View style={[styles.statusDot, stats.directoryUri && styles.statusDotConnected]} />
            <View style={styles.storageHeadingText}>
              <Text style={styles.storageTitle}>
                {stats.directoryUri ? 'Storage folder connected' : 'Saved safely in the app'}
              </Text>
              <Text style={styles.storageCopy}>
                {stats.directoryUri
                  ? `${exportFolderName(stats.directoryUri)} · images + 2 CSV files`
                  : 'Choose a folder to make the files visible outside the app.'}
              </Text>
            </View>
          </View>

          {storageBusy ? (
            <View style={styles.busyRow}>
              <ActivityIndicator color={colors.primary} />
              <Text style={styles.busyText}>Updating folder…</Text>
            </View>
          ) : stats.directoryUri ? (
            <View>
              <View style={styles.storageButtons}>
                <Pressable accessibilityRole="button" onPress={onOpenFolder} style={styles.storagePrimaryButton}>
                  <Text style={styles.storagePrimaryText}>Open folder</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={onSync} style={styles.storageSecondaryButton}>
                  <Text style={styles.storageSecondaryText}>Sync now</Text>
                </Pressable>
              </View>
              <Pressable accessibilityRole="button" onPress={onChooseFolder} style={styles.changeFolderButton}>
                <Text style={styles.storageSecondaryText}>Change folder</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable accessibilityRole="button" onPress={onChooseFolder} style={styles.storagePrimaryButton}>
              <Text style={styles.storagePrimaryText}>Choose storage folder</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  content: { paddingBottom: 36, paddingHorizontal: 20, paddingTop: 24 },
  brandRow: { alignItems: 'center', flexDirection: 'row', marginBottom: 32 },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    height: 34,
    justifyContent: 'center',
    marginRight: 10,
    width: 34,
  },
  seedShape: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 10,
    height: 18,
    transform: [{ rotate: '-35deg' }],
    width: 11,
  },
  brand: { color: colors.primary, fontSize: 13, fontWeight: '900', letterSpacing: 1.5 },
  title: { color: colors.text, fontSize: 31, fontWeight: '800', letterSpacing: -0.7, lineHeight: 38 },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 23, marginTop: 10 },
  modeRow: { flexDirection: 'row', gap: 12, marginTop: 26 },
  modeCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.large,
    borderWidth: 1,
    flex: 1,
    minHeight: 190,
    padding: 18,
  },
  singleCard: { backgroundColor: colors.primarySoft, borderColor: '#BFD3C8' },
  oneSeed: {
    alignSelf: 'center',
    backgroundColor: '#B7915D',
    borderBottomLeftRadius: 31,
    borderBottomRightRadius: 13,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 31,
    height: 62,
    marginBottom: 18,
    marginTop: 4,
    transform: [{ rotate: '-32deg' }],
    width: 40,
  },
  seedCluster: { alignSelf: 'center', height: 84, marginBottom: 0, width: 90 },
  miniSeed: {
    backgroundColor: '#B7915D',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 22,
    height: 42,
    position: 'absolute',
    width: 27,
  },
  miniOne: { left: 9, top: 6, transform: [{ rotate: '-35deg' }] },
  miniTwo: { right: 8, top: 13, transform: [{ rotate: '22deg' }] },
  miniThree: { bottom: 1, left: 31, transform: [{ rotate: '-4deg' }] },
  modeTitle: { color: colors.text, fontSize: 19, fontWeight: '800', marginBottom: 6 },
  modeDescription: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  pressed: { opacity: 0.68, transform: [{ scale: 0.985 }] },
  sectionLabel: { color: colors.muted, fontSize: 11, fontWeight: '800', letterSpacing: 1.3, marginBottom: 9, marginTop: 30 },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
    flexDirection: 'row',
    paddingVertical: 17,
  },
  stat: { alignItems: 'center', flex: 1 },
  statNumber: { color: colors.text, fontSize: 27, fontWeight: '800' },
  statLabel: { color: colors.muted, fontSize: 13, marginTop: 2 },
  statDivider: { backgroundColor: colors.line, width: 1 },
  storageCard: { backgroundColor: colors.surface, borderRadius: radii.medium, marginTop: 14, padding: 17 },
  storageHeadingRow: { alignItems: 'flex-start', flexDirection: 'row' },
  statusDot: { backgroundColor: '#C9CDC9', borderRadius: 6, height: 12, marginRight: 11, marginTop: 5, width: 12 },
  statusDotConnected: { backgroundColor: '#43A16F' },
  storageHeadingText: { flex: 1 },
  storageTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  storageCopy: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  storageButtons: { flexDirection: 'row', gap: 9, marginTop: 15 },
  storagePrimaryButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 12, flex: 1, justifyContent: 'center', marginTop: 15, minHeight: 46, paddingHorizontal: 12 },
  storagePrimaryText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  storageSecondaryButton: { alignItems: 'center', borderColor: colors.line, borderRadius: 12, borderWidth: 1, flex: 1, justifyContent: 'center', marginTop: 15, minHeight: 46, paddingHorizontal: 12 },
  storageSecondaryText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  changeFolderButton: { alignItems: 'center', justifyContent: 'center', minHeight: 48, marginTop: 8 },
  busyRow: { alignItems: 'center', flexDirection: 'row', gap: 10, marginTop: 18 },
  busyText: { color: colors.muted, fontSize: 14 },
});
