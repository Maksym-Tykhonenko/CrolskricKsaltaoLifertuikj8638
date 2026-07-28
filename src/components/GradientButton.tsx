import React from 'react';
import { Pressable, View, StyleSheet, GestureResponderEvent } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { cosmicColors } from '../lib/theme';

export default function GradientButton({ children, onPress, style }: { children: React.ReactNode; onPress?: (event?: GestureResponderEvent) => void; style?: any }) {
  const pressed = useSharedValue(0);

  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(pressed.value ? 0.98 : 1, { duration: 140 }) }],
    opacity: withTiming(pressed.value ? 0.95 : 1, { duration: 140 }),
  }));

  return (
    <Animated.View style={[animated, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          pressed.value = 1;
        }}
        onPressOut={() => {
          pressed.value = 0;
        }}
        style={styles.outer}
      >
        <LinearGradient
          colors={[cosmicColors.accent, '#E1A928']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
        <View style={styles.content}>{children}</View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: { width: '100%', height: 56, borderRadius: 28, overflow: 'hidden', justifyContent: 'center' },
  gradient: { ...StyleSheet.absoluteFillObject },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
