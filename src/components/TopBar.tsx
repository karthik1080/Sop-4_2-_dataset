import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type Props = {
  title: string;
  leftLabel?: string;
  rightLabel?: string;
  onLeft?: () => void;
  onRight?: () => void;
  rightDisabled?: boolean;
  leftDisabled?: boolean;
  dark?: boolean;
};

export function TopBar({
  title,
  leftLabel,
  rightLabel,
  onLeft,
  onRight,
  rightDisabled,
  leftDisabled,
  dark,
}: Props) {
  const textColor = dark ? colors.white : colors.text;
  return (
    <View style={[styles.container, dark && styles.darkContainer]}>
      <View style={styles.actionSlot}>
        {leftLabel ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={leftLabel}
            disabled={leftDisabled}
            hitSlop={12}
            onPress={onLeft}
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}
          >
            <Text style={[styles.actionText, { color: textColor }, leftDisabled && styles.disabled]}>{leftLabel}</Text>
          </Pressable>
        ) : null}
      </View>
      <Text numberOfLines={1} style={[styles.title, { color: textColor }]}>
        {title}
      </Text>
      <View style={[styles.actionSlot, styles.rightSlot]}>
        {rightLabel ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightLabel}
            disabled={rightDisabled}
            hitSlop={12}
            onPress={onRight}
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}
          >
            <Text
              style={[
                styles.actionText,
                styles.strong,
                { color: textColor },
                rightDisabled && styles.disabled,
              ]}
            >
              {rightLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.background,
    borderBottomColor: colors.line,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    height: 68,
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  darkContainer: {
    backgroundColor: colors.black,
    borderBottomColor: '#333333',
  },
  actionSlot: {
    alignItems: 'flex-start',
    minWidth: 80,
  },
  rightSlot: { alignItems: 'flex-end' },
  action: { borderRadius: 10, minHeight: 48, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 12 },
  pressed: { opacity: 0.55 },
  actionText: { fontSize: 16 },
  strong: { fontWeight: '700' },
  disabled: { opacity: 0.4 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', textAlign: 'center' },
});
