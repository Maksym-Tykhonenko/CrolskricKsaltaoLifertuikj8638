import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ChevronLeft, Share2 } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

export default function CosmicHeader({ title, onBack, rightAction }: { title: string; onBack?: () => void; rightAction?: () => void }) {
  return (
    <Animated.View style={s.wrap} entering={FadeInDown.duration(220)}>
      {onBack ? (
        <Pressable onPress={onBack} style={s.left}><ChevronLeft color={cosmicColors.body} size={22} /></Pressable>
      ) : <View style={{width:36}} />}
      <Text style={s.title}>{title}</Text>
      {rightAction ? (
        <Pressable onPress={rightAction} style={s.right}><Share2 color={cosmicColors.body} size={18} /></Pressable>
      ) : <View style={{width:36}} />}
    </Animated.View>
  );
}

const s = StyleSheet.create({
  wrap: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, backgroundColor: 'transparent' },
  left: { width: 40, height: 40, alignItems: 'flex-start', justifyContent: 'center' },
  right: { width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  title: { color: cosmicColors.text, fontFamily: cosmicFonts.titleBold, fontSize: 16, letterSpacing: 0.4 },
});
