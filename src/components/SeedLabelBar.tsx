import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';
import { LABEL_OPTIONS, SeedLabel } from '../types';

type Props = {
  index: number;
  selected: SeedLabel | null;
  onChange: (value: SeedLabel | null) => void;
  showIndex: boolean;
};

export function SeedLabelBar({ index, selected, onChange, showIndex }: Props) {
  return (
    <View style={styles.wrapper}>
      {showIndex ? <Text style={styles.seedLabel}>Seed {index + 1}</Text> : null}
      <View style={styles.segmented}>
        {LABEL_OPTIONS.map((option, optionIndex) => {
          const active = selected === option.value;
          return (
            <Pressable
              accessibilityLabel={`${showIndex ? `Seed ${index + 1}, ` : ''}${option.title}`}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              key={option.value}
              onPress={() => onChange(active ? null : option.value)}
              style={({ pressed }) => [
                styles.segment,
                optionIndex > 0 && styles.segmentDivider,
                active && { backgroundColor: option.color },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.code, active && styles.activeCode]}>{option.code}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 13 },
  seedLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  segmented: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    overflow: 'hidden',
  },
  segment: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  segmentDivider: { borderLeftColor: colors.line, borderLeftWidth: 1 },
  code: { color: colors.text, fontSize: 16, fontWeight: '800' },
  activeCode: { color: colors.white },
  pressed: { opacity: 0.7 },
});
