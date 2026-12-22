import { Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const levels = [
  ['beginner', 'Beginner'],
  ['elementary', 'Elementary'],
  ['preIntermediate', 'Pre-Intermediate'],
  ['upperIntermediate', 'Upper-Intermediate'],
  ['advanced', 'Advanced'],
];

export default function VideoScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={[styles.button, styles.podcast]} onPress={() => router.push('/video/podcast')}>
        <Text style={styles.buttonText}>🎙️ Podcast</Text>
      </Pressable>

      <Text style={styles.title}>🎬 Choose Your English Level</Text>

      {levels.map(([key, name]) => (
        <Pressable key={key} style={styles.button} onPress={() => router.push(`/video/${key}`)}>
          <Text style={styles.buttonText}>{name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 50, paddingHorizontal: 20, backgroundColor: '#000', flexGrow: 1, alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 30, color: '#fff' },
  button: { backgroundColor: '#4f46e5', paddingVertical: 15, paddingHorizontal: 25, borderRadius: 20, marginVertical: 12, width: '90%' },
  podcast: { backgroundColor: '#DC2626', marginTop: 0, marginBottom: 36 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' },
});
