import { useCallback, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { matchesLesson, type Lesson } from '@smartlingo/domain';
import { Badge, Button } from '../ui/controls';
import { BrandHome } from '../ui/BrandHome';
import { colors, designTokens, styles as s } from '../ui/theme';
import { EditorHeading, EditorWorkflow } from './EditorPanels';
import { DraftFields } from './DraftFields';
import { curriculumLanguageName } from './languageFields';
import { SavedPreview } from './SavedPreview';
import { useCurriculumDraft } from './useCurriculumDraft';

export function CurriculumEditor({ onExit, onHome }: { onExit: () => void; onHome: () => void }) {
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState<string>();
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [reviewFocused, setReviewFocused] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrollToTop = useCallback(() => scroll.current?.scrollTo({ y: 0, animated: false }), []);
  const { width } = useWindowDimensions();
  const wide = width >= 1050;
  const {
    catalogue, saved, draft, durationText, loading, busy, problem, message, reviewed, navigation, dirty,
    knownLesson, previewOpen, receipt, requestedId, previewRevision, visit, closePreview,
    loadLatest, change, changeDuration, saveDraft, previewDraft, publishDraft, toggleReviewed, reloadSelected,
    selectLesson, keepEditing, openCatalogue, discardAndNavigate, saveAndNavigate,
  } = useCurriculumDraft(scrollToTop);
  const conflict = problem?.kind === 'conflict';
  const catalogueLanguages = useMemo(() => [...new Set(catalogue.map(lesson => lesson.language))], [catalogue]);
  const matchingLessons = useMemo(() => catalogue.filter(lesson => (!languageFilter || lesson.language === languageFilter)
    && matchesLesson(lesson, search)), [catalogue, languageFilter, search]);

  return <View style={s.app}>
    <View style={[s.header, width < 600 && { paddingHorizontal: 16 }]}><View style={s.headerInner}><View style={[s.row, { maxWidth: '100%' }]}><BrandHome onPress={() => { if (!busy) onHome(); }} /><Badge>LOCAL EDITOR</Badge></View><Button disabled={busy} onPress={onExit}>← Return to learning</Button></View></View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled"><View style={[s.main, { maxWidth: 1440 }, width < 600 && { padding: 16, paddingTop: 24 }]}>
      <View style={{ gap: 10 }}><Text style={s.eyebrow}>Local curriculum</Text><Text accessibilityRole="header" aria-level={1} style={[s.title, width < 600 && s.compactTitle]}>Curriculum workshop</Text>
        <Text style={[s.body, { maxWidth: 760 }]}>Choose a lesson, edit its draft and try the saved revision before approving publication.</Text>
      </View>
      {!loading && knownLesson && saved && <EditorWorkflow saved={!dirty} previewed={!!receipt && !dirty} reviewed={reviewed} />}
      {!!navigation && <View style={s.notice}><Text style={s.heading}>Keep your unsaved edits?</Text><Text style={s.body}>Save this draft first, discard the form to continue, or keep editing. Reloading latest will not merge your text.</Text><View style={s.row}>
        {navigation.kind === 'select' && <Button primary disabled={busy || loading || conflict} onPress={() => void saveAndNavigate()}>Save draft and switch</Button>}
        <Button disabled={busy || loading} onPress={discardAndNavigate}>Discard edits and continue</Button><Button disabled={busy} onPress={keepEditing}>Keep editing</Button>
      </View></View>}
      {!!problem && <View style={s.error}><Text accessibilityRole="alert" style={s.heading}>The editor request didn’t complete.</Text><Text style={s.body}>{problem.message}</Text>
        {conflict ? <><Text style={s.body}>A newer revision may exist. Your form is still here. Reload latest explicitly before saving again; nothing is merged or retried automatically.</Text><Button disabled={busy || loading} onPress={reloadSelected}>Reload latest revision</Button></>
          : problem.kind === 'validation' ? <Text style={s.body}>Correct the form, then save again. No revision has been sent.</Text>
            : <><Text style={s.body}>For local editing, start the API with npm run dev:api, then retry your action. Learner lessons still work without it.</Text>{!saved && <Button disabled={loading} onPress={() => void loadLatest(requestedId)}>Retry loading lessons</Button>}</>}
      </View>}
      {!!message && <View style={[s.notice, { backgroundColor: colors.green }]}><Text accessibilityLiveRegion="polite" style={s.body}>{message}</Text></View>}
      {!loading && !problem && !knownLesson && <View style={s.notice}><Text accessibilityRole="alert" style={s.body}>That lesson is unavailable in the local catalogue.</Text><Button onPress={openCatalogue}>Open the editor catalogue</Button></View>}
      {loading ? <View style={s.card}><ActivityIndicator color={colors.ink} /><Text accessibilityLiveRegion="polite" style={s.body}>Loading local curriculum…</Text></View> : <>
        {!catalogue.length && !problem && <View style={s.card}><Text style={s.heading}>No local lessons yet.</Text><Text style={s.body}>The first editor updates existing curriculum. Start the local API with its bundled lesson seeds.</Text><Button onPress={() => void loadLatest()}>Reload catalogue</Button></View>}
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: 28, alignItems: 'flex-start', minWidth: 0 }}>
        {!!catalogue.length && <View style={[workshop.catalogue, { width: wide ? 292 : '100%' }]}>
          <View style={[s.row, { justifyContent: 'space-between' }]}><Text style={[s.heading, designTokens.typography.sectionHeading]}>Lesson catalogue</Text><Badge>{catalogue.length}</Badge></View>
          <TextInput accessibilityLabel="Search curriculum" placeholder="Find a topic or lesson" value={search} onChangeText={setSearch} style={s.input} />
          {catalogueLanguages.length > 1 && <View style={s.row}>
            <Button compact selected={!languageFilter} onPress={() => setLanguageFilter(undefined)}>All languages</Button>
            {catalogueLanguages.map(locale => <Button key={locale} compact selected={locale === languageFilter} onPress={() => setLanguageFilter(locale)}>{curriculumLanguageName(locale)}</Button>)}
          </View>}
          {!wide && <Button expanded={catalogueOpen || !!search} onPress={() => setCatalogueOpen(value => !value)}>{catalogueOpen ? 'Hide lesson catalogue' : 'Browse lesson catalogue'}</Button>}
          {(wide || catalogueOpen || !!search) && <ScrollView style={{ maxHeight: wide ? 660 : 260 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
            <View>{matchingLessons.map(lesson =>
              <CatalogueLesson key={lesson.id} lesson={lesson} selected={saved?.id === lesson.id} disabled={busy || saved?.id === lesson.id}
                onPress={() => selectLesson(lesson)} />)}</View>
          </ScrollView>
          }
          {!matchingLessons.length && <View style={{ gap: 10 }}><Text accessibilityLiveRegion="polite" style={s.muted}>No matching lessons.</Text><Button compact onPress={() => { setSearch(''); setLanguageFilter(undefined); }}>Clear catalogue filters</Button></View>}
        </View>}
        {knownLesson && saved && draft && (!requestedId || requestedId === saved.id) && <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%', minWidth: 0, gap: 22 }}>
          <View style={workshop.selection}><Text style={s.eyebrow}>{curriculumLanguageName(saved.language)} · {previewOpen ? 'Saved lesson preview' : 'Draft fields'}</Text>
            <Text accessibilityRole="header" aria-level={2} style={s.heading}>{saved.title}</Text>
            <View style={s.row}><Badge>{saved.status} · revision {saved.revision}</Badge><Text accessibilityLiveRegion="polite" style={[s.muted, { flexShrink: 1 }]}>{dirty ? 'Unsaved changes' : 'Form matches saved revision'}</Text></View>
            <View style={s.row}><Button primary icon="edit" disabled={busy || conflict || (!dirty && saved.status === 'draft')} onPress={() => void saveDraft()}>{busy ? 'Working…' : saved.status === 'published' ? 'Save new draft revision' : 'Save draft revision'}</Button>
              <Button icon="play" disabled={busy || conflict || dirty || saved.status !== 'draft'} onPress={() => void previewDraft()}>Preview saved revision</Button>
              <Button icon="review" disabled={busy} onPress={reloadSelected}>Reload latest revision</Button>
              {previewRevision && <Button disabled={busy} onPress={closePreview}>Back to draft fields</Button>}
            </View><Text style={s.muted}>{dirty ? 'Save your changes before previewing. Editing clears the previous preview receipt and review approval.' : saved.status === 'published' ? 'Save a new draft revision to edit and preview this published lesson.' : previewOpen ? `You are trying saved revision ${saved.revision}. Publication review is below the preview.` : `Preview saved revision ${saved.revision} before reviewing it for publication.`}</Text>
          </View>
          {!!previewRevision && !previewOpen && <View style={s.notice}><Text accessibilityLiveRegion="polite" style={s.body}>That saved draft revision is unavailable. The current draft is shown below.</Text></View>}
          {previewOpen ? <SavedPreview key={`${saved.id}.${saved.revision}.${visit}`} lesson={receipt?.lesson ?? saved} onClose={closePreview} /> : <DraftFields draft={draft} onChange={change} disabled={busy} durationText={durationText} onDurationChange={changeDuration} />}
          <View style={workshop.publication}><Text style={s.eyebrow}>Publish to the local catalogue</Text><EditorHeading icon="check" title="Publication review" /><Text style={s.body}>Review {curriculumLanguageName(saved.language)} revision {saved.revision}: check the language and {curriculumLanguageName(saved.explanationLanguage)} explanations, accepted answers, picture meaning, level and media rights.</Text>
            <Text style={s.muted}>{saved.provenance.rights}</Text><Text style={s.muted}>{receipt ? `Preview receipt: revision ${receipt.lesson.revision}. Valid for up to 15 minutes.` : 'Save and preview the current draft to enable review and publication.'}</Text>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 16, minHeight: 44, boxSizing: 'border-box',
              background: reviewed ? colors.green : colors.soft, borderRadius: designTokens.radius.md, color: colors.ink,
              fontFamily: designTokens.typography.body.fontFamily, fontSize: designTokens.typography.body.fontSize,
              lineHeight: `${designTokens.typography.body.lineHeight}px`,
              outline: reviewFocused ? `${designTokens.focus.outlineWidth}px solid ${colors.focusRing}` : undefined, outlineOffset: designTokens.focus.outlineOffset }}>
              <input type="checkbox" checked={reviewed} disabled={busy || !receipt || dirty} onChange={toggleReviewed}
                onFocus={() => setReviewFocused(true)} onBlur={() => setReviewFocused(false)}
                style={{ width: 22, height: 22, minWidth: 22, margin: '3px 0 0', accentColor: colors.primary }} />
              <span>I have reviewed this saved revision for language, answers, suitability, and rights, and approve its local publication.</span>
            </label>
            <Button primary icon="check" disabled={busy || conflict || !receipt || !reviewed || dirty} onPress={() => void publishDraft()}>Publish reviewed revision</Button><Text style={s.muted}>Publication creates a new local revision. Earlier content and learner history are retained.</Text>
          </View>
          <Text style={s.muted}>Unsaved edits stay here when you return to learning. Save before reloading or closing this browser tab.</Text>
        </View>}
        </View>
      </>}
    </View></ScrollView>
  </View>;
}

function CatalogueLesson({ lesson, selected, disabled, onPress }: { lesson: Lesson; selected: boolean; disabled: boolean; onPress: () => void }) {
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={`${lesson.topic} · ${lesson.subtitle}`} aria-selected={selected}
    aria-disabled={disabled} accessibilityState={{ selected, disabled }} disabled={disabled} onPress={onPress}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={({ pressed }) => ({ paddingVertical: 16, paddingHorizontal: 12, gap: 6, minHeight: 44,
      borderTopWidth: 1, borderColor: colors.line, borderLeftWidth: 3, borderLeftColor: selected ? colors.primary : 'transparent', backgroundColor: selected ? colors.brandTint : colors.card,
      opacity: pressed ? 0.75 : 1, ...(focused ? { outlineColor: colors.ink, outlineWidth: 3, outlineStyle: 'solid', outlineOffset: 2 } : {}) })}>
    <Text style={s.eyebrow}>{selected ? 'Selected · ' : ''}{lesson.topic}</Text><Text style={s.body}>{lesson.subtitle}</Text>
    <Text style={s.muted}>{curriculumLanguageName(lesson.language)} · {lesson.level === 'foundation' ? 'Foundations' : lesson.level} · {lesson.status} · r{lesson.revision}</Text>
  </Pressable>;
}

const workshop = StyleSheet.create({
  catalogue: { flexShrink: 0, gap: 14, backgroundColor: colors.card, padding: 16, minWidth: 0, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg },
  selection: { gap: 16, padding: 20, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, minWidth: 0 },
  publication: { backgroundColor: colors.card, padding: 18, gap: 16, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, minWidth: 0 },
});
