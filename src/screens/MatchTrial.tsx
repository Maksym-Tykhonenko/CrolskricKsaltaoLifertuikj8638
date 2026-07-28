import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInUp, FadeOut } from 'react-native-reanimated';
import storage from '../lib/storage';
import CosmicHeader from '../components/CosmicHeader';
import GradientButton from '../components/GradientButton';
import { Pause, Play, Shuffle, Trophy } from 'lucide-react-native';
import { cosmicChallengeRounds } from '../lib/cosmicData';
import { cosmicColors, cosmicFonts, cosmicSpacing } from '../lib/theme';

export default function MatchTrial(){
  const insets = useSafeAreaInsets();
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | null>>({});
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [lastRoundCorrect, setLastRoundCorrect] = useState<number | null>(null);
  const data = cosmicChallengeRounds[round];

  useEffect(() => {
    (async () => {
      const stored = (await storage.get('cosmic_best_match')) || 0;
      setBest(Number(stored) || 0);
    })();
  }, []);

  const totalRounds = cosmicChallengeRounds.length;

  const selectedCount = useMemo(() => Object.values(answers).filter(Boolean).length, [answers]);

  const toggleAnswer = (idx: number, val: string) => {
    if (paused || finished) return;
    setAnswers({ ...answers, [idx]: val });
  };

  const confirm = async () => {
    if (paused || finished) return;

    let roundScore = 0;
    data.statements.forEach((statement, index) => {
      const optionText = answers[index];
      const selectedOption = data.options.find((option) => option.text === optionText);
      if (selectedOption?.statementId === index + 1 && selectedOption.isCorrect) {
        roundScore += 1;
      }
    });

    const nextScore = score + roundScore;
    setScore(nextScore);
    setLastRoundCorrect(roundScore);

    if (nextScore > best) {
      setBest(nextScore);
      await storage.set('cosmic_best_match', nextScore);
    }

    if (round + 1 >= totalRounds) {
      setFinished(true);
      return;
    }

    setRound((value) => value + 1);
    setAnswers({});
  };

  const restart = async () => {
    setRound(0);
    setScore(0);
    setAnswers({});
    setPaused(false);
    setFinished(false);
    setLastRoundCorrect(null);
    const stored = (await storage.get('cosmic_best_match')) || 0;
    setBest(Number(stored) || 0);
  };

  return (
    <View style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }}>
        <View style={[styles.headerWrap, { paddingTop: insets.top }] }>
          <CosmicHeader title="Matching Challenge" />
          <View style={styles.headerRow}>
            <Text style={styles.subtitle}>Round {round + 1} of {totalRounds}</Text>
            <Pressable onPress={() => setPaused(true)} style={styles.pauseBtn}>
              <Pause color={cosmicColors.body} size={14} />
              <Text style={styles.pauseText}>Pause</Text>
            </Pressable>
          </View>
          <Text style={styles.scoreText}>Score {score} • Best {best}</Text>
        </View>

        <View style={styles.body}>
          <Animated.View entering={FadeInDown.duration(220)} style={styles.roundCard}>
            <Shuffle color={cosmicColors.accentSoft} size={18} />
            <Text style={styles.roundTitle}>{data.title}</Text>
            <Text style={styles.roundSub}>Match each statement to the best description.</Text>
          </Animated.View>

          {data.statements.map((statement, statementIndex) => {
            const selected = answers[statementIndex];
            const isAnswered = selected != null;
            return (
              <Animated.View key={`${data.id}-${statementIndex}`} entering={FadeInUp.duration(220 + statementIndex * 40)} style={styles.statementCard}>
                <Text style={styles.statementLabel}>Statement {statementIndex + 1}</Text>
                <Text style={styles.statement}>{statement}</Text>
                <View style={styles.optionWrap}>
                  {data.options.map((option) => {
                    const active = selected === option.text;
                    const locked = isAnswered && active;
                    return (
                      <Pressable
                        key={option.text}
                        onPress={() => toggleAnswer(statementIndex, option.text)}
                        style={[
                          styles.option,
                          active ? styles.optionActive : null,
                          locked && option.isCorrect ? styles.optionCorrect : null,
                          locked && !option.isCorrect ? styles.optionWrong : null,
                        ]}
                      >
                        <Text style={[styles.optionText, active ? styles.optionTextActive : null]}>{option.text}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </Animated.View>
            );
          })}

          <GradientButton onPress={confirm} style={styles.confirmWrap}>
            <Trophy color="#071120" size={16} />
            <Text style={styles.confirmText}>Confirm Round</Text>
          </GradientButton>

          <Text style={styles.progressText}>{selectedCount} of {data.statements.length} answers selected</Text>
          {lastRoundCorrect != null ? <Text style={styles.feedbackText}>Last round score: {lastRoundCorrect}</Text> : null}
        </View>
      </ScrollView>

      <Modal visible={paused} transparent animationType="none" onRequestClose={() => setPaused(false)}>
        <View style={styles.overlay}>
          <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(120)} style={styles.overlayCard}>
            <Text style={styles.overlayTitle}>Paused</Text>
            <Text style={styles.overlayText}>Take a break, then continue the challenge from the same round.</Text>
            <View style={styles.overlayActions}>
              <Pressable onPress={() => setPaused(false)} style={[styles.overlayBtn, styles.overlayBtnPrimary]}>
                <Play color="#071120" size={16} />
                <Text style={styles.overlayBtnTextDark}>Resume</Text>
              </Pressable>
              <Pressable onPress={restart} style={[styles.overlayBtn, styles.overlayBtnSecondary]}>
                <Text style={styles.overlayBtnText}>Restart</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Modal>

      <Modal visible={finished} transparent animationType="none" onRequestClose={restart}>
        <View style={styles.overlay}>
          <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(120)} style={styles.overlayCard}>
            <Text style={styles.overlayTitle}>Challenge complete</Text>
            <Text style={styles.overlayText}>You finished all matching rounds with a score of {score}.</Text>
            <View style={styles.overlayActions}>
              <Pressable onPress={restart} style={[styles.overlayBtn, styles.overlayBtnPrimary]}>
                <Trophy color="#071120" size={16} />
                <Text style={styles.overlayBtnTextDark}>Play again</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cosmicColors.appBackground },
  headerWrap: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 2, paddingBottom: 8 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  pauseBtn: { backgroundColor: cosmicColors.cardSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: cosmicColors.border },
  pauseText: { color: cosmicColors.body, fontFamily: cosmicFonts.title, fontSize: 12 },
  subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular },
  scoreText: { color: cosmicColors.accent, fontFamily: cosmicFonts.titleSemiBold, marginTop: 8 },
  body: { paddingHorizontal: cosmicSpacing.screen },
  roundCard: { backgroundColor: cosmicColors.card, borderRadius: 24, padding: 16, borderWidth: 1, borderColor: cosmicColors.border, marginTop: 6 },
  roundTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.titleBold, fontSize: 16 },
  roundSub: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 6, lineHeight: 20 },
  statementCard: { backgroundColor: cosmicColors.card, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: cosmicColors.border, marginTop: 12 },
  statementLabel: { color: cosmicColors.accentSoft, fontFamily: cosmicFonts.bodyRegular, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: 11 },
  statement: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold, marginTop: 6, lineHeight: 20 },
  optionWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  option: { backgroundColor: cosmicColors.cardSoft, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: cosmicColors.border },
  optionActive: { borderColor: cosmicColors.accent, backgroundColor: 'rgba(255, 210, 74, 0.08)' },
  optionCorrect: { backgroundColor: 'rgba(127, 255, 160, 0.14)', borderColor: 'rgba(127, 255, 160, 0.4)' },
  optionWrong: { backgroundColor: 'rgba(255, 110, 110, 0.14)', borderColor: 'rgba(255, 110, 110, 0.4)' },
  optionText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, fontSize: 12 },
  optionTextActive: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold },
  confirmWrap: { marginTop: 16 },
  confirmText: { fontFamily: cosmicFonts.titleSemiBold, color: '#071120' },
  progressText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 12 },
  feedbackText: { color: cosmicColors.accentSoft, fontFamily: cosmicFonts.bodyRegular, marginTop: 6 },
  overlay: { flex: 1, backgroundColor: cosmicColors.overlay, justifyContent: 'center', padding: cosmicSpacing.screen },
  overlayCard: { backgroundColor: cosmicColors.card, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: cosmicColors.border },
  overlayTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 18 },
  overlayText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 8, lineHeight: 20 },
  overlayActions: { flexDirection: 'row', marginTop: 16 },
  overlayBtn: { flex: 1, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  overlayBtnPrimary: { backgroundColor: cosmicColors.accent },
  overlayBtnSecondary: { backgroundColor: cosmicColors.cardSoft, borderWidth: 1, borderColor: cosmicColors.border, marginLeft: 10 },
  overlayBtnText: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold },
  overlayBtnTextDark: { color: '#071120', fontFamily: cosmicFonts.titleSemiBold },
});
