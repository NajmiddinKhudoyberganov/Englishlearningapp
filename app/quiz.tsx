import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useProgress } from '../components/progress';
import { useStored } from '../components/storage';
import { useTheme } from '../components/theme';
import { useStreak } from '../components/streak';
import { shuffle } from '../components/utils';
import { words } from '../components/words';
import { LevelScreen } from '../components/levels';

const SIZE = 20;
// Har bir test guruhining oxirgi natijasi, masalan { "beginner-0": "16/20" }
const NO_RESULTS: Record<string, string> = {};

const levelWords = (level: string | null) => words.filter((w) => !level || w.level === level);

function makeQuestions(level: string | null, group: number) {
  const pool = levelWords(level);
  return shuffle(pool.slice(group * SIZE, (group + 1) * SIZE))
    .map((word) => ({
      word,
      options: shuffle([word, ...shuffle(pool.filter((w) => w.id !== word.id && w.uzbek !== word.uzbek)).slice(0, 3)]),
    }));
}

export default function Quiz() {
  return <LevelScreen>{(level) => <Game level={level} />}</LevelScreen>;
}

function Game({ level }: { level: string | null }) {
  const { c } = useTheme();
  const { best, saveScore } = useProgress();
  const { record } = useStreak();
  const [questions, setQuestions] = useState(() => makeQuestions(level, 0));
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [results, setResults] = useStored('quizResults', NO_RESULTS);
  const resultKey = (g: number) => `${level ?? 'all'}-${g}`;
  const question = questions[index];
  const total = questions.length;
  const groupCount = Math.ceil(levelWords(level).length / SIZE);

  const pick = (id: string) => {
    if (picked) return;
    setPicked(id);
    record();
    if (id === question.word.id) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (index === total - 1) {
      saveScore(Math.round((score / total) * 100));
      setResults((prev) => ({ ...prev, [resultKey(group)]: `${score}/${total}` }));
    }
    setPicked(null);
    setIndex((i) => i + 1);
  };

  const restart = (g = group) => {
    setGroup(g);
    setQuestions(makeQuestions(level, g));
    setIndex(0);
    setScore(0);
    setStreak(0);
    setPicked(null);
  };

  const groups = (
    <ScrollView nestedScrollEnabled style={styles.groups} contentContainerStyle={styles.grid}>
      {Array.from({ length: groupCount }, (_, g) => (
        <Pressable key={g} onPress={() => restart(g)} style={[styles.group, { backgroundColor: g === group ? c.primary : c.card, borderColor: c.border }]}>
          <Text style={{ color: g === group ? '#fff' : c.text }}>{g + 1}{results[resultKey(g)] ? ' ✓' : ''}</Text>
          {results[resultKey(g)] && (
            <Text style={{ color: g === group ? '#fff' : c.muted, fontSize: 11 }}>{results[resultKey(g)]}</Text>
          )}
        </Pressable>
      ))}
    </ScrollView>
  );

  if (!question) {
    return (
      <View style={[styles.done, { backgroundColor: c.bg }]}>
        <Text style={[styles.title, { color: c.text }]}>Natija: {score} / {total}</Text>
        <Text style={{ color: c.muted, marginBottom: 24 }}>Eng yaxshi natija: {best}%</Text>
        <Pressable onPress={() => restart()} style={[styles.next, { backgroundColor: c.primary }]}>
          <Text style={styles.nextText}>Yana bir marta</Text>
        </Pressable>
        <View style={{ alignSelf: 'stretch' }}>{groups}</View>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      {groups}
      <Text style={{ color: c.muted }}>Savol: {index + 1} / {total} · To'g'ri: {score}</Text>
      {results[resultKey(group)] && (
        <Text style={{ color: c.muted }}>Oxirgi natija: {results[resultKey(group)]}</Text>
      )}
      {picked && streak > 0 && streak % 5 === 0 && (
        <View style={styles.streak}>
          <Text style={styles.streakText}>🔥 {streak} in a row!</Text>
        </View>
      )}
      <Text style={[styles.title, { color: c.text }]}>{question.word.english}</Text>

      {question.options.map((option) => {
        let background = c.card;
        if (picked && option.id === question.word.id) background = '#16A34A';
        else if (picked === option.id) background = '#DC2626';
        const colored = background !== c.card;

        return (
          <Pressable key={option.id} onPress={() => pick(option.id)} style={[styles.option, { backgroundColor: background, borderColor: c.border }]}>
            <Text style={{ color: colored ? '#fff' : c.text, fontSize: 16 }}>{option.uzbek}</Text>
          </Pressable>
        );
      })}

      {picked && (
        <Pressable onPress={next} style={[styles.next, { backgroundColor: c.primary }]}>
          <Text style={styles.nextText}>{index === total - 1 ? 'Natijani ko\'rish' : 'Keyingisi'}</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  groups: { flexGrow: 0, alignSelf: 'stretch', maxHeight: 150, marginVertical: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, paddingHorizontal: 8 },
  group: { width: 52, height: 44, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  streak: { backgroundColor: '#16A34A', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  streakText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', marginVertical: 24, textAlign: 'center' },
  option: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  next: { alignSelf: 'stretch', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  nextText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
