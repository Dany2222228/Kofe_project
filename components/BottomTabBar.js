import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { TABS } from '../navigation/tabs';

export default function BottomTabBar({ activeKey, onChange }) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const active = tab.key === activeKey;
        return (
          <Pressable key={tab.key} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => onChange(tab.key)} style={styles.item}>
            <Text style={[styles.icon, active && styles.active]}>{tab.icon}</Text>
            <Text numberOfLines={1} style={[styles.label, active && styles.active]}>{tab.title}</Text>
            {active ? <View style={styles.indicator} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 9, paddingBottom: 8, paddingHorizontal: 2 },
  item: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', paddingVertical: 3 },
  icon: { color: COLORS.inactive, fontSize: 22, lineHeight: 26, marginBottom: 2 },
  label: { color: COLORS.inactive, fontSize: 9, fontWeight: '500' },
  active: { color: COLORS.primary, fontWeight: '700' },
  indicator: { height: 3, width: 18, borderRadius: 2, backgroundColor: COLORS.primary, marginTop: 4 },
});
