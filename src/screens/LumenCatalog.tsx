import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Modal, Share, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CosmicCard from '../components/CosmicCard';
import CosmicHeader from '../components/CosmicHeader';
import EmptyState from '../components/EmptyState';
import SegmentedTabs from '../components/SegmentedTabs';
import ScreenShell from '../components/ScreenShell';
import storage from '../lib/storage';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { Bookmark, Search, Share2 } from 'lucide-react-native';
import { cosmicColors, cosmicFonts, cosmicSpacing } from '../lib/theme';
import { cosmicGuideEntries, GuideEntry } from '../lib/cosmicData';

type TabKey = 'Catalog' | 'Saved';

export default function LumenCatalog() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<TabKey>('Catalog');
  const [saved, setSaved] = useState<number[]>([]);
  const [detail, setDetail] = useState<GuideEntry | null>(null);

  useEffect(() => {
    (async () => {
      const stored = (await storage.get('cosmic_saved_catalog')) || [];
      setSaved(Array.isArray(stored) ? stored : []);
    })();
  }, []);

  const toggleSave = async (id: number) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    await storage.set('cosmic_saved_catalog', next);
  };

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const base = tab === 'Catalog' ? cosmicGuideEntries : cosmicGuideEntries.filter((entry) => saved.includes(entry.id));
    if (!normalized) return base;
    return base.filter((entry) => {
      const haystack = [entry.name, entry.type, entry.description, entry.constellation, ...entry.keyFacts].join(' ').toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query, saved, tab]);

  const detailText = detail
    ? [
        `${detail.name} • ${detail.type}`,
        `Distance: ${detail.distance}`,
        `Magnitude: ${detail.magnitude}`,
        `Temperature: ${detail.temperature}`,
        `Radius: ${detail.radius}`,
        `Mass: ${detail.mass}`,
        `Constellation: ${detail.constellation}`,
        detail.description,
      ].join('\n\n')
    : '';

  const shareDetail = async () => {
    if (!detail) return;
    await Share.share({ message: detailText, title: detail.name });
  };

  const Empty = () => <EmptyState title={tab === 'Catalog' ? 'No guide results' : 'No saved entries'} subtitle={tab === 'Catalog' ? 'Try a different search term or clear the filter.' : 'Save guide entries to build your personal catalog.'} />;

  return (
    <ScreenShell style={styles.container}>
      <View style={styles.headerWrap}>
        <CosmicHeader title="Lumen Catalog" />
        <Text style={styles.subtitle}>Browse the real guide data, save favorites, and open detailed profiles.</Text>
        <View style={styles.searchWrap}>
          <Search color={cosmicColors.muted} size={18} />
          <TextInput
            placeholder="Search guide entries"
            placeholderTextColor={cosmicColors.muted}
            style={styles.search}
            value={query}
            onChangeText={setQuery}
          />
        </View>
        <SegmentedTabs options={[{ key: 'Catalog' }, { key: 'Saved' }]} selected={tab} onChange={(k) => setTab(k as TabKey)} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(entry) => String(entry.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: cosmicSpacing.screen, paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }}
        renderItem={({ item }) => <CosmicCard item={{ id: item.id, name: item.name, group: item.constellation, type: item.type }} saved={saved.includes(item.id)} onToggleSave={() => toggleSave(item.id)} onOpen={() => setDetail(item)} />}
        ListEmptyComponent={Empty}
      />

      <Modal visible={!!detail} transparent animationType="none" onRequestClose={() => setDetail(null)}>
        <View style={styles.modalWrap}>
          <Animated.View entering={FadeInDown.duration(220)} exiting={FadeOut.duration(180)} style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>{detail?.name}</Text>
            <Text style={styles.modalSub}>{detail?.type} • {detail?.constellation}</Text>
            <ScrollView style={styles.modalScroll} contentContainerStyle={styles.modalScrollContent} showsVerticalScrollIndicator={false}>
              <View style={styles.modalBody}>
                <Text style={styles.modalCopy}>{detail?.description}</Text>
                <View style={styles.metaGrid}>
                  <Meta label="Distance" value={detail?.distance ?? ''} />
                  <Meta label="Magnitude" value={String(detail?.magnitude ?? '')} />
                  <Meta label="Temperature" value={detail?.temperature ?? ''} />
                  <Meta label="Radius" value={detail?.radius ?? ''} />
                  <Meta label="Mass" value={detail?.mass ?? ''} />
                  <Meta label="Constellation" value={detail?.constellation ?? ''} />
                </View>
                <Text style={styles.sectionTitle}>Key facts</Text>
                {detail?.keyFacts.map((fact) => (
                  <Text key={fact} style={styles.factItem}>• {fact}</Text>
                ))}
              </View>
            </ScrollView>
            <View style={styles.modalActions}>
              <Pressable onPress={() => detail && toggleSave(detail.id)} style={[styles.actionBtn, styles.actionSecondary]}>
                <Bookmark color={saved.includes(detail?.id ?? 0) ? cosmicColors.accent : cosmicColors.body} size={16} />
                <Text style={styles.actionText}>{saved.includes(detail?.id ?? 0) ? 'Saved' : 'Save'}</Text>
              </Pressable>
              <Pressable onPress={shareDetail} style={[styles.actionBtn, styles.actionPrimary]}>
                <Share2 color="#071120" size={16} />
                <Text style={[styles.actionText, styles.actionTextDark]}>Share</Text>
              </Pressable>
            </View>
            <Pressable onPress={() => setDetail(null)} style={styles.closeBtn}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </Animated.View>
        </View>
      </Modal>
    </ScreenShell>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cosmicColors.appBackground },
  headerWrap: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 2, paddingBottom: 8 },
  subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, lineHeight: 21, marginBottom: 12 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: cosmicColors.cardSoft, paddingHorizontal: 14, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: cosmicColors.border },
  search: { flex: 1, color: cosmicColors.text, paddingVertical: 14, fontFamily: cosmicFonts.bodyRegular },
  modalWrap: { flex: 1, backgroundColor: cosmicColors.overlay, justifyContent: 'flex-end' },
  modalCard: { backgroundColor: cosmicColors.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: cosmicSpacing.screen, paddingTop: 10, paddingBottom: 18, borderWidth: 1, borderColor: cosmicColors.border, maxHeight: '88%', overflow: 'hidden' },
  modalHandle: { alignSelf: 'center', width: 54, height: 5, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.16)', marginBottom: 12 },
  modalTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.titleBlack, fontSize: 20 },
  modalSub: { color: cosmicColors.accentSoft, marginTop: 4, fontFamily: cosmicFonts.bodyRegular },
  modalScroll: { maxHeight: '100%' },
  modalScrollContent: { paddingBottom: 2 },
  modalBody: { marginTop: 14 },
  modalCopy: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, lineHeight: 20 },
  metaGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 14 },
  metaItem: { width: '48%', backgroundColor: cosmicColors.cardSoft, borderRadius: 14, borderWidth: 1, borderColor: cosmicColors.border, padding: 10, marginBottom: 10, marginRight: '2%' },
  metaLabel: { color: cosmicColors.muted, fontFamily: cosmicFonts.bodyRegular, fontSize: 11 },
  metaValue: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold, marginTop: 4, fontSize: 12 },
  sectionTitle: { color: cosmicColors.accent, fontFamily: cosmicFonts.titleSemiBold, marginTop: 8, marginBottom: 8 },
  factItem: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, marginBottom: 6, lineHeight: 19 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  actionBtn: { flex: 1, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  actionPrimary: { backgroundColor: cosmicColors.accent },
  actionSecondary: { backgroundColor: cosmicColors.cardSoft, borderWidth: 1, borderColor: cosmicColors.border },
  actionText: { fontFamily: cosmicFonts.titleSemiBold, color: cosmicColors.text, fontSize: 12 },
  actionTextDark: { color: '#071120' },
  closeBtn: { marginTop: 12, backgroundColor: cosmicColors.cardSoft, paddingVertical: 14, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: cosmicColors.border },
  closeText: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold },
});
