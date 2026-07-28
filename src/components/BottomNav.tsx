import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { BookOpen, Calculator, Grid3x3, Shuffle, Sparkles } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

export default function BottomNav({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const tabs = [
    { key: 'LumenCatalog', icon: Sparkles, label: 'Guide' },
    { key: 'OrbitConverter', icon: Calculator, label: 'Calc' },
    { key: 'CosmicNotes', icon: BookOpen, label: 'Facts' },
    { key: 'MatchTrial', icon: Shuffle, label: 'Match' },
    { key: 'RecallChallenge', icon: Grid3x3, label: 'Recall' },
  ];

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}> 
      {tabs.map((t, i) => {
        const active = state.index === i;
        const Icon = t.icon;
        return (
          <BottomTab key={t.key} active={active} onPress={() => navigation.navigate(t.key)} icon={Icon} label={t.label} />
        );
      })}
    </View>
  );
}

function BottomTab({ active, onPress, icon: Icon, label }: { active: boolean; onPress: () => void; icon: any; label: string }) {
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(active ? 1 : 0.96, { duration: 180 }) }],
    opacity: withTiming(active ? 1 : 0.76, { duration: 180 }),
  }));

  return (
    <Animated.View style={[styles.btn, animated]}>
      <Pressable onPress={onPress} style={styles.btnInner}>
        <View style={[styles.iconWrap, active ? styles.iconWrapActive : null]}>
          <Icon color={active ? cosmicColors.accent : cosmicColors.body} size={19} />
        </View>
        <Text style={[styles.label, { color: active ? cosmicColors.accent : cosmicColors.body }]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', backgroundColor: cosmicColors.bottomBar, paddingVertical: 10, paddingHorizontal: 6, justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: cosmicColors.border },
  btn: { alignItems: 'center', flex: 1 },
  btnInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  iconWrap: { width: 44, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: 'rgba(255, 210, 74, 0.12)' },
  label: { fontSize: 11, fontFamily: cosmicFonts.bodySemiBold, marginTop: 3 },
});
