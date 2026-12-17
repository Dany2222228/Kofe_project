import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function ScreenPlaceholder({ title, description }) {
  return (
    <View style={styles.container}>
      <View style={styles.mark}><Text style={styles.markText}>K</Text></View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description || 'Экран подготовлен. Здесь будет размещён интерфейс из макета Figma.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl, backgroundColor: COLORS.background },
  mark: { width: 68, height: 68, borderRadius: RADIUS.lg, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.lg },
  markText: { color: '#FFFFFF', fontSize: 32, fontWeight: '700' },
  title: { color: COLORS.text, fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: SPACING.sm },
  description: { color: COLORS.muted, fontSize: 14, lineHeight: 21, textAlign: 'center', maxWidth: 280 },
});
