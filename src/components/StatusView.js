import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT } from '../constants/theme';

export default function StatusView({ type = 'loading', message, onRetry }) {
  if (type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.text}>{message || 'Sedang memuat data...'}</Text>
      </View>
    );
  }
  if (type === 'error') {
    return (
      <View style={styles.container}>
        <Ionicons name="cloud-offline-outline" size={48} color={COLORS.error} />
        <Text style={styles.text}>{message || 'Gagal memuat data'}</Text>
        {onRetry && <Text style={styles.retry} onPress={onRetry}>Coba lagi</Text>}
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={48} color={COLORS.textLight} />
      <Text style={styles.text}>{message || 'Data tidak ditemukan'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  text: { marginTop: SPACING.md, fontSize: FONT.size.md, color: COLORS.textLight, textAlign: 'center' },
  retry: { marginTop: SPACING.md, color: COLORS.primary, fontWeight: FONT.weight.semibold },
});