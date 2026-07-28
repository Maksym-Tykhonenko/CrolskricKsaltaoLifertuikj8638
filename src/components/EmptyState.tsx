import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Sparkles } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

export default function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Animated.View style={s.wrap} entering={FadeInDown.duration(260)}>
      <Animated.View style={s.iconWrap} entering={FadeIn.duration(320)}>
        <View style={s.iconGlow} />
        <View style={s.icon}>
          <Sparkles color={cosmicColors.accentSoft} size={26} />
        </View>
      </Animated.View>
      <Text style={s.title}>{title}</Text>
      {subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}
    </Animated.View>
  );
}

const s = StyleSheet.create({
  wrap: { width: '100%', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', paddingVertical: 28, paddingHorizontal: 20 },
  iconWrap: { width: 84, height: 84, marginBottom: 12, alignItems: 'center', justifyContent: 'center' },
  iconGlow: { position: 'absolute', width: 84, height: 84, borderRadius: 42, backgroundColor: 'rgba(140, 200, 255, 0.1)' },
  icon: { width: 72, height: 72, borderRadius: 36, backgroundColor: cosmicColors.card, borderWidth: 1, borderColor: cosmicColors.border, alignItems: 'center', justifyContent: 'center', shadowColor: cosmicColors.accentSoft, shadowOpacity: 0.24, shadowRadius: 16 },
  title: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 16, textAlign: 'center' },
  sub: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 8, textAlign: 'center', lineHeight: 20 },
});
