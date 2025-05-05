import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const levels = ['Beginner', 'Elementary', 'Pre-Intermediate', 'Upper-Intermediate', 'Advanced'];

export default function VideoScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎬 Choose Your English Level</Text>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={() => router.push(`/video/beginner`)}
      >
        <Text style={styles.buttonText}>Beginner</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={() => router.push(`/video/elementary`)}
      >
        <Text style={styles.buttonText}>Elementary</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={() => router.push(`/video/preIntermediate`)}
      >
        <Text style={styles.buttonText}>Pre-Intermediate</Text>
      </Pressable>Upper-Intermediate

      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={() => router.push(`/video/upperIntermediate`)}
      >
        <Text style={styles.buttonText}>Upper-Intermediate</Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={() => router.push(`/video/advanced`)}
      >
        <Text style={styles.buttonText}>Advanced</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 50,
    paddingHorizontal: 20,
    backgroundColor: '#000',
    flexGrow: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#fff',  // Changed text color to white for contrast
  },
  button: {
    backgroundColor: '#4f46e5',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginVertical: 12,
    width: '90%',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
