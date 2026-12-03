import { useCallback, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { matchesLesson, type Lesson } from '@smartlingo/domain';
import { Badge, Button } from '../ui/controls';
import { BrandHome } from '../ui/BrandHome';
import { colors, styles as s } from '../ui/theme';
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
      <View style={{ gap: 10 }}><Text style={s.eyebrow}>Curriculum workshop</Text><Text accessibilityRole="header" style={s.title}>Draft. Try. Review.</Text>
        <Text style={[s.body, { maxWidth: 760 }]}>Save a draft, try its saved revision, then approve publication.</Text>
      </View>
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
        {!!catalogue.length && <View style={{ width: wide ? 270 : '100%', flexShrink: 0, gap: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, padding: 18, borderRadius: 18 }}>
          <View style={[s.row, { justifyContent: 'space-between' }]}><Text style={s.heading}>Lesson catalogue</Text><Badge>{catalogue.length}</Badge></View>
          <TextInput accessibilityLabel="Search curriculum" placeholder="Find a topic or lesson" value={search} onChangeText={setSearch} style={s.input} />
          {!wide && <Button expanded={catalogueOpen || !!search} onPress={() => setCatalogueOpen(value => !value)}>{catalogueOpen ? 'Hide lesson catalogue' : 'Browse lesson catalogue'}</Button>}
          {(wide || catalogueOpen || !!search) && <ScrollView style={{ maxHeight: wide ? 660 : 260 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {catalogueLanguages.length > 1 && <View style={[s.row, { marginBottom: 12 }]}>
              <Button compact selected={!languageFilter} onPress={() => setLanguageFilter(undefined)}>All languages</Button>
              {catalogueLanguages.map(locale => <Button key={locale} compact selected={locale === languageFilter} onPress={() => setLanguageFilter(locale)}>{curriculumLanguageName(locale)}</Button>)}
            </View>}
            <View style={{ gap: 8 }}>{matchingLessons.map(lesson =>
              <CatalogueLesson key={lesson.id} lesson={lesson} selected={saved?.id === lesson.id} disabled={busy || saved?.id === lesson.id}
                onPress={() => selectLesson(lesson)} />)}</View>
          </ScrollView>
          }
          {!matchingLessons.length && <Text style={s.muted}>No matching lessons.</Text>}
        </View>}
        {knownLesson && saved && draft && (!requestedId || requestedId === saved.id) && <View style={{ flex: wide ? 1 : undefined, width: wide ? undefined : '100%', minWidth: 0, gap: 22 }}>
          <View style={[s.card, { gap: 18, padding: width < 600 ? 18 : 24 }]}><View style={s.row}><Badge>{curriculumLanguageName(saved.language)} · {saved.status} · revision {saved.revision}</Badge><Badge>{dirty ? 'Unsaved changes' : 'Form matches saved revision'}</Badge></View><Text style={s.heading}>{saved.title}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{[
              ['01', 'Edit draft', !previewOpen], ['02', 'Try saved revision', previewOpen], ['03', 'Review & publish', reviewed],
            ].map(([number, title, active]) => <View key={String(number)} style={{ flexGrow: 1, flexBasis: 150, padding: 14, borderRadius: 12, backgroundColor: active ? colors.lavenderTint : colors.paper, gap: 6 }}><Text style={s.eyebrow}>{number}</Text><Text style={s.body}>{title}</Text></View>)}</View>
            <View style={s.row}><Button primary disabled={busy || conflict || (!dirty && saved.status === 'draft')} onPress={() => void saveDraft()}>{busy ? 'Working…' : saved.status === 'published' ? 'Save new draft revision' : 'Save draft revision'}</Button>
              <Button disabled={busy || conflict || dirty || saved.status !== 'draft'} onPress={() => void previewDraft()}>Preview saved revision</Button>
              <Button disabled={busy} onPress={reloadSelected}>Reload latest revision</Button>
              {previewRevision && <Button disabled={busy} onPress={closePreview}>Back to draft fields</Button>}
            </View>{dirty && <Text style={s.muted}>{previewOpen ? 'Your unsaved edits are still in the draft fields.' : 'Save your changes before previewing. Editing clears the previous preview receipt and review approval.'}</Text>}
          </View>
          {!!previewRevision && !previewOpen && <View style={s.notice}><Text accessibilityLiveRegion="polite" style={s.body}>That saved draft revision is unavailable. The current draft is shown below.</Text></View>}
          {previewOpen ? <SavedPreview key={`${saved.id}.${saved.revision}.${visit}`} lesson={receipt?.lesson ?? saved} onClose={closePreview} /> : <DraftFields draft={draft} onChange={change} disabled={busy} durationText={durationText} onDurationChange={changeDuration} />}
          <View style={[s.card, { borderTopWidth: 4, borderTopColor: colors.yellow }]}><Text style={s.eyebrow}>03 · Explicit publication</Text><Text accessibilityRole="header" style={s.heading}>Publication review</Text><Text style={s.body}>Check the {curriculumLanguageName(saved.language)} and {curriculumLanguageName(saved.explanationLanguage)} for naturalness and accuracy, the accepted exercise answers, picture meaning, level, and media rights.</Text>
            <Text style={s.muted}>{saved.provenance.rights}</Text><Text style={s.muted}>{receipt ? `Preview receipt: revision ${receipt.lesson.revision}. Valid for up to 15 minutes.` : 'Save and preview the current draft to enable review and publication.'}</Text>
            <Pressable accessibilityRole="checkbox" aria-checked={reviewed} aria-disabled={busy || !receipt || dirty} accessibilityState={{ checked: reviewed, disabled: busy || !receipt || dirty }} disabled={busy || !receipt || dirty} onFocus={() => setReviewFocused(true)} onBlur={() => setReviewFocused(false)} onPress={toggleReviewed} style={({ pressed }) => [s.notice, { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: reviewed ? colors.green : colors.sand, borderWidth: 2, borderColor: reviewFocused ? colors.focusRing : 'transparent', opacity: pressed ? 0.7 : 1 }]}>
              <Text style={s.heading}>{reviewed ? '☑' : '☐'}</Text><Text style={[s.body, { flex: 1 }]}>I have reviewed this saved revision for language, answers, suitability, and rights, and approve its local publication.</Text>
            </Pressable>
            <Button primary disabled={busy || conflict || !receipt || !reviewed || dirty} onPress={() => void publishDraft()}>Publish reviewed revision</Button><Text style={s.muted}>Publication creates a new local revision. Earlier content and learner history are retained.</Text>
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
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={({ pressed }) => ({ padding: 14, gap: 6, borderRadius: 12,
      borderWidth: 1, borderColor: selected ? colors.ink : colors.line, backgroundColor: selected ? colors.lavenderTint : colors.card,
      opacity: pressed ? 0.75 : 1, ...(focused ? { outlineColor: colors.ink, outlineWidth: 3, outlineStyle: 'solid', outlineOffset: 2 } : {}) })}>
    <Text style={s.eyebrow}>{lesson.topic}</Text><Text style={s.body}>{lesson.subtitle}</Text>
    <Text style={s.muted}>{curriculumLanguageName(lesson.language)} · {lesson.level === 'foundation' ? 'Foundations' : lesson.level} · {lesson.status} · r{lesson.revision}</Text>
  </Pressable>;
}
