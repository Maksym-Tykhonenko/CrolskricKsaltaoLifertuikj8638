import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

export default function CosmicCard({ item, saved, onToggleSave, onOpen }: { item: any; saved: boolean; onToggleSave: () => void; onOpen: () => void }) {
  const pressed = useSharedValue(0);
  const starColor = getStarColor(item.type, item.group);
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(pressed.value ? 0.985 : 1, { duration: 140 }) }],
  }));

  return (
    <Animated.View entering={FadeInUp.duration(260)} style={[styles.cardWrap, animated]}>
    <Pressable style={styles.wrap} onPress={onOpen} onPressIn={() => { pressed.value = 1; }} onPressOut={() => { pressed.value = 0; }}>
      <View style={styles.left}>
        <View style={[styles.glow, { backgroundColor: starColor, shadowColor: starColor }]} />
      </View>
      <View style={styles.mid}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>{item.group} • {item.type}</Text>
      </View>
      <View style={styles.right}>
        <Pressable onPress={(e)=>{ e.stopPropagation?.(); onToggleSave(); }} style={styles.iconBtn}>
          <Bookmark color={saved ? cosmicColors.accent : cosmicColors.body} size={18} fill={saved ? cosmicColors.accent : 'transparent'} />
        </Pressable>
        <ChevronRight color={cosmicColors.body} size={18} />
      </View>
    </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: { marginBottom: 12 },
  wrap: { backgroundColor: cosmicColors.card, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: cosmicColors.border, shadowColor: cosmicColors.accentSoft, shadowOpacity: 0.14, shadowRadius: 18, elevation: 2 },
  left: { width: 54, height: 54, borderRadius: 27, backgroundColor: cosmicColors.cardSoft, alignItems: 'center', justifyContent: 'center', marginRight: 12, borderWidth: 1, borderColor: cosmicColors.border },
  glow: { width: 34, height: 34, borderRadius: 17, shadowOpacity: 0.6, shadowRadius: 10 },
  mid: { flex: 1 },
  name: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold, fontSize: 16 },
  sub: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 4, lineHeight: 18 },
  right: { alignItems: 'flex-end' },
  iconBtn: { padding: 6, marginBottom: 6 },
});

function getStarColor(type?: string, group?: string) {
  const key = `${type ?? ''} ${group ?? ''}`.toLowerCase();
  if (key.includes('blue')) return '#7CCBFF';
  if (key.includes('white')) return '#F4FAFF';
  if (key.includes('yellow') || key.includes('main sequence')) return '#FFD24A';
  if (key.includes('orange')) return '#FFB36B';
  if (key.includes('red')) return '#FF7A7A';
  if (key.includes('cyan') || key.includes('aqua')) return '#8CC8FF';
  return '#B8CCE0';
}
