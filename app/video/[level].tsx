import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import YoutubePlayer from 'react-native-youtube-iframe';
import { useTheme } from '../../components/theme';
import { levels } from '../../components/videos';

export default function LevelVideos() {
  const { level } = useLocalSearchParams<{ level: string }>();
  const { c } = useTheme();
  const data = levels[level];

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: data ? `${data.title} Lessons` : 'Lessons' }} />
      {data ? (
        data.videos.map((videoId) => (
          <View key={videoId} style={styles.card}>
            <YoutubePlayer height={200} play={false} videoId={videoId} />
          </View>
        ))
      ) : (
        <Text style={{ color: c.muted }}>Bu daraja topilmadi</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  card: { marginBottom: 20, borderRadius: 16, overflow: 'hidden' },
});
