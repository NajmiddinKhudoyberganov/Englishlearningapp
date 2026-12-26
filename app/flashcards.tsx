import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useProgress } from '../components/progress';
import { useTheme } from '../components/theme';
import { shuffle, speak } from '../components/utils';
import { words } from '../components/words';
import { LevelScreen } from '../components/levels';

export default function Flashcards() {
  return <LevelScreen>{(level) => <Groups key={level ?? 'all'} level={level} />}</LevelScreen>;
}

const SIZE = 20;

function Groups({ level }: { level: string | null }) {
  const { c } = useTheme();
  const { known } = useProgress();
  const [group, setGroup] = useState(0);
  const all = words.filter((w) => !level || w.level === level);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView nestedScrollEnabled style={styles.groups} contentContainerStyle={styles.grid}>
        {Array.from({ length: Math.ceil(all.length / SIZE) }, (_, g) => {
          const part = all.slice(g * SIZE, (g + 1) * SIZE);
          const learned = part.filter((w) => known.includes(w.id)).length;
          const done = learned === part.length;
          return (
            <Pressable key={g} onPress={() => setGroup(g)} style={[styles.group, { backgroundColor: g === group ? c.primary : c.card }]}>
              <Text style={{ color: g === group ? '#fff' : c.text }}>{g + 1}{done ? ' ✓' : ''}</Text>
              {learned > 0 && (
                <Text style={{ color: g === group ? '#fff' : c.muted, fontSize: 11 }}>{learned}/{part.length}</Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
      <Deck key={group} pool={all.slice(group * SIZE, (group + 1) * SIZE)} />
    </View>
  );
}

function Deck({ pool }: { pool: typeof words }) {
  const { c } = useTheme();
  const { known, markWord } = useProgress();
  const [deck, setDeck] = useState(() => shuffle(pool));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = deck[index];

  const answer = (isKnown: boolean) => {
    markWord(card.id, isKnown);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  const restart = (onlyUnknown: boolean) => {
    setDeck(shuffle(onlyUnknown ? pool.filter((w) => !known.includes(w.id)) : pool));
    setIndex(0);
    setFlipped(false);
  };

  if (!card) {
    const learned = pool.filter((w) => known.includes(w.id)).length;
    return (
      <View style={[styles.container, { backgroundColor: c.bg }]}>
        <Text style={[styles.big, { color: c.text }]}>Tugadi! 🎉</Text>
        <Text style={{ color: c.muted, marginVertical: 12 }}>O'rganilgan: {learned} / {pool.length}</Text>
        {learned < pool.length && (
          <Pressable onPress={() => restart(true)} style={[styles.button, { backgroundColor: c.primary }]}>
            <Text style={styles.buttonText}>Bilmaganlarimni takrorlash</Text>
          </Pressable>
        )}
        <Pressable onPress={() => restart(false)} style={[styles.button, { backgroundColor: c.primary }]}>
          <Text style={styles.buttonText}>Boshidan</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: c.bg }]}>
      <Text style={{ color: c.muted }}>{index + 1} / {deck.length}</Text>

      <Pressable onPress={() => setFlipped((v) => !v)} style={[styles.card, { backgroundColor: c.card }]}>
        <Text style={[styles.big, { color: c.text }]}>{flipped ? card.uzbek : card.english}</Text>
        <Text style={{ color: c.muted, marginTop: 16 }}>Ag'darish uchun bosing</Text>
      </Pressable>

      <Pressable onPress={() => speak(card.english)} hitSlop={12}>
        <Ionicons name="volume-high" size={34} color={c.primary} />
      </Pressable>

      <View style={styles.row}>
        <Pressable onPress={() => answer(false)} style={[styles.answer, { backgroundColor: '#DC2626' }]}>
          <Text style={styles.buttonText}>Bilmadim</Text>
        </Pressable>
        <Pressable onPress={() => answer(true)} style={[styles.answer, { backgroundColor: '#16A34A' }]}>
          <Text style={styles.buttonText}>Bildim</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  groups: { flexGrow: 0, alignSelf: 'stretch', maxHeight: 120, marginVertical: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, paddingHorizontal: 8 },
  group: { width: 52, height: 44, borderRadius: 10, borderWidth: 0, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { alignSelf: 'stretch', minHeight: 240, borderRadius: 20, alignItems: 'center', justifyContent: 'center', padding: 24, marginVertical: 20 },
  big: { fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  row: { flexDirection: 'row', gap: 12, marginTop: 28 },
  answer: { flex: 1, padding: 16, borderRadius: 12, alignItems: 'center' },
  button: { alignSelf: 'stretch', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
