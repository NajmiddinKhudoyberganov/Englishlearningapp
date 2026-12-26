import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchWordDefinition } from '../utils/api';
import { DictionaryEntry } from '../components/types';
import { useProgress } from '../components/progress';
import { useTheme } from '../components/theme';
import { useStored } from '../components/storage';
import { speak } from '../components/utils';
import { words } from '../components/words';
import dictionary from '../components/dictionary.json';
// Ta'riflar: WordNet 3.1, Copyright Princeton University
import definitions from '../components/definitions.json';
import examples from '../components/examples.json';

const levelKeys = ['beginner', 'elementary', 'preIntermediate', 'upperIntermediate', 'advanced'];
const levelNames = ['Beginner', 'Elementary', 'Pre-Int', 'Upper-Int', 'Advanced'];

const GROUP_SIZE = 30;
const SEEN_GOAL = 20; // shuncha so'z ekranda ko'rinsa, unit "ko'rildi" bo'ladi
const NONE: string[] = [];

// Turli apostroflarni bir xil hisoblaydi: o‘ = o'
const normalize = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ`]/g, "'").trim();

// Tarjimasi bor so'zlar va qolganlari birlashtiriladi, takrorlanganlari tashlab ketiladi
const translated = new Set(words.map((w) => normalize(w.english)));
const allWords = [
  ...words,
  ...(dictionary as [string, number][])
    .filter(([english]) => !translated.has(normalize(english)))
    .map(([english, i]) => ({
      id: `d:${english.toLowerCase()}`,
      english,
      uzbek: '',
      level: levelKeys[i],
    })),
];

export default function Vocabulary() {
  const { c } = useTheme();
  const { favorites, toggleFavorite } = useProgress();
  const [query, setQuery] = useState('');
  const params = useLocalSearchParams<{ favorites?: string }>();
  const [onlyFavorites, setOnlyFavorites] = useState(params.favorites === '1');
  const [found, setFound] = useState<{ query: string; entry: DictionaryEntry } | null>(null);

  const [level, setLevel] = useState<string | null>(null);
  const listRef = useRef<FlatList>(null);
  const [missing, setMissing] = useState('');
  const [group, setGroup] = useState<number | null>(null);
  const [seenUnits, setSeenUnits] = useStored('seenUnits', NONE);
  const viewing = useRef({ unit: '', total: 0, ids: new Set<string>() });
  // FlatList bu funksiyani almashtirishga ruxsat bermaydi, shuning uchun ref ichida turadi
  const onViewable = useRef(({ viewableItems }: { viewableItems: { key: string }[] }) => {
    const v = viewing.current;
    if (!v.unit) return;
    viewableItems.forEach((item) => v.ids.add(item.key));
    if (v.ids.size >= Math.min(SEEN_GOAL, v.total)) {
      const unit = v.unit;
      setSeenUnits((prev) => (prev.includes(unit) ? prev : [...prev, unit]));
    }
  }).current;

  const q = normalize(query);
  const list = allWords.filter(
    (w) =>
      (!onlyFavorites || favorites.includes(w.id)) &&
      (!level || w.level === level) &&
      (normalize(w.english).includes(q) || normalize(w.uzbek).includes(q))
  );
  // Daraja tanlansa, so'zlar 30 talik guruhlarga bo'linadi (qidiruv va sevimlilarda bo'linmaydi)
  const grouped = !!level && !q && !onlyFavorites;
  const groupCount = Math.ceil(list.length / GROUP_SIZE);
  const shown = grouped && group !== null ? list.slice(group * GROUP_SIZE, (group + 1) * GROUP_SIZE) : list;
  const unit = grouped && group !== null ? `${level}-${group}` : '';
  if (viewing.current.unit !== unit) viewing.current = { unit, total: shown.length, ids: new Set() };
  const online = found && found.query === q ? found.entry : null;
  // Internetdan topilmasa, ilova ichidagi ta'rif ko'rsatiladi
  const offline = (definitions as Record<string, string[][]>)[q];
  const entry: DictionaryEntry | null =
    online ??
    (offline
      ? {
          word: query.trim(),
          phonetics: [],
          meanings: offline.map(([partOfSpeech, definition]) => ({ partOfSpeech, definitions: [{ definition }] })),
        }
      : null);

  const example = (examples as Record<string, string>)[q];

  // Yozib bo'lgach lug'atdan qidiradi; eskirgan javoblar tashlab yuboriladi.
  useEffect(() => {
    if (q.length < 2) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const data = await fetchWordDefinition(encodeURIComponent(q));
      if (cancelled) return;
      if (data?.[0]) setFound({ query: q, entry: data[0] });
      else setMissing(q);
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

      <View style={styles.levels}>
        {levelKeys.map((key, i) => (
          <Pressable
            key={key}
            onPress={() => {
              setLevel(level === key ? null : key);
              setGroup(null);
            }}
            style={[styles.chip, { borderColor: c.border, backgroundColor: level === key ? c.primary : c.card }]}
          >
            <Text style={{ color: level === key ? '#fff' : c.text }}>{levelNames[i]}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={{ color: c.muted, marginBottom: 8 }}>{list.length} ta so'z</Text>

      {grouped && group === null ? (
        <FlatList
          key="groups"
          data={Array.from({ length: groupCount }, (_, i) => i)}
          keyExtractor={(i) => String(i)}
          numColumns={3}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setGroup(item)}
              style={[styles.tile, { backgroundColor: c.card, borderColor: c.border }]}
            >
              <Text style={[styles.english, { color: c.primary }]}>
                Unit {item + 1}{seenUnits.includes(`${level}-${item}`) ? ' ✓' : ''}
              </Text>
              <Text style={{ color: c.muted, fontSize: 12 }}>
                {item * GROUP_SIZE + 1}–{Math.min((item + 1) * GROUP_SIZE, list.length)}
              </Text>
            </Pressable>
          )}
        />
      ) : (
        <>
          {grouped && group !== null && (
            <View style={styles.groupBar}>
              <Pressable onPress={() => setGroup(null)} hitSlop={8} style={styles.wordRow}>
                <Ionicons name="chevron-back" size={20} color={c.primary} />
                <Text style={{ color: c.primary }}>Unitlar</Text>
              </Pressable>
              <Text style={{ color: c.text, fontWeight: 'bold' }}>
                Unit {group + 1}{seenUnits.includes(unit) ? ' ✓' : ''}
              </Text>
              <Pressable
                disabled={group === groupCount - 1}
                onPress={() => setGroup(group + 1)}
                hitSlop={8}
                style={[styles.wordRow, { opacity: group === groupCount - 1 ? 0.3 : 1 }]}
              >
                <Text style={{ color: c.primary }}>Keyingi</Text>
                <Ionicons name="chevron-forward" size={20} color={c.primary} />
              </Pressable>
            </View>
          )}
          <FlatList
            ref={listRef}
            key={`words-${group}`}
            data={shown}
            onViewableItemsChanged={onViewable}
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
                  {example && <Text style={[styles.meaning, { color: c.text }]}>Misol: {example}</Text>}
                </View>
              ) : example ? (
                <View style={[styles.card, styles.column, { backgroundColor: c.card }]}>
                  <Text style={[styles.word, { color: c.text }]}>{query.trim()}</Text>
                  <Text style={[styles.meaning, { color: c.text }]}>Misol: {example}</Text>
                </View>
              ) : q.length >= 2 ? (
                <Text style={{ color: c.muted, marginBottom: 12 }}>
                  {missing === q ? "Ta'rif topilmadi (yoki internet yo'q)" : "Ta'rif qidirilmoqda..."}
                </Text>
              ) : undefined
            }
            ListEmptyComponent={
              <Text style={{ color: c.muted, textAlign: 'center', marginTop: 20 }}>Ro'yxatda topilmadi</Text>
            }
            renderItem={({ item }) => (
              <View style={[styles.card, { backgroundColor: c.card }]}>
                <Pressable
                  style={styles.texts}
                  onPress={() => {
                    setQuery(item.english);
                    listRef.current?.scrollToOffset({ offset: 0 });
                  }}
                >
                  <Text style={[styles.english, { color: c.primary }]}>{item.english}</Text>
                  <Text style={{ color: item.uzbek ? c.text : c.muted }}>
                    {item.uzbek}
                  </Text>
                  <Text style={{ color: c.muted, fontSize: 12, marginTop: 4 }}>Ta'rifni ko'rish uchun bosing</Text>
                </Pressable>
                <Pressable onPress={() => speak(item.english)} hitSlop={8} style={styles.iconButton}>
                  <Ionicons name="volume-high" size={22} color={c.muted} />
                </Pressable>
                <Pressable onPress={() => toggleFavorite(item.id)} hitSlop={8} style={styles.iconButton}>
                  <Ionicons name={favorites.includes(item.id) ? 'star' : 'star-outline'} size={22} color="#F5B301" />
                </Pressable>
              </View>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 16, paddingHorizontal: 20 },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 },
  filter: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  list: { paddingBottom: 30 },
  gridRow: { gap: 10, marginBottom: 10 },
  tile: { width: '31%', borderWidth: 1, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  groupBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  levels: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  chip: { borderWidth: 1, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 16, marginBottom: 12 },
  column: { flexDirection: 'column', alignItems: 'stretch' },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  word: { fontSize: 20, fontWeight: 'bold' },
  meaning: { marginTop: 10 },
  texts: { flex: 1 },
  english: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  iconButton: { padding: 6 },
});
