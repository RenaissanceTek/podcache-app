import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { exportJson, resetAll } from '../../lib/storage';
import { theme } from '../../lib/theme';

export default function Settings() {
  const [exportedPreview, setExportedPreview] = useState<string | null>(null);

  const handleExport = async () => {
    const json = await exportJson();
    setExportedPreview(json);
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(json);
      } catch {}
    }
  };

  const confirmReset = () => {
    if (Platform.OS === 'web') {
      const ok = typeof window !== 'undefined' && window.confirm
        ? window.confirm('Reset all data? This clears onboarding, cards, and streak.')
        : true;
      if (ok) doReset();
      return;
    }
    Alert.alert('Reset all data?', 'This clears onboarding, cards, and streak.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: doReset },
    ]);
  };

  const doReset = async () => {
    await resetAll();
    router.replace('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Pressable style={styles.row} onPress={handleExport}>
        <Text style={styles.rowLabel}>Export data (JSON)</Text>
        <Text style={styles.rowHint}>Copies to clipboard on web.</Text>
      </Pressable>

      <Pressable style={[styles.row, styles.danger]} onPress={confirmReset}>
        <Text style={[styles.rowLabel, { color: '#fca5a5' }]}>Reset all data</Text>
        <Text style={styles.rowHint}>Clears cards, streak, and onboarding.</Text>
      </Pressable>

      <View style={styles.row}>
        <Text style={styles.rowLabel}>Version</Text>
        <Text style={styles.rowHint}>PodCache v1.0.0 — sample content</Text>
      </View>

      {exportedPreview && (
        <View style={[styles.row, { backgroundColor: '#0f0f0f' }]}>
          <Text style={styles.rowLabel}>Export preview</Text>
          <Text style={styles.mono}>{exportedPreview.slice(0, 400)}{exportedPreview.length > 400 ? '\n...' : ''}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  row: {
    backgroundColor: theme.bgElevated,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  rowLabel: { color: theme.ink, fontSize: 15, fontWeight: '600' },
  rowHint: { color: theme.inkDim, fontSize: 13, marginTop: 4 },
  danger: { borderColor: '#7f1d1d' },
  mono: { color: theme.inkDim, fontSize: 11, marginTop: 8, fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) },
});
