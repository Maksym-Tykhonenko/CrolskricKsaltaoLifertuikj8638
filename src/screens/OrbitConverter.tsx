import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert, Share, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import GradientButton from '../components/GradientButton';
import CosmicHeader from '../components/CosmicHeader';
import ScreenShell from '../components/ScreenShell';
import { Calculator, Copy, Share2 } from 'lucide-react-native';
import { cosmicColors, cosmicFonts, cosmicSpacing } from '../lib/theme';

const UNITS = ['Light-year', 'Kilometers', 'Parsec', 'AU', 'Light-second'] as const;
type Unit = typeof UNITS[number];

const toKm = (value: number, unit: Unit) => {
  switch(unit){
    case 'Light-year': return value * 9.4607e12;
    case 'Kilometers': return value;
    case 'Parsec': return value * 3.0857e13;
    case 'AU': return value * 1.495978707e8;
    case 'Light-second': return value * 299792.458;
    default: return value;
  }
}

const fromKm = (km: number, unit: Unit) => {
  switch(unit){
    case 'Light-year': return km / 9.4607e12;
    case 'Kilometers': return km;
    case 'Parsec': return km / 3.0857e13;
    case 'AU': return km / 1.495978707e8;
    case 'Light-second': return km / 299792.458;
    default: return km;
  }
}

export default function OrbitConverter(){
  const insets = useSafeAreaInsets();
  const [value, setValue] = useState('');
  const [from, setFrom] = useState<Unit>('Light-year');
  const [to, setTo] = useState<Unit>('Kilometers');
  const [result, setResult] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'idle' | 'done' | 'share'>('idle');

  const resultText = useMemo(() => {
    if (result == null) return '';
    return `${Number.isFinite(result) ? result.toLocaleString(undefined, { maximumFractionDigits: 6 }) : '—'} ${to}`;
  }, [result, to]);

  const calculate = () => {
    const n = parseFloat(value.replace(',','.'));
    if (isNaN(n)) return Alert.alert('Invalid input', 'Please enter a number before calculating.');
    const km = toKm(n, from);
    const out = fromKm(km, to);
    setResult(out);
    setFeedback('done');
  };

  const doCopy = async () => {
    if (result == null) return;
    await Share.share({ message: `${resultText} from ${from}`, title: 'Orbit conversion' });
    setCopied(true);
    setFeedback('share');
    setTimeout(() => setCopied(false), 1500);
  };

  const doShare = async () => {
    if (result == null) return;
    await Share.share({ message: `Converted ${value} ${from} to ${resultText}.`, title: 'Orbit conversion' });
    setFeedback('share');
  };

  return (
    <ScreenShell style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }}>
      <View style={styles.page}>
        <CosmicHeader title="Space Calculator" />
        <Text style={styles.subtitle}>Convert distances across celestial units and keep the result ready to copy or share.</Text>

        <Animated.View entering={FadeInDown.duration(220)} style={styles.panel}>
          <Text style={styles.sectionTitle}>Value</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter a number"
            placeholderTextColor={cosmicColors.muted}
            value={value}
            onChangeText={setValue}
            keyboardType="decimal-pad"
          />

          <Text style={styles.sectionTitle}>From</Text>
          <UnitRow selected={from} onChange={setFrom} />

          <Text style={styles.sectionTitle}>To</Text>
          <UnitRow selected={to} onChange={setTo} />

          <GradientButton onPress={calculate} style={{ marginTop: 14 }}>
            <Calculator color="#071120" size={16} />
            <Text style={styles.buttonText}>Calculate</Text>
          </GradientButton>
        </Animated.View>

        {result != null && (
          <Animated.View entering={FadeInUp.duration(220)} style={styles.resultCard}>
            <Text style={styles.resultLabel}>Result</Text>
            <Text style={styles.resultValue}>{resultText}</Text>
            <Text style={styles.resultHint}>{feedback === 'share' ? 'Ready in the share sheet.' : 'Conversion completed successfully.'}</Text>
            <View style={styles.resultActions}>
              <Pressable onPress={doCopy} style={[styles.smallBtn, styles.smallBtnSecondary]}>
                <Copy color={cosmicColors.body} size={16} />
                <Text style={styles.smallBtnText}>{copied ? 'Copied' : 'Copy & Share'}</Text>
              </Pressable>
              <Pressable onPress={doShare} style={[styles.smallBtn, styles.smallBtnPrimary]}>
                <Share2 color="#071120" size={16} />
                <Text style={[styles.smallBtnText, styles.smallBtnTextDark]}>Share</Text>
              </Pressable>
            </View>
          </Animated.View>
        )}

        <View style={styles.quickCard}>
          <Text style={styles.sectionTitle}>Quick conversions</Text>
          <Text style={styles.quickText}>1 Light-year = 9.4607e12 km</Text>
          <Text style={styles.quickText}>1 Parsec = 3.0857e13 km</Text>
          <Text style={styles.quickText}>1 AU = 149,597,870 km</Text>
        </View>
      </View>
      </ScrollView>
    </ScreenShell>
  );
}

function UnitRow({ selected, onChange }: { selected: Unit; onChange: (value: Unit) => void }) {
  return (
    <View style={styles.unitWrap}>
      {UNITS.map((unit) => (
        <Pressable key={unit} onPress={() => onChange(unit)} style={[styles.unitChip, selected === unit ? styles.unitChipActive : null]}>
          <Text style={[styles.unitText, selected === unit ? styles.unitTextActive : null]}>{unit}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cosmicColors.appBackground },
  page: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 2 },
  subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, lineHeight: 21, marginBottom: 12 },
  panel: { backgroundColor: cosmicColors.card, borderRadius: 24, padding: 16, borderWidth: 1, borderColor: cosmicColors.border },
  sectionTitle: { color: cosmicColors.accent, fontFamily: cosmicFonts.titleSemiBold, fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 },
  input: { backgroundColor: cosmicColors.cardSoft, color: cosmicColors.text, paddingHorizontal: 14, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: cosmicColors.border, fontFamily: cosmicFonts.bodyRegular, fontSize: 16 },
  unitWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  unitChip: { backgroundColor: cosmicColors.cardSoft, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: cosmicColors.border, marginRight: 8, marginBottom: 8 },
  unitChipActive: { backgroundColor: 'rgba(255, 210, 74, 0.12)', borderColor: cosmicColors.accent },
  unitText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, fontSize: 12 },
  unitTextActive: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold },
  buttonText: { fontFamily: cosmicFonts.titleSemiBold, color: '#071120' },
  resultCard: { marginTop: 14, backgroundColor: cosmicColors.card, padding: 16, borderRadius: 24, borderWidth: 1, borderColor: cosmicColors.border },
  resultLabel: { color: cosmicColors.accentSoft, fontFamily: cosmicFonts.bodySemiBold, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.8 },
  resultValue: { color: cosmicColors.text, fontFamily: cosmicFonts.titleBlack, fontSize: 20, marginTop: 8 },
  resultHint: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 6, lineHeight: 19 },
  resultActions: { flexDirection: 'row', marginTop: 14 },
  smallBtn: { flex: 1, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  smallBtnPrimary: { backgroundColor: cosmicColors.accent, marginLeft: 10 },
  smallBtnSecondary: { backgroundColor: cosmicColors.cardSoft, borderWidth: 1, borderColor: cosmicColors.border },
  smallBtnText: { fontFamily: cosmicFonts.titleSemiBold, fontSize: 12, color: cosmicColors.text },
  smallBtnTextDark: { color: '#071120' },
  quickCard: { marginTop: 14, backgroundColor: cosmicColors.cardSoft, padding: 16, borderRadius: 18, borderWidth: 1, borderColor: cosmicColors.border },
  quickText: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginTop: 6 },
});
