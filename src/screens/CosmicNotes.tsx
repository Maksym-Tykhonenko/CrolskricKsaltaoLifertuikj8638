import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, TextInput, Alert, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import SegmentedTabs from '../components/SegmentedTabs';
import CosmicHeader from '../components/CosmicHeader';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import storage from '../lib/storage';
import { BookOpen, Trash2, X } from 'lucide-react-native';
import { cosmicColors, cosmicFonts, cosmicSpacing } from '../lib/theme';
import { cosmicFactEntries, cosmicGuideEntries } from '../lib/cosmicData';

type TabKey = 'Facts' | 'Research';

export default function CosmicNotes() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>('Facts');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const stored = (await storage.get('cosmic_research_notes')) || {};
        setNotes(stored && typeof stored === 'object' ? stored : {});
      } catch {
        setNotes({});
      }
    })();
  }, []);

  const researchItems = useMemo(() => cosmicGuideEntries, []);

  const saveNote = async (taskId: number) => {
    const next = { ...notes, [taskId]: draft.trim() };
    setNotes(next);
    await storage.set('cosmic_research_notes', next);
    setEditing(null);
    setDraft('');
  };

  const delNote = async (taskId: number) => {
    Alert.alert('Delete research note', 'Remove this saved note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const next = { ...notes };
          delete next[taskId];
          setNotes(next);
          await storage.set('cosmic_research_notes', next);
        },
      },
    ]);
  };

  return (
    <ScreenShell style={styles.container} dismissOnPress={false}>
      <View style={styles.header}>
        <CosmicHeader title="Facts & Research" />
        <Text style={styles.subtitle}>Read the real fact set and keep private notes against guide entries.</Text>
        <SegmentedTabs options={[{ key: 'Facts' }, { key: 'Research' }]} selected={tab} onChange={(k) => setTab(k as TabKey)} />
      </View>

      {tab === 'Facts' ? (
        <FlatList
          style={styles.list}
          data={cosmicFactEntries}
          keyExtractor={(item) => String(item.id)}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingHorizontal: cosmicSpacing.screen, paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }}
          renderItem={({ item }) => (
            <Animated.View entering={FadeInUp.duration(220)} style={styles.fact}>
              <Text style={styles.factTag}>{item.tag}</Text>
              <Text style={styles.factTitle}>{item.title}</Text>
              <Text style={styles.factText}>{item.description}</Text>
            </Animated.View>
          )}
        />
      ) : (
        <FlatList
          data={researchItems}
          keyExtractor={(item) => String(item.id)}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingHorizontal: cosmicSpacing.screen, paddingBottom: cosmicSpacing.bottomInset + Math.max(insets.bottom, 12) }}
          renderItem={({ item }) => (
            <Animated.View entering={FadeInUp.duration(220)} style={styles.task}>
              <Text style={styles.taskTitle}>{item.name}</Text>
              <Text style={styles.taskDesc}>{item.description}</Text>
              <Text style={styles.noteLabel}>Your notes</Text>
              <Text style={styles.notePreview}>{notes[item.id] || 'No note saved yet.'}</Text>
              <View style={styles.taskActions}>
                <Pressable onPress={() => { setEditing(item.id); setDraft(notes[item.id] || ''); }} style={styles.btn}>
                  <Text style={styles.btnText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => delNote(item.id)} style={[styles.btn, styles.btnDanger]}>
                  <Trash2 color={cosmicColors.body} size={16} />
                  <Text style={styles.btnText}>Delete</Text>
                </Pressable>
              </View>
            </Animated.View>
          )}
          ListEmptyComponent={<EmptyState title="No guide entries" subtitle="The research list should be populated from the source guide file." />}
        />
      )}

      <Modal visible={editing != null} transparent animationType="none" onRequestClose={() => { setEditing(null); setDraft(''); }}>
        <View style={styles.editorBackdrop}>
          <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(120)} style={styles.editor}>
            <View style={styles.editorHeader}>
              <BookOpen color={cosmicColors.accent} size={18} />
              <Text style={styles.editorTitle}>Edit note</Text>
            </View>
            <Text style={styles.editorSub}>{researchItems.find((item) => item.id === editing)?.name}</Text>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              multiline
              style={styles.input}
              placeholder="Enter observations"
              placeholderTextColor={cosmicColors.muted}
              textAlignVertical="top"
            />
            <View style={styles.editorActions}>
              <Pressable onPress={() => (editing != null ? saveNote(editing) : null)} style={[styles.btn, styles.btnPrimary]}>
                <Text style={styles.btnTextDark}>Save</Text>
              </Pressable>
              <Pressable onPress={() => { setEditing(null); setDraft(''); }} style={[styles.btn, styles.btnGhost]}>
                <X color={cosmicColors.body} size={16} />
                <Text style={styles.btnText}>Cancel</Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cosmicColors.appBackground },
  header: { paddingHorizontal: cosmicSpacing.screen, paddingTop: 2, paddingBottom: 8 },
  list: { flex: 1 },
  subtitle: { color: cosmicColors.body, fontFamily: cosmicFonts.bodyRegular, lineHeight: 21, marginBottom: 12, marginTop: 8 },
  fact: { backgroundColor: cosmicColors.card, padding: 16, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: cosmicColors.border },
  factTag: { color: cosmicColors.accentSoft, fontFamily: cosmicFonts.bodySemiBold, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: 11 },
  factTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold, fontSize: 15, marginTop: 6 },
  factText: { color: cosmicColors.body, marginTop: 8, lineHeight: 20, fontFamily: cosmicFonts.bodyRegular },
  task: { backgroundColor: cosmicColors.card, padding: 16, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: cosmicColors.border },
  taskTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.bodySemiBold, fontSize: 15 },
  taskDesc: { color: cosmicColors.body, marginTop: 8, lineHeight: 20, fontFamily: cosmicFonts.bodyRegular },
  noteLabel: { color: cosmicColors.accent, fontFamily: cosmicFonts.titleSemiBold, fontSize: 11, textTransform: 'uppercase', marginTop: 12, letterSpacing: 0.8 },
  notePreview: { color: cosmicColors.text, marginTop: 8, fontFamily: cosmicFonts.bodyRegular, lineHeight: 20 },
  taskActions: { flexDirection: 'row', marginTop: 14 },
  btn: { flex: 1, backgroundColor: cosmicColors.cardSoft, paddingVertical: 12, borderRadius: 14, alignItems: 'center', borderWidth: 1, borderColor: cosmicColors.border },
  btnPrimary: { backgroundColor: cosmicColors.accent },
  btnDanger: { marginLeft: 10, backgroundColor: 'rgba(255, 120, 120, 0.14)' },
  btnGhost: { marginLeft: 10 },
  btnText: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 12 },
  btnTextDark: { color: '#071120', fontFamily: cosmicFonts.titleSemiBold, fontSize: 12 },
  editorBackdrop: { flex: 1, backgroundColor: cosmicColors.overlay, justifyContent: 'flex-end', padding: cosmicSpacing.screen },
  editor: { backgroundColor: cosmicColors.card, borderRadius: 24, padding: 16, borderWidth: 1, borderColor: cosmicColors.border },
  editorHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  editorTitle: { color: cosmicColors.text, fontFamily: cosmicFonts.titleSemiBold, fontSize: 18 },
  editorSub: { color: cosmicColors.accentSoft, fontFamily: cosmicFonts.bodyRegular, marginTop: 4 },
  input: { minHeight: 120, backgroundColor: cosmicColors.cardSoft, color: cosmicColors.text, padding: 12, borderRadius: 16, marginTop: 12, borderWidth: 1, borderColor: cosmicColors.border, fontFamily: cosmicFonts.bodyRegular, lineHeight: 20 },
  editorActions: { flexDirection: 'row', marginTop: 14 },
});
