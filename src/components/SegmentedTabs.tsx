import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { cosmicColors, cosmicFonts } from '../lib/theme';

export default function SegmentedTabs({ options, selected, onChange }: { options: { key: string }[]; selected: string; onChange: (k: string) => void }) {
  return (
    <View style={s.row}>
      {options.map((o) => (
        <TabChip key={o.key} label={o.key} active={selected === o.key} onPress={() => onChange(o.key)} />
      ))}
    </View>
  );
}

function TabChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(active ? 1 : 0.98, { duration: 160 }) }],
    opacity: withTiming(active ? 1 : 0.88, { duration: 160 }),
  }));

  return (
    <Animated.View style={[s.btn, animated, active ? s.active : null]} entering={FadeIn.duration(180)} exiting={FadeOut.duration(120)}>
      <Pressable onPress={onPress} style={s.btnInner}>
        <Text style={[s.txt, active ? s.txtActive : null]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', backgroundColor: cosmicColors.cardSoft, padding: 4, borderRadius: 14, borderWidth: 1, borderColor: cosmicColors.border },
  btn: { flex: 1, borderRadius: 10 },
  btnInner: { paddingVertical: 10, alignItems: 'center', justifyContent: 'center' },
  active: { backgroundColor: cosmicColors.accent },
  txt: { color: cosmicColors.body, fontFamily: cosmicFonts.bodySemiBold, fontSize: 13 },
  txtActive: { color: '#06101D', fontFamily: cosmicFonts.titleSemiBold, fontSize: 12 },
});
