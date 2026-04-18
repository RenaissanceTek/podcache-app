import { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getCards, updateCard, bumpStreak } from '../../lib/storage';
import { review as srsReview, type Card, type Grade } from '../../lib/srs';
import { getHighlight, getEpisode, formatTs } from '../../content/podcasts';
import { theme } from '../../lib/theme';

export default function Review() {
  const [cards, setCards] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const all = await getCards();
    const now = Date.now();
    const due = all.filter((c) => c.due <= now);
    setCards(due);
    setIdx(0);
    setRevealed(false);
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return <View style={styles.empty}><Text style={styles.emptyText}>Loading</Text></View>;
  }

  if (cards.length === 0 || idx >= cards.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Nothing due</Text>
        <Text style={styles.emptyText}>
          Add highlights from the Library tab to start reviewing.
        </Text>
      </View>
    );
  }

  const card = cards[idx];
  const highlight = getHighlight(card.highlightId);
  const episode = highlight ? getEpisode(highlight.podcastId, highlight.episodeId) : undefined;

  if (!highlight) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Card references missing highlight.</Text>
      </View>
    );
  }

  const handleGrade = async (grade: Grade) => {
    const updated = srsReview(card, grade);
    await updateCard(updated);
    await bumpStreak();
    const nextIdx = idx + 1;
    if (nextIdx >= cards.length) {
      setIdx(nextIdx);
    } else {
      setIdx(nextIdx);
      setRevealed(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>{idx + 1} / {cards.length}</Text>

      <View style={styles.card}>
        <Text style={styles.quote}>&ldquo;{highlight.quote}&rdquo;</Text>
        {revealed && (
          <View style={styles.meta}>
            <Text style={styles.metaText}>{episode?.title ?? 'Episode'}</Text>
            <Text style={styles.metaText}>at {formatTs(highlight.timestampSec)}</Text>
          </View>
        )}
      </View>

      {!revealed ? (
        <Pressable style={styles.revealBtn} onPress={() => setRevealed(true)}>
          <Text style={styles.revealLabel}>Show source</Text>
        </Pressable>
      ) : (
        <View style={styles.grades}>
          <Pressable style={[styles.grade, styles.again]} onPress={() => handleGrade('again')}>
            <Text style={styles.gradeLabel}>Again</Text>
          </Pressable>
          <Pressable style={[styles.grade, styles.hard]} onPress={() => handleGrade('hard')}>
            <Text style={styles.gradeLabel}>Hard</Text>
          </Pressable>
          <Pressable style={[styles.grade, styles.good]} onPress={() => handleGrade('good')}>
            <Text style={styles.gradeLabel}>Good</Text>
          </Pressable>
          <Pressable style={[styles.grade, styles.easy]} onPress={() => handleGrade('easy')}>
            <Text style={styles.gradeLabel}>Easy</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg, padding: 16, justifyContent: 'space-between' },
  empty: { flex: 1, backgroundColor: theme.bg, padding: 24, justifyContent: 'center', alignItems: 'center' },
  emptyTitle: { color: theme.ink, fontSize: 20, fontWeight: '700', marginBottom: 8 },
  emptyText: { color: theme.inkDim, fontSize: 15, textAlign: 'center' },
  progress: { color: theme.inkDim, fontSize: 13, textAlign: 'center', marginTop: 8 },
  card: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: theme.bgElevated,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    marginVertical: 16,
  },
  quote: { color: theme.ink, fontSize: 22, fontWeight: '500', lineHeight: 30, textAlign: 'center' },
  meta: { marginTop: 24, alignItems: 'center' },
  metaText: { color: theme.accent, fontSize: 13, marginTop: 2 },
  revealBtn: {
    backgroundColor: theme.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  revealLabel: { color: '#000', fontWeight: '700', fontSize: 15 },
  grades: { flexDirection: 'row', gap: 8 },
  grade: { flex: 1, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  again: { backgroundColor: theme.danger },
  hard: { backgroundColor: '#a16207' },
  good: { backgroundColor: '#15803d' },
  easy: { backgroundColor: '#1d4ed8' },
  gradeLabel: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
