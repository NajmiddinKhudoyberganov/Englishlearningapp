import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Stack } from 'expo-router';
import YoutubePlayer from 'react-native-youtube-iframe';
import podcasts from '../../components/podcasts.json';

export default function PodcastScreen() {
  const [playing, setPlaying] = useState<string | null>(null);
  const { width } = useWindowDimensions();
  const height = ((width - 40) * 9) / 16;

  return (
    <>
      <Stack.Screen options={{ title: 'Podcast' }} />
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.list}
        data={podcasts as { id: string; title: string }[]}
        keyExtractor={(item) => item.id}
        extraData={playing}
        ListHeaderComponent={<Text style={styles.title}>The Diary Of A CEO</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {playing === item.id ? (
              <YoutubePlayer height={height} play videoId={item.id} />
            ) : (
              <Pressable onPress={() => setPlaying(item.id)}>
                <Image source={{ uri: `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg` }} style={styles.image} />
              </Pressable>
            )}
            <Text style={styles.name}>{item.title}</Text>
          </View>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  list: { padding: 20 },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#1c1c1e', borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  image: { width: '100%', aspectRatio: 16 / 9 },
  name: { color: '#fff', fontSize: 15, fontWeight: '600', padding: 12 },
});
