import { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Stack, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { getPodcast, formatTs } from '../../content/podcasts';
import { addCard, getCards } from '../../lib/storage';
import { newCard } from '../../lib/srs';
import { theme } from '../../lib/theme';

export default function PodcastDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const podcast = getPodcast(id ?? '');
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const refresh = useCallback(async () => {
    const cards = await getCards();
    setAddedIds(new Set(cards.map((c) => c.highlightId)));
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  if (!podcast) {
    return (
      <View style={styles.empty}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.emptyText}>Podcast not found.</Text>
      </View>
    );
  }

  const handleAdd = async (highlightId: string) => {
    const cardId = `card-${highlightId}`;
    await addCard(newCard(cardId, highlightId));
    await refresh();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Stack.Screen options={{ title: podcast.title }} />
      <Text style={styles.title}>{podcast.title}</Text>
      <Text style={styles.host}>{podcast.host}</Text>
      <Text style={styles.desc}>{podcast.description}</Text>

      {podcast.episodes.map((ep) => (
        <View key={ep.id} style={styles.episode}>
          <Text style={styles.episodeTitle}>{ep.title}</Text>
          <Text style={styles.episodeMeta}>{ep.highlights.length} highlights</Text>
          {ep.highlights.map((h) => {
            const added = addedIds.has(h.id);
            return (
              <View key={h.id} style={styles.highlight}>
                <Text style={styles.quote}>&ldquo;{h.quote}&rdquo;</Text>
                <View style={styles.hRow}>
                  <Text style={styles.ts}>at {formatTs(h.timestampSec)}</Text>
                  <Pressable
                    style={[styles.addBtn, added && styles.addBtnDone]}
                    disabled={added}
                    onPress={() => handleAdd(h.id)}
                  >
                    <Text style={[styles.addLabel, added && { color: theme.inkDim }]}>
                      {added ? 'Added' : 'Add to review'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  empty: { flex: 1, backgroundColor: theme.bg, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: theme.inkDim },
  title: { color: theme.ink, fontSize: 24, fontWeight: '700' },
  host: { color: theme.accent, fontSize: 14, marginTop: 4 },
  desc: { color: theme.inkDim, fontSize: 14, marginTop: 8, lineHeight: 20 },
  episode: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  episodeTitle: { color: theme.ink, fontSize: 16, fontWeight: '600' },
  episodeMeta: { color: theme.inkDim, fontSize: 12, marginTop: 2 },
  highlight: {
    backgroundColor: theme.bgElevated,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginTop: 10,
  },
  quote: { color: theme.ink, fontSize: 15, lineHeight: 22 },
  hRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  ts: { color: theme.inkDim, fontSize: 12 },
  addBtn: {
    backgroundColor: theme.accent,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  addBtnDone: { backgroundColor: theme.bgElevated, borderWidth: 1, borderColor: theme.border },
  addLabel: { color: '#000', fontWeight: '700', fontSize: 13 },
});
