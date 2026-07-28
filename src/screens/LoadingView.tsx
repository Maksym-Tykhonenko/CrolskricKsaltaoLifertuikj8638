import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Orbit } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

const KARS = require('../../cexploigazhms/karsfra.png');

export default function LoadingView({ onFinish }: { onFinish?: () => void }) {
  const rotate = useSharedValue(0);
  const pulse = useSharedValue(0);
  const progress = useSharedValue(0);

  useEffect(() => {
    try {
      rotate.value = withRepeat(withTiming(1, { duration: 3600, easing: Easing.linear }), -1, false);
      pulse.value = withRepeat(withTiming(1, { duration: 980, easing: Easing.inOut(Easing.ease) }), -1, true);
      progress.value = withTiming(1, { duration: 2200, easing: Easing.out(Easing.cubic) });
      const progressTimer = setTimeout(() => onFinish?.(), 2400);
      const timeout = setTimeout(() => onFinish?.(), 6000);
      return () => {
        clearTimeout(progressTimer);
        clearTimeout(timeout);
      };
    } catch {
      const timeout = setTimeout(() => onFinish?.(), 900);
      return () => clearTimeout(timeout);
    }
  }, [onFinish, progress, pulse, rotate]);

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value * 360}deg` }, { scale: 1 + pulse.value * 0.05 }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${Math.max(8, progress.value * 100)}%`,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.orbit, orbitStyle]}> 
        <View style={styles.orbitIconWrap}>
          <Orbit color={cosmicColors.accentSoft} size={28} />
        </View>
        <Image source={KARS} style={styles.kars} resizeMode="contain" />
      </Animated.View>
      <Text style={styles.title}>Cosmic Star Light</Text>
      <Text style={styles.subtitle}>Loading the guide, notes, and challenges</Text>
      <View style={styles.progressWrap}>
        <Animated.View style={[styles.progressBar, progressStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cosmicColors.appBackground,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  orbit: {
    width: 180,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderRadius: 90,
    backgroundColor: 'rgba(140, 200, 255, 0.05)',
    borderWidth: 1,
    borderColor: cosmicColors.border,
  },
  kars: {
    width: 140,
    height: 140,
    tintColor: '#ffd24a',
    shadowColor: '#ffd24a',
  },
  title: {
    color: cosmicColors.text,
    fontSize: 21,
    fontFamily: cosmicFonts.titleBlack,
    marginBottom: 8,
    letterSpacing: 0.4,
  },
  subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginBottom: 18 },
  orbitIconWrap: { position: 'absolute', top: 20, right: 22, opacity: 0.85 },
  progressWrap: {
    width: '100%',
    height: 8,
    backgroundColor: cosmicColors.cardSoft,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: cosmicColors.border,
  },
  progressBar: {
    height: '100%',
    backgroundColor: cosmicColors.accent,
  },
});
