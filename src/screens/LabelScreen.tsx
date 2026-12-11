import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SeedLabelBar } from '../components/SeedLabelBar';
import { TopBar } from '../components/TopBar';
import { colors } from '../theme';
import { CapturedPhoto, LABEL_OPTIONS, SeedLabel } from '../types';

type Props = {
  photo: CapturedPhoto;
  fileName: string;
  seedCount: number;
  saving: boolean;
  onSave: (labels: (SeedLabel | null)[], action: 'next' | 'done') => void;
};

export function LabelScreen({ photo, fileName, seedCount, saving, onSave }: Props) {
  const [labels, setLabels] = useState<(SeedLabel | null)[]>(
    Array.from({ length: seedCount }, () => null),
  );

  const updateLabel = (index: number, value: SeedLabel | null) => {
    setLabels((current) => current.map((label, i) => (i === index ? value : label)));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TopBar
        leftLabel="Done"
        onLeft={() => onSave(labels, 'done')}
        onRight={() => onSave(labels, 'next')}
        rightDisabled={saving}
        rightLabel="Next"
        title="Classify"
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        stickyHeaderIndices={[]}
      >
        <View style={styles.photoCard}>
          <Image resizeMode="contain" source={{ uri: photo.uri }} style={styles.photo} />
          <Text numberOfLines={1} style={styles.fileName}>
            {fileName}
          </Text>
        </View>

        <View style={styles.headingRow}>
          <View>
            <Text style={styles.heading}>
              {seedCount === 1 ? 'Choose a label' : `Label ${seedCount} seeds`}
            </Text>
            <Text style={styles.helper}>Tap a selected option again to clear it.</Text>
          </View>
          <Text style={styles.selectedCount}>
            {labels.filter(Boolean).length}/{seedCount}
          </Text>
        </View>

        {labels.map((label, index) => (
          <SeedLabelBar
            index={index}
            key={index}
            onChange={(value) => updateLabel(index, value)}
            selected={label}
            showIndex={seedCount > 1}
          />
        ))}

        <View style={styles.legend}>
          {LABEL_OPTIONS.map((option) => (
            <Text key={option.value} style={styles.legendItem}>
              <Text style={styles.legendCode}>{option.code}</Text> {option.title}
            </Text>
          ))}
        </View>
      </ScrollView>
      {saving ? (
        <View style={styles.savingOverlay}>
          <View style={styles.savingCard}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.savingText}>Saving photo and CSV…</Text>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  content: { padding: 16, paddingBottom: 34 },
  photoCard: { backgroundColor: colors.dark, borderRadius: 16, overflow: 'hidden' },
  photo: { height: 235, width: '100%' },
  fileName: { backgroundColor: 'rgba(0,0,0,0.46)', color: colors.white, fontSize: 12, paddingHorizontal: 13, paddingVertical: 9 },
  headingRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, marginTop: 21 },
  heading: { color: colors.text, fontSize: 22, fontWeight: '800' },
  helper: { color: colors.muted, fontSize: 13, marginTop: 4 },
  selectedCount: { backgroundColor: colors.primarySoft, borderRadius: 12, color: colors.primary, fontSize: 13, fontWeight: '800', overflow: 'hidden', paddingHorizontal: 10, paddingVertical: 6 },
  legend: { borderTopColor: colors.line, borderTopWidth: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginTop: 8, paddingTop: 16 },
  legendItem: { color: colors.muted, fontSize: 12 },
  legendCode: { color: colors.text, fontWeight: '900' },
  savingOverlay: { alignItems: 'center', backgroundColor: 'rgba(22,33,27,0.42)', bottom: 0, justifyContent: 'center', left: 0, position: 'absolute', right: 0, top: 0 },
  savingCard: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 18, flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingVertical: 17 },
  savingText: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
