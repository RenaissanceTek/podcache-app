import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { router } from 'expo-router';
import { PODCASTS, countHighlights } from '../../content/podcasts';
import { theme } from '../../lib/theme';

export default function Library() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sample podcasts</Text>
      <Text style={styles.sub}>Fictional content for v1. Tap to open.</Text>
      <FlatList
        data={PODCASTS}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ paddingVertical: 12 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/podcast/${item.id}`)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.host}>{item.host}</Text>
            <Text style={styles.meta}>
              {item.episodes.length} episodes · {countHighlights(item)} highlights
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg, padding: 16 },
  header: { color: theme.ink, fontSize: 22, fontWeight: '700' },
  sub: { color: theme.inkDim, fontSize: 14, marginTop: 4 },
  card: {
    backgroundColor: theme.bgElevated,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  title: { color: theme.ink, fontSize: 17, fontWeight: '600' },
  host: { color: theme.accent, fontSize: 13, marginTop: 2 },
  meta: { color: theme.inkDim, fontSize: 13, marginTop: 8 },
});
