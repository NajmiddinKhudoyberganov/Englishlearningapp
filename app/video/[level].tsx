import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import YoutubePlayer from 'react-native-youtube-iframe';

const lessons: Record<string, { name: string; videos: string[] }> = {
  beginner: { name: 'Beginner', videos: ['JICXJ2CDOFw', 'lvHGD5aDQaw', 'Re-HxmWCBrg', '0Hw4OyuOmCg', '4wq3NGyIMng', 'iZoo4py4y_M'] },
  elementary: { name: 'Elementary', videos: ['E_-P7XaP8RA', 'oxA9DMP-GS0', 'a4gK4E6-zG8', 'vDBo5i-HyGQ', 'GdQJKNqz2WM', 'wFrTIoX0b5k'] },
  preIntermediate: { name: 'Pre-Intermediate', videos: ['G5MWhdlkQwc', 'XxTM0GTH0eg', 'DXcRIN02c6o', 'itAluiHdH6w'] },
  upperIntermediate: { name: 'Upper-Intermediate', videos: ['fVVT0cOln2Q', 'EVts3Ui_0AI'] },
  advanced: { name: 'Advanced', videos: ['yePLuwL3FbM', 'rtufWBLOXgw'] },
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
