import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { getOnboarded, setOnboarded } from '../lib/storage';
import { theme } from '../lib/theme';

export default function Onboarding() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const done = await getOnboarded();
      if (done) router.replace('/(tabs)');
      else setLoading(false);
    })();
  }, []);

  const handleAccept = async () => {
    await setOnboarded();
    router.replace('/(tabs)');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={theme.accent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.brand}>PodCache</Text>
        <Text style={styles.tagline}>Turn podcasts into flashcards.</Text>
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Early access</Text>
          <Text style={styles.noticeBody}>
            v1 uses sample content. Real audio transcription lands in v2.
            Your review progress is stored on this device only.
          </Text>
        </View>
      </View>
      <Pressable style={styles.button} onPress={handleAccept}>
        <Text style={styles.buttonLabel}>Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: theme.bg, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1, backgroundColor: theme.bg, padding: 24, justifyContent: 'space-between' },
  content: { flex: 1, justifyContent: 'center' },
  brand: { color: theme.accent, fontSize: 40, fontWeight: '700', letterSpacing: -1 },
  tagline: { color: theme.ink, fontSize: 20, marginTop: 8 },
  notice: {
    marginTop: 40,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    backgroundColor: theme.bgElevated,
  },
  noticeTitle: { color: theme.ink, fontSize: 14, fontWeight: '600', marginBottom: 6 },
  noticeBody: { color: theme.inkDim, fontSize: 14, lineHeight: 20 },
  button: {
    backgroundColor: theme.accent,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonLabel: { color: '#000', fontSize: 16, fontWeight: '700' },
});
