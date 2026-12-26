import { View, Text, StyleSheet, Pressable, ScrollView, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useProgress } from '../../components/progress';
import { useTheme } from '../../components/theme';
import { useStored } from '../../components/storage';
import { words } from '../../components/words';
import { articles } from '../../components/articles';

const NONE: string[] = [];
const NO_RESULTS: Record<string, string> = {};
const SIZE = 20;

// Quiz va flashcarddagi barcha bo'lim tugmalari ("Hammasi" va har bir daraja)
const tests = [null, 'beginner', 'elementary', 'preIntermediate', 'upperIntermediate', 'advanced'].flatMap((level) => {
  const pool = words.filter((w) => !level || w.level === level);
  return Array.from({ length: Math.ceil(pool.length / SIZE) }, (_, g) => ({
    key: `${level ?? 'all'}-${g}`,
    ids: pool.slice(g * SIZE, (g + 1) * SIZE).map((w) => w.id),
  }));
});

const levels = [
  ['beginner', 'Beginner'],
  ['elementary', 'Elementary'],
  ['preIntermediate', 'Pre-Int'],
  ['upperIntermediate', 'Upper-Int'],
  ['advanced', 'Advanced'],
];

export default function ProfileScreen() {
  const { c } = useTheme();
  const { known, favorites } = useProgress();
  const [name, setName] = useStored('userName', '');
  const initials = name.trim().split(/\s+/).slice(0, 2).map((x) => x.charAt(0).toUpperCase()).join('');

  const [read] = useStored('readArticles', NONE);
  const [results] = useStored('quizResults', NO_RESULTS);
  const knownIds = new Set(known);
  const quizDone = tests.filter((t) => results[t.key]).length;
  const cardsDone = tests.filter((t) => t.ids.every((id) => knownIds.has(id))).length;
  const readCount = articles.filter((a) => read.includes(a.title)).length;
  const learned = words.filter((w) => knownIds.has(w.id));
  const total = words.length;
  const ratio = total ? learned.length / total : 0;
  // 1% dan kichik natija 0% bo'lib ko'rinmasligi uchun
  const raw = ratio * 100;
  const percent = raw > 0 && raw < 1 ? raw.toFixed(2).replace('.', ',') : String(Math.floor(raw));

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: c.primary }]}>
          <Text style={styles.avatarText}>{initials || '?'}</Text>
        </View>
        <TextInput
          value={name}
          onChangeText={(t) => setName(() => t)}
          placeholder="Ismingizni yozing"
          placeholderTextColor={c.muted}
          maxLength={40}
          style={[styles.name, { color: c.text, alignSelf: 'stretch' }]}
        />
      </View>

      <View style={[styles.card, { backgroundColor: c.card }]}>
        <Text style={{ color: c.muted }}>O'rganilgan so'zlar</Text>
        <View style={styles.progressLine}>
          <Text style={[styles.big, { color: c.text }]}>
            {learned.length}
            <Text style={[styles.total, { color: c.muted }]}> / {total}</Text>
          </Text>
          <Text style={[styles.percent, { color: c.text }]}>{percent}%</Text>
        </View>
        <View style={[styles.track, { backgroundColor: c.bg }]}>
          <View style={[styles.fill, { backgroundColor: c.primary, width: `${ratio * 100}%` }]} />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: c.card, gap: 14 }]}>
        {levels.map(([key, name]) => {
          const all = words.filter((w) => w.level === key).length;
          if (!all) return null;
          const done = learned.filter((w) => w.level === key).length;
          return (
            <View key={key}>
              <View style={styles.levelLine}>
                <Text style={{ color: c.text }}>{name}</Text>
                <Text style={{ color: c.muted }}>{done} / {all}</Text>
              </View>
              <View style={[styles.track, { backgroundColor: c.bg }]}>
                <View style={[styles.fill, { backgroundColor: c.primary, width: `${(done / all) * 100}%` }]} />
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.pair}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/vocabulary', params: { favorites: '1' } })}
          style={({ pressed }) => [styles.card, styles.half, { backgroundColor: c.card, opacity: pressed ? 0.7 : 1 }]}
        >
          <Text style={[styles.number, { color: c.text }]}>{favorites.length}</Text>
          <Text style={{ color: c.muted }}>Sevimli so'zlar ›</Text>
        </Pressable>
      </View>

      {([
        ['Tugatilgan quizlar', quizDone, tests.length],
        ['Tugatilgan flashcard bo\'limlari', cardsDone, tests.length],
        ['O\'qilgan maqolalar', readCount, articles.length],
      ] as const).map(([title, done, all]) => (
        <View key={title} style={[styles.card, { backgroundColor: c.card }]}>
          <View style={styles.levelLine}>
            <Text style={{ color: c.text }}>{title}</Text>
            <Text style={{ color: c.muted }}>{done} / {all}</Text>
          </View>
          <View style={[styles.track, { backgroundColor: c.bg }]}>
            <View style={[styles.fill, { backgroundColor: c.primary, width: `${(done / (all || 1)) * 100}%` }]} />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 96, gap: 12 },
  header: { alignItems: 'center', marginBottom: 12 },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  card: { padding: 16, borderRadius: 16 },
  progressLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8, marginBottom: 12 },
  big: { fontSize: 36, fontWeight: 'bold' },
  total: { fontSize: 16, fontWeight: 'normal' },
  percent: { fontSize: 18, fontWeight: 'bold' },
  track: { height: 10, borderRadius: 5, overflow: 'hidden' },
  fill: { height: '100%' },
  levelLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  pair: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  number: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
});
