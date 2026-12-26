import { Text, Pressable, StyleSheet, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../components/theme';

const menu = [
  { href: '/video', icon: 'play-circle', label: 'Video Lessons' },
  { href: '/vocabulary', icon: 'book', label: 'Vocabulary' },
  { href: '/flashcards', icon: 'albums', label: 'Flashcards' },
  { href: '/quiz', icon: 'help-circle', label: 'Quiz' },
  { href: '/articles', icon: 'newspaper', label: 'Articles' },
] as const;

export default function HomeScreen() {
  const { c, toggle } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: c.bg }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: c.text }]}>Let's Learn English 🇬🇧</Text>

        {menu.map((item) => (
          <Link key={item.href} href={item.href} asChild>
            <Pressable style={StyleSheet.flatten([styles.button, { backgroundColor: c.primary }])}>
              <Ionicons name={item.icon} size={22} color="#fff" style={styles.icon} />
              <Text style={styles.buttonText}>{item.label}</Text>
            </Pressable>
          </Link>
        ))}
      </ScrollView>

      <Pressable onPress={toggle} style={styles.themeIcon} hitSlop={12}>
        <Ionicons name={c.dark ? 'sunny-outline' : 'moon-outline'} size={28} color={c.dark ? '#FFD700' : '#333'} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, paddingTop: 90 },
  themeIcon: { position: 'absolute', top: 40, right: 30 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  button: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, marginVertical: 8, width: 260 },
  icon: { marginRight: 10 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
