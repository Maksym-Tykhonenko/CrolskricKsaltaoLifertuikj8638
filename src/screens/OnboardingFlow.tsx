import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList, Image, Pressable } from 'react-native';
import Animated, { FadeIn, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { Sparkles } from 'lucide-react-native';
import { cosmicColors, cosmicFonts } from '../lib/theme';

const { width, height } = Dimensions.get('window');
const BASE_IMG = require('../../cexploigazhms/rafsaptobrnigsn/erplro1.png');
const slides = [
  { key: 'one', title: 'Explore the Guide', subtitle: 'Browse a deep catalog of stars with saved favorites, detailed facts, and quick-reference insights.', image: require('../../cexploigazhms/rafsaptobrnigsn/erplro1.png') },
  { key: 'two', title: 'Measure the Cosmos', subtitle: 'Convert between celestial distance units with a precise, responsive calculator and share-ready results.', image: require('../../cexploigazhms/rafsaptobrnigsn/erplro2.png') },
  { key: 'three', title: 'Learn and Recall', subtitle: 'Move between facts, research notes, matching rounds, and recall challenges with smooth progress.', image: require('../../cexploigazhms/rafsaptobrnigsn/erplro3.png') },
];

export default function OnboardingFlow({ onDone }: { onDone: () => void }) {
  const scroll = useRef<FlatList<any> | null>(null);
  const [index, setIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const goNext = () => {
    if (index < slides.length - 1) {
      scroll.current?.scrollToIndex({ index: index + 1, animated: true });
      setIndex(index + 1);
    } else {
      onDone();
    }
  };

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  return (
    <View style={s.container}>
      <Pressable style={s.skip} onPress={onDone}>
        <Text style={s.skipText}>Skip</Text>
      </Pressable>

      <Animated.FlatList
        ref={scroll as any}
        data={slides}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item, index: slideIndex }) => <Slide slide={item} slideIndex={slideIndex} scrollX={scrollX} onNext={goNext} />}
      />
    </View>
  );
}

function Slide({ slide, slideIndex, scrollX, onNext }: any) {
  const animated = useAnimatedStyle(() => {
    const input = [(slideIndex - 1) * width, slideIndex * width, (slideIndex + 1) * width];
    return {
      transform: [
        {
          scale: interpolate(scrollX.value, input, [0.92, 1, 0.92]),
        },
      ],
      opacity: interpolate(scrollX.value, input, [0.45, 1, 0.45]),
    };
  });

  return (
    <Animated.View style={s.slide} entering={FadeIn.duration(260)}>
      <View style={s.imageWrap}>
        <View style={s.imageBadge}>
          <Sparkles color={cosmicColors.accent} size={16} />
        </View>
        <Animated.Image source={slide.image} style={[s.image, animated]} resizeMode="stretch" />
      </View>
      <View style={s.content}>
        <View style={s.dots}>
          {slides.map((_: any, dotIndex: number) => (
            <View key={dotIndex} style={[s.dot, dotIndex === slideIndex ? s.dotActive : null]} />
          ))}
        </View>
        <Text style={s.title}>{slide.title}</Text>
        <Text style={s.subtitle}>{slide.subtitle}</Text>
        <View style={{ height: 20 }} />
        <Pressable onPress={onNext} style={s.cta}>
          <Text style={s.ctaText}>{slideIndex === slides.length - 1 ? 'Enter App' : 'Next'}</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: cosmicColors.appBackground },
  skip: { position: 'absolute', top: 44, right: 18, zIndex: 10, padding: 8 },
  skipText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodySemiBold },
  slide: { width, height, backgroundColor: cosmicColors.appBackground },
  imageWrap: { height: height * 0.5, paddingTop: 56, paddingHorizontal: 18, justifyContent: 'center' },
  image: { width: Dimensions.get('window').width, height: Dimensions.get('window').height * 0.5, alignSelf: 'center', backgroundColor: cosmicColors.cardSoft },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 12, justifyContent: 'flex-start' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
  dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: '#224874', marginHorizontal: 6 },
  dotActive: { backgroundColor: cosmicColors.accent, width: 18, borderRadius: 10 },
  imageBadge: { position: 'absolute', top: 68, right: 30, zIndex: 2, width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(4, 13, 30, 0.72)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: cosmicColors.border },
  title: { fontFamily: cosmicFonts.titleBlack, color: cosmicColors.text, fontSize: 22, textAlign: 'center', marginTop: 6 },
  subtitle: { fontFamily: cosmicFonts.bodyRegular, color: cosmicColors.body, fontSize: 14, textAlign: 'center', marginTop: 12, lineHeight: 21 },
  cta: { marginTop: 18, alignSelf: 'center', width: '86%', backgroundColor: cosmicColors.accent, paddingVertical: 14, borderRadius: 28, alignItems: 'center' },
  ctaText: { fontFamily: cosmicFonts.titleSemiBold, color: '#08101b' },
});
