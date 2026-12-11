import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '../components/TopBar';
import { colors, radii } from '../theme';

type Props = {
  initialCount: number;
  onBack: () => void;
  onContinue: (count: number) => void;
};

export function CountScreen({ initialCount, onBack, onContinue }: Props) {
  const [value, setValue] = useState(String(initialCount));
  const parsed = Number.parseInt(value, 10);
  const valid = Number.isInteger(parsed) && parsed >= 2 && parsed <= 50;

  const changeBy = (amount: number) => {
    const current = Number.isFinite(parsed) ? parsed : 2;
    setValue(String(Math.min(50, Math.max(2, current + amount))));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TopBar leftLabel="Back" onLeft={onBack} title="Many seeds" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View>
          <Text style={styles.eyebrow}>PHOTO SETUP</Text>
          <Text style={styles.title}>How many seeds will be in each photo?</Text>
          <Text style={styles.copy}>
            We’ll show one classification bar for every seed after you crop the photo.
          </Text>
        </View>

        <View>
          <View style={styles.counterCard}>
            <Pressable
              accessibilityLabel="Remove one seed"
              accessibilityRole="button"
              onPress={() => changeBy(-1)}
              style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <TextInput
              accessibilityLabel="Number of seeds"
              keyboardType="number-pad"
              maxLength={2}
              onChangeText={(text) => setValue(text.replace(/[^0-9]/g, ''))}
              selectTextOnFocus
              style={[styles.input, !valid && styles.inputInvalid]}
              value={value}
            />
            <Pressable
              accessibilityLabel="Add one seed"
              accessibilityRole="button"
              onPress={() => changeBy(1)}
              style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
          <Text style={[styles.hint, !valid && styles.error]}>
            {valid ? 'Choose from 2 to 50 seeds' : 'Enter a number from 2 to 50'}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={!valid}
          onPress={() => onContinue(parsed)}
          style={({ pressed }) => [
            styles.continueButton,
            !valid && styles.continueDisabled,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.continueText}>Open camera</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  container: { flex: 1, justifyContent: 'space-between', padding: 24, paddingBottom: 28 },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1.4, marginTop: 20 },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', letterSpacing: -0.5, lineHeight: 38, marginTop: 12 },
  copy: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 12 },
  counterCard: { alignItems: 'center', alignSelf: 'center', flexDirection: 'row', gap: 18 },
  stepButton: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.line, borderRadius: 24, borderWidth: 1, height: 64, justifyContent: 'center', width: 64 },
  stepText: { color: colors.text, fontSize: 31, fontWeight: '400', lineHeight: 34 },
  input: { backgroundColor: colors.surface, borderColor: colors.primary, borderRadius: radii.medium, borderWidth: 2, color: colors.text, fontSize: 44, fontWeight: '800', height: 92, padding: 0, textAlign: 'center', width: 112 },
  inputInvalid: { borderColor: colors.danger },
  hint: { color: colors.muted, fontSize: 13, marginTop: 13, textAlign: 'center' },
  error: { color: colors.danger },
  continueButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 15, justifyContent: 'center', minHeight: 56 },
  continueDisabled: { opacity: 0.4 },
  continueText: { color: colors.white, fontSize: 17, fontWeight: '800' },
  pressed: { opacity: 0.68 },
});
