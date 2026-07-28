import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Pause, Play, Trophy, X } from 'lucide-react-native';
import storage from '../lib/storage';
import { cosmicColors, cosmicFonts, cosmicSpacing } from '../lib/theme';

const GRID_SIZE = 6;
const MAX_ROUNDS = 8;
const STORAGE_KEY = 'cosmic_best_recall';

type CellState = 'idle' | 'correct' | 'wrong';
type RoundPhase = 'intro' | 'reveal' | 'input' | 'success';

export default function RecallChallenge() {
	const insets = useSafeAreaInsets();
	const { width } = useWindowDimensions();
	const [round, setRound] = useState(1);
	const [best, setBest] = useState(0);
	const [pattern, setPattern] = useState<number[]>([]);
	const [foundCells, setFoundCells] = useState<number[]>([]);
	const [revealing, setRevealing] = useState(false);
	const [failed, setFailed] = useState(false);
	const [completed, setCompleted] = useState(false);
	const [paused, setPaused] = useState(false);
	const [roundClear, setRoundClear] = useState(false);
	const [showFinalScore, setShowFinalScore] = useState(false);
	const [inputIndex, setInputIndex] = useState(0);
	const [phase, setPhase] = useState<RoundPhase>('intro');
	const [cellState, setCellState] = useState<Record<number, CellState>>({});
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const roundRef = useRef(round);

	const boardWidth = Math.min(width - 32, 388);
	const cellGap = 8;
	const cellSize = useMemo(
		() => Math.floor((boardWidth - cellGap * (GRID_SIZE - 1)) / GRID_SIZE),
		[boardWidth, cellGap],
	);

	useEffect(() => {
		(async () => {
			const saved = await storage.get(STORAGE_KEY);
			setBest(Number(saved) || 0);
		})();
	}, []);

	useEffect(() => {
		roundRef.current = round;
	}, [round]);

	const saveBest = async (value: number) => {
		if (value > best) {
			setBest(value);
			await storage.set(STORAGE_KEY, value);
		}
	};

	const beginRound = (roundNumber: number) => {
		if (timerRef.current) clearTimeout(timerRef.current);

		const nextPattern = createPattern(roundNumber);
		setPattern(nextPattern);
		setInputIndex(0);
		setFoundCells([]);
		setCellState({});
		setFailed(false);
		setCompleted(false);
		setShowFinalScore(false);
		setRoundClear(false);
		setPhase('intro');
		setRevealing(true);

		const introDelay = 220;
		const revealDuration = Math.min(2400 + roundNumber * 120, 3400);
		timerRef.current = setTimeout(() => {
			setPhase('reveal');
			timerRef.current = setTimeout(() => {
				setPhase('input');
				setRevealing(false);
			}, revealDuration);
		}, introDelay);
	};

 	useFocusEffect(
		useCallback(() => {
			if (timerRef.current) clearTimeout(timerRef.current);
			setPaused(false);
			setRoundClear(false);
			setFailed(false);
			setCompleted(false);
			setShowFinalScore(false);
			setFoundCells([]);
			setCellState({});
			setInputIndex(0);
			setPhase('intro');
			setRevealing(true);

			timerRef.current = setTimeout(() => {
				beginRound(roundRef.current);
			}, 120);

			return () => {
				if (timerRef.current) clearTimeout(timerRef.current);
			};
		}, []),
	);

	const handleCellPress = async (index: number) => {
		if (revealing || paused || failed || completed || roundClear) return;

		if (!pattern.includes(index) || foundCells.includes(index)) {
			setCellState((current) => ({ ...current, [index]: 'wrong' }));
			setFailed(true);
			await saveBest(Math.max(0, round - 1));
			return;
		}

		const nextFound = [...foundCells, index];
		const nextIndex = inputIndex + 1;
		setCellState((current) => ({ ...current, [index]: 'correct' }));
		setFoundCells(nextFound);
		setInputIndex(nextIndex);

		if (nextFound.length === pattern.length) {
			setRoundClear(true);
			setPhase('success');
			setRevealing(false);
			await saveBest(round);
			if (round >= MAX_ROUNDS) {
				setCompleted(true);
			}
		}
	};

	const restart = async () => {
		setPaused(false);
		setFailed(false);
		setCompleted(false);
		setRoundClear(false);
		setShowFinalScore(false);
		setRound(1);
		beginRound(1);
		const saved = await storage.get(STORAGE_KEY);
		setBest(Number(saved) || 0);
	};

	const advanceRound = () => {
		if (!roundClear || completed) return;
		const nextRound = Math.min(round + 1, MAX_ROUNDS);
		setShowFinalScore(false);
		setRound(nextRound);
		beginRound(nextRound);
	};

	const openFinalScore = () => setShowFinalScore(true);
	const closeFinalScore = () => setShowFinalScore(false);

	const footerAction = failed || completed ? openFinalScore : roundClear ? advanceRound : undefined;
	const footerLabel = failed || completed ? 'See Final Score' : roundClear ? 'Next Round' : `Pattern length • ${pattern.length}`;

	return (
		<View style={styles.container}>
			<View style={[styles.header, { paddingTop: insets.top }] }>
				<View style={styles.headerRow}>
					<View style={styles.titleBlock}>
						<Text style={styles.title}>Recall Challenge</Text>
						<Text style={styles.subtitle}>Round {round} • Score {Math.max(0, round - 1)} • Best {best}</Text>
					</View>
					<Pressable onPress={() => setPaused(true)} style={styles.pauseButton}>
						<Pause color={cosmicColors.body} size={14} />
						<Text style={styles.pauseText}>Pause</Text>
					</Pressable>
				</View>
			</View>

			<View style={styles.boardWrap}>
				<Animated.View entering={FadeInDown.duration(200)} style={[styles.boardCard, { width: boardWidth + 28 }]}>
					<Text style={styles.hint}>{phase === 'input' ? 'Tap the pattern in order' : phase === 'success' ? 'Pattern cleared' : 'Watch the pattern'}</Text>
					<View style={[styles.grid, { width: boardWidth }]}>
						{Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => (
							<RecallCell
								key={index}
								size={cellSize}
								gap={cellGap}
								isLastColumn={(index + 1) % GRID_SIZE === 0}
								active={(phase === 'reveal' || phase === 'success') && pattern.includes(index)}
								state={cellState[index] ?? 'idle'}
								onPress={() => handleCellPress(index)}
							/>
						))}
					</View>
				</Animated.View>
			</View>

			<View style={[styles.footer, { paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }]}> 
				<Text style={styles.status}>{failed ? 'Sequence missed' : roundClear ? 'Pattern cleared' : phase === 'input' ? 'Pattern ready' : 'Memorize the flashes'}</Text>
				<Pressable
					onPress={footerAction}
					disabled={!footerAction}
					style={[styles.cta, failed || completed ? styles.ctaPrimary : styles.ctaSecondary]}
				>
					<Text style={[styles.ctaText, failed || completed ? styles.ctaTextDark : null]}>{footerLabel}</Text>
					{roundClear && !completed ? <Play color={cosmicColors.text} size={15} /> : null}
					{(failed || completed) ? <Trophy color="#071120" size={16} /> : null}
				</Pressable>
			</View>

			<Modal visible={paused} transparent animationType="none" onRequestClose={() => setPaused(false)}>
				<View style={styles.overlay}>
					<Animated.View entering={FadeIn.duration(180)} style={styles.modalCard}>
						<Text style={styles.modalTitle}>Paused</Text>
						<Text style={styles.modalText}>Resume when you’re ready to continue the pattern.</Text>
						<View style={styles.modalActions}>
							<Pressable onPress={() => setPaused(false)} style={[styles.modalButton, styles.modalButtonPrimary]}>
								<Play color="#071120" size={16} />
								<Text style={styles.modalButtonTextDark}>Resume</Text>
							</Pressable>
							<Pressable onPress={restart} style={[styles.modalButton, styles.modalButtonSecondary]}>
								<Text style={styles.modalButtonText}>Restart</Text>
							</Pressable>
						</View>
					</Animated.View>
				</View>
			</Modal>

			<Modal visible={showFinalScore} transparent animationType="none" onRequestClose={closeFinalScore}>
				<View style={styles.overlay}>
					<Animated.View entering={FadeIn.duration(180)} style={styles.modalCard}>
						<View style={styles.modalTopRow}>
							<Text style={styles.modalTitle}>{completed ? 'Pattern complete' : 'Round ended'}</Text>
							<Pressable onPress={closeFinalScore} hitSlop={10}>
								<X color={cosmicColors.body} size={18} />
							</Pressable>
						</View>
						<Text style={styles.modalText}>
							{completed
								? `You completed all rounds with a best level of ${best}.`
								: `You reached round ${round}. Best score saved: ${best}.`}
						</Text>
						<View style={styles.modalActions}>
							<Pressable onPress={restart} style={[styles.modalButton, styles.modalButtonPrimary]}>
								<Trophy color="#071120" size={16} />
								<Text style={styles.modalButtonTextDark}>Play again</Text>
							</Pressable>
						</View>
					</Animated.View>
				</View>
			</Modal>
		</View>
	);
}

function RecallCell({
	size,
	gap,
	isLastColumn,
	active,
	state,
	onPress,
}: {
	size: number;
	gap: number;
	isLastColumn: boolean;
	active: boolean;
	state: CellState;
	onPress: () => void;
}) {
	const pulse = useSharedValue(0);

	useEffect(() => {
		pulse.value = withTiming(active || state !== 'idle' ? 1 : 0, { duration: 180 });
	}, [active, pulse, state]);

	const animated = useAnimatedStyle(() => ({
		transform: [{ scale: 1 + pulse.value * 0.04 }],
	}));

	return (
		<Animated.View style={[styles.cellShell, { width: size, marginRight: isLastColumn ? 0 : gap, marginBottom: gap }, animated]}>
			<Pressable
				onPress={onPress}
				style={[
					styles.cell,
					{ width: size, height: size },
					active ? styles.cellReveal : styles.cellIdle,
					state === 'correct' ? styles.cellCorrect : null,
					state === 'wrong' ? styles.cellWrong : null,
				]}
			/>
		</Animated.View>
	);
}

function createPattern(round: number) {
	const count = Math.min(3 + round, GRID_SIZE * GRID_SIZE - 2);
	const pattern: number[] = [];
	while (pattern.length < count) {
		const position = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
		if (!pattern.includes(position)) pattern.push(position);
	}
	return pattern;
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: cosmicColors.appBackground },
	header: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 2, paddingBottom: 8 },
	headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	titleBlock: { flex: 1, paddingRight: 10 },
	title: { color: cosmicColors.text, fontFamily: cosmicFonts.titleBlack, fontSize: 20, letterSpacing: 0.3 },
	subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 4 },
	pauseButton: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: cosmicColors.cardSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: cosmicColors.border },
	pauseText: { color: cosmicColors.body, fontFamily: cosmicFonts.titleSemiBold, fontSize: 12 },
	boardWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: cosmicSpacing.screen, paddingTop: 8, marginTop: -10 },
	boardCard: { alignItems: 'center' },
	hint: { alignSelf: 'flex-start', marginBottom: 12, color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular },
	grid: { flexDirection: 'row', flexWrap: 'wrap' },
	cellShell: { alignItems: 'center', justifyContent: 'center' },
	cell: { borderRadius: 12, borderWidth: 1, borderColor: cosmicColors.border, backgroundColor: cosmicColors.cardSoft },
	cellIdle: { backgroundColor: '#162B55' },
	cellReveal: { backgroundColor: cosmicColors.accent, borderColor: cosmicColors.accent },
	cellCorrect: { backgroundColor: 'rgba(83, 214, 137, 0.22)', borderColor: 'rgba(104, 232, 159, 0.85)' },
	cellWrong: { backgroundColor: 'rgba(255, 110, 110, 0.22)', borderColor: 'rgba(255, 110, 110, 0.9)' },
	footer: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 8, borderTopWidth: 1, borderTopColor: cosmicColors.border, backgroundColor: 'rgba(4,13,30,0.94)' },
	status: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginBottom: 10 },
	cta: { minHeight: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, paddingHorizontal: 18, borderWidth: 1 },
	ctaPrimary: { backgroundColor: cosmicColors.accent, borderColor: cosmicColors.accent },
	ctaSecondary: { backgroundColor: cosmicColors.cardSoft, borderColor: cosmicColors.border },
	ctaText: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 12 },
	ctaTextDark: { color: '#071120' },
	overlay: { flex: 1, backgroundColor: cosmicColors.overlay, justifyContent: 'center', padding: cosmicSpacing.screen },
	modalCard: { backgroundColor: cosmicColors.card, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: cosmicColors.border },
	modalTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	modalTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 18 },
	modalText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 8, lineHeight: 20 },
	modalActions: { flexDirection: 'row', marginTop: 16 },
	modalButton: { flex: 1, minHeight: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
	modalButtonPrimary: { backgroundColor: cosmicColors.accent },
	modalButtonSecondary: { backgroundColor: cosmicColors.cardSoft, borderWidth: 1, borderColor: cosmicColors.border, marginLeft: 10 },
	modalButtonText: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold },
	modalButtonTextDark: { color: '#071120', fontFamily: cosmicFonts.titleSemiBold },
});
