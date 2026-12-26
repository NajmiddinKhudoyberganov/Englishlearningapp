import { useState } from 'react';
import { Text, Pressable, ScrollView, StyleSheet, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { articles } from '../components/articles';
import { useStored } from '../components/storage';
import { useTheme } from '../components/theme';
import { useStreak } from '../components/streak';

const NONE: string[] = [];

export default function Articles() {
  const { c } = useTheme();
  const [open, setOpen] = useState<number | null>(null);

  const [read, setRead] = useStored('readArticles', NONE);

  const { record } = useStreak();

  const toggle = (title: string) => {
    if (!read.includes(title)) record();
    setRead((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]));
  };

  if (open !== null) {
    const { title } = articles[open];
    const done = read.includes(title);
    return (
      <>
        <Pressable onPress={() => setOpen(null)} style={styles.back}>
          <Text style={{ color: c.primary, fontSize: 16 }}>← Maqolalar ro'yxati</Text>
        </Pressable>
        <Pressable onPress={() => toggle(title)} style={[styles.mark, { backgroundColor: done ? '#16A34A' : c.primary }]}>
          <Text style={styles.markText}>{done ? "✓ O'qildi" : "O'qildi deb belgilash"}</Text>
        </Pressable>
        <WebView
          originWhitelist={['*']}
          source={{ html: articles[open].html }}
          // Tashqi havolalar telefon brauzerida ochiladi
          onShouldStartLoadWithRequest={(request) => {
            if (!request.url.startsWith('http')) return true;
            Linking.openURL(request.url);
            return false;
          }}
        />
      </>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.list}>
      <Text style={{ color: c.muted, marginBottom: 12 }}>
        O'qildi: {articles.filter((a) => read.includes(a.title)).length} / {articles.length}
      </Text>
      {articles.map((article, i) => (
        <Pressable key={article.title} onPress={() => setOpen(i)} style={[styles.item, { backgroundColor: c.card }]}>
          <Text style={{ color: c.text, fontSize: 17 }}>{i + 1}. {article.title}</Text>
          <Text style={{ color: read.includes(article.title) ? '#16A34A' : c.muted, marginTop: 4 }}>
            {read.includes(article.title) ? "✓ O'qildi" : "O'qilmadi"}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { padding: 20 },
  item: { padding: 18, borderRadius: 12, marginBottom: 12 },
  back: { padding: 14 },
  mark: { marginHorizontal: 14, marginBottom: 10, padding: 12, borderRadius: 10, alignItems: 'center' },
  markText: { color: '#fff', fontWeight: '600' },
});
