import { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getCards, getStreak } from '../../lib/storage';
import { theme } from '../../lib/theme';

export default function Stats() {
  const [total, setTotal] = useState(0);
  const [dueToday, setDueToday] = useState(0);
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const cards = await getCards();
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        setTotal(cards.length);
        setDueToday(cards.filter((c) => c.due <= endOfDay.getTime()).length);
        const s = await getStreak();
        setStreak(s.streakDays);
      })();
    }, [])
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Total cards</Text>
        <Text style={styles.value}>{total}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Due today</Text>
        <Text style={styles.value}>{dueToday}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Streak days</Text>
        <Text style={styles.value}>{streak}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg, padding: 16, gap: 12 },
  card: {
    backgroundColor: theme.bgElevated,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
  },
  label: { color: theme.inkDim, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 },
  value: { color: theme.accent, fontSize: 40, fontWeight: '700', marginTop: 4 },
});
