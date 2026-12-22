import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchWordDefinition } from '../utils/api';
import { DictionaryEntry } from '../components/types';
import { useProgress } from '../components/progress';
import { useTheme } from '../components/theme';
import { speak } from '../components/utils';
import { words } from '../components/words';

// Turli apostroflarni bir xil hisoblaydi: o‘ = o'
const normalize = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ`]/g, "'").trim();

export default function Vocabulary() {
  const { c } = useTheme();
  const { favorites, toggleFavorite } = useProgress();
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [found, setFound] = useState<{ query: string; entry: DictionaryEntry } | null>(null);

  const q = normalize(query);
  const list = words.filter(
    (w) =>
      (!onlyFavorites || favorites.includes(w.id)) &&
      (normalize(w.english).includes(q) || normalize(w.uzbek).includes(q))
  );
  const entry = found && found.query === q ? found.entry : null;

  // Yozib bo'lgach lug'atdan qidiradi; eskirgan javoblar tashlab yuboriladi.
  useEffect(() => {
    if (q.length < 2) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const data = await fetchWordDefinition(encodeURIComponent(q));
      if (!cancelled && data?.[0]) setFound({ query: q, entry: data[0] });
    }, 500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [q]);

  return (
    <View style={[styles.container, { backgroundColor: c.bg }]}>
      <TextInput
        style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.card }]}
        placeholder="Inglizcha yoki o'zbekcha so'z..."
        placeholderTextColor={c.muted}
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
      />
      <Pressable onPress={() => setOnlyFavorites((v) => !v)} style={styles.filter}>
        <Ionicons name={onlyFavorites ? 'star' : 'star-outline'} size={18} color="#F5B301" />
        <Text style={{ color: c.text, marginLeft: 6 }}>Faqat sevimlilar ({favorites.length})</Text>
      </Pressable>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          entry ? (
            <View style={[styles.card, styles.column, { backgroundColor: c.card }]}>
              <Pressable onPress={() => speak(entry.word)} style={styles.wordRow}>
                <Text style={[styles.word, { color: c.text }]}>{entry.word}</Text>
                <Ionicons name="volume-high" size={22} color={c.primary} />
              </Pressable>
              {entry.meanings.map((meaning, i) => (
                <View key={i} style={styles.meaning}>
                  <Text style={{ color: c.muted, fontStyle: 'italic' }}>{meaning.partOfSpeech}</Text>
                  {meaning.definitions.slice(0, 2).map((def, j) => (
                    <Text key={j} style={{ color: c.text, marginTop: 4 }}>• {def.definition}</Text>
                  ))}
                </View>
              ))}
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <Text style={{ color: c.muted, textAlign: 'center', marginTop: 20 }}>Ro'yxatda topilmadi</Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: c.card }]}>
            <View style={styles.texts}>
              <Text style={[styles.english, { color: c.primary }]}>{item.english}</Text>
              <Text style={{ color: c.text }}>{item.uzbek}</Text>
            </View>
            <Pressable onPress={() => speak(item.english)} hitSlop={8} style={styles.iconButton}>
              <Ionicons name="volume-high" size={22} color={c.muted} />
            </Pressable>
            <Pressable onPress={() => toggleFavorite(item.id)} hitSlop={8} style={styles.iconButton}>
              <Ionicons name={favorites.includes(item.id) ? 'star' : 'star-outline'} size={22} color="#F5B301" />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 16, paddingHorizontal: 20 },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 },
  filter: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  list: { paddingBottom: 30 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 16, marginBottom: 12 },
  column: { flexDirection: 'column', alignItems: 'stretch' },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  word: { fontSize: 20, fontWeight: 'bold' },
  meaning: { marginTop: 10 },
  texts: { flex: 1 },
  english: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  iconButton: { padding: 6 },
});
