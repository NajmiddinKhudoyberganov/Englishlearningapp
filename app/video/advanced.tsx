// app/video/[level].tsx
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
export default function LevelVideos() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎧 Advanced Lessons</Text>
        <View style={styles.videoCard}>
          <YoutubePlayer height={200} play={false} videoId={'ZNGCUqeGA40'} />
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    paddingHorizontal: 15,
    backgroundColor: '#e9eff4',
    flexGrow: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#1a1a1a',
  },
  videoCard: {
    width: '100%',
    marginBottom: 25,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
});
