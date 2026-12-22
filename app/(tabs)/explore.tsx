import dictionary from '../../components/dictionary.json';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useProgress } from '../../components/progress';
import { useTheme } from '../../components/theme';
import { words } from '../../components/words';

export default function ProfileScreen() {
  const { c } = useTheme();
  const { known, favorites, best } = useProgress();

  const stats = [
    { label: "O'rganilgan so'zlar", value: `${known.length} / ${words.length + dictionary.length}` },
    { label: "Sevimli so'zlar", value: `${favorites.length}` },
    { label: 'Eng yaxshi test natijasi', value: `${best} / 10` },
  ];

  return (
    <View style={[styles.container, { backgroundColor: c.bg }]}>
      <View style={[styles.avatar, { backgroundColor: c.primary }]}>
        <Text style={styles.avatarText}>NK</Text>
      </View>
      <Text style={[styles.name, { color: c.text }]}>Najmiddin Khudoyberganov</Text>

      {stats.map((s) => (
        <Pressable
          key={s.label}
          disabled={s.label !== "Sevimli so'zlar"}
          onPress={() => router.push({ pathname: '/vocabulary', params: { favorites: '1' } })}
          style={[styles.row, { backgroundColor: c.card }]}
        >
          <Text style={{ color: c.muted }}>{s.label}</Text>
          <Text style={[styles.value, { color: c.text }]}>{s.value}{s.label === "Sevimli so'zlar" ? '  ›' : ''}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  avatar: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', padding: 16, borderRadius: 12, marginBottom: 10 },
  value: { fontWeight: 'bold' },
});
