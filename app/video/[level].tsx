import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import YoutubePlayer from 'react-native-youtube-iframe';

const lessons: Record<string, { name: string; videos: string[] }> = {
  beginner: { name: 'Beginner', videos: ['JICXJ2CDOFw', 'lvHGD5aDQaw', 'Re-HxmWCBrg', '0Hw4OyuOmCg', '4wq3NGyIMng', 'iZoo4py4y_M'] },
  elementary: { name: 'Elementary', videos: ['3JZ_D3ELwOQ'] },
  preIntermediate: { name: 'Pre-Intermediate', videos: ['3JZ_D3ELwOQ'] },
  upperIntermediate: { name: 'Upper-Intermediate', videos: ['sNPnbI1arSE'] },
  advanced: { name: 'Advanced', videos: ['V-_O7nl0Ii0'] },
};

export default function LevelVideos() {
  const { level } = useLocalSearchParams<{ level: string }>();
  const lesson = lessons[level];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎧 {lesson?.name} Lessons</Text>
      {lesson?.videos.map((videoId) => (
        <View key={videoId} style={styles.videoCard}>
          <YoutubePlayer height={200} play={false} videoId={videoId} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  container: { paddingVertical: 30, paddingHorizontal: 15 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#fff', textAlign: 'center' },
  videoCard: { width: '100%', marginBottom: 25, backgroundColor: '#1c1c1e', borderRadius: 16, overflow: 'hidden' },
});
