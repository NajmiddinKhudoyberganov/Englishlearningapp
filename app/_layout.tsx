import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../components/theme';

export default function RootLayout() {
  const { c } = useTheme();

  return (
    <>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.card },
          headerTintColor: c.text,
          contentStyle: { backgroundColor: c.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="video" options={{ title: 'Video Lessons' }} />
        <Stack.Screen name="video/[level]" options={{ title: 'Lessons' }} />
        <Stack.Screen name="vocabulary" options={{ title: 'Vocabulary' }} />
        <Stack.Screen name="flashcards" options={{ title: 'Flashcards' }} />
        <Stack.Screen name="quiz" options={{ title: 'Quiz' }} />
        <Stack.Screen name="articles" options={{ title: 'Articles' }} />
      </Stack>
    </>
  );
}
