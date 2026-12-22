import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from './theme';

const levels = [
  [null, 'Hammasi'],
  ['beginner', 'Beginner'],
  ['elementary', 'Elementary'],
  ['preIntermediate', 'Pre-Int'],
  ['upperIntermediate', 'Upper-Int'],
  ['advanced', 'Advanced'],
] as const;

// Tepada daraja tugmalari; daraja almashsa, ichidagi ekran qaytadan boshlanadi
export function LevelScreen({ children }: { children: (level: string | null) => React.ReactNode }) {
  const { c } = useTheme();
  const [level, setLevel] = useState<string | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={styles.row}>
        {levels.map(([key, name]) => (
          <Pressable
            key={name}
            onPress={() => setLevel(key)}
            style={[styles.chip, { borderColor: c.border, backgroundColor: level === key ? c.primary : c.card }]}
          >
            <Text style={{ color: level === key ? '#fff' : c.text }}>{name}</Text>
          </Pressable>
        ))}
      </View>
      <View key={level ?? 'all'} style={{ flex: 1 }}>
        {children(level)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingTop: 12 },
  chip: { borderWidth: 1, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
});
