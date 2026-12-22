// app/video/[level].tsx
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';


export default function LevelVideos() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>🎧 Elementary Lessons</Text>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'E_-P7XaP8RA'} />
            </View>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'oxA9DMP-GS0'} />
            </View>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'a4gK4E6-zG8'} />
            </View>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'vDBo5i-HyGQ'} />
            </View>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'GdQJKNqz2WM'} />
            </View>
            <View style={styles.videoCard}>
                <YoutubePlayer height={200} play={false} videoId={'wFrTIoX0b5k'} />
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
