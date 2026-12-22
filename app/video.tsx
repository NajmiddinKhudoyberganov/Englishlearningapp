import { Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../components/theme';
import { levels } from '../components/videos';

export default function VideoScreen() {
  const router = useRouter();
  const { c } = useTheme();

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: c.text }]}>🎬 Choose Your English Level</Text>

      {Object.entries(levels).map(([key, level]) => (
        <Pressable
          key={key}
          style={({ pressed }) => [styles.button, { backgroundColor: c.primary, opacity: pressed ? 0.8 : 1 }]}
          onPress={() => router.push({ pathname: '/video/[level]', params: { level: key } })}
        >
          <Text style={styles.buttonText}>{level.title}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 40, paddingHorizontal: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  button: { paddingVertical: 15, borderRadius: 20, marginVertical: 10, width: '90%' },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' },
});
