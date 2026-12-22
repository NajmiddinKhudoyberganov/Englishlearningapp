import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useProgress } from '../components/progress';
import { useTheme } from '../components/theme';
import { shuffle } from '../components/utils';
import { words } from '../components/words';
import { LevelScreen } from '../components/levels';

const TOTAL = 10;

function makeQuestions(level: string | null) {
  const pool = words.filter((w) => !level || w.level === level);
  return shuffle(pool)
    .slice(0, TOTAL)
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
  const [questions, setQuestions] = useState(() => makeQuestions(level));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const question = questions[index];

  const pick = (id: string) => {
    if (picked) return;
    setPicked(id);
    if (id === question.word.id) setScore((s) => s + 1);
  };

  const next = () => {
    if (index === TOTAL - 1) saveScore(score);
    setPicked(null);
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setQuestions(makeQuestions(level));
    setIndex(0);
    setScore(0);
    setPicked(null);
  };

  if (!question) {
    return (
      <View style={[styles.done, { backgroundColor: c.bg }]}>
        <Text style={[styles.title, { color: c.text }]}>Natija: {score} / {TOTAL}</Text>
        <Text style={{ color: c.muted, marginBottom: 24 }}>Eng yaxshi natija: {best}</Text>
        <Pressable onPress={restart} style={[styles.next, { backgroundColor: c.primary }]}>
          <Text style={styles.nextText}>Yana bir marta</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      <Text style={{ color: c.muted }}>{index + 1} / {TOTAL} · Ball: {score}</Text>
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
          <Text style={styles.nextText}>{index === TOTAL - 1 ? 'Natijani ko\'rish' : 'Keyingisi'}</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', marginVertical: 24, textAlign: 'center' },
  option: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  next: { alignSelf: 'stretch', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  nextText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
