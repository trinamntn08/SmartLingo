import { useCallback, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { matchesLesson } from '@smartlingo/domain';
import { Badge, Button } from '../ui/controls';
import { BrandHome } from '../ui/BrandHome';
import { colors, styles as s } from '../ui/theme';
import { DraftFields } from './DraftFields';
import { SavedPreview } from './SavedPreview';
import { useCurriculumDraft } from './useCurriculumDraft';

export function CurriculumEditor({ onExit, onHome }: { onExit: () => void; onHome: () => void }) {
  const [search, setSearch] = useState('');
  const [reviewFocused, setReviewFocused] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrollToTop = useCallback(() => scroll.current?.scrollTo({ y: 0, animated: false }), []);
  const { width } = useWindowDimensions();
  const {
    catalogue, saved, draft, durationText, loading, busy, problem, message, preview, reviewed, navigation, dirty,
    closePreview, loadLatest, selectLesson, reloadSelected, change, changeDuration, saveDraft, previewDraft,
    publishDraft, toggleReviewed, keepEditing, discardAndNavigate, saveAndNavigate,
  } = useCurriculumDraft(scrollToTop);
  const conflict = problem?.kind === 'conflict';
  const matchingLessons = useMemo(() => catalogue.filter(lesson => matchesLesson(lesson, search)), [catalogue, search]);

  return <View style={s.app}>
    <View style={[s.header, width < 600 && { paddingHorizontal: 16 }]}><View style={s.headerInner}><View style={[s.row, s.headerBrand]}><BrandHome onPress={() => { closePreview(); onHome(); }} /><Badge>LOCAL EDITOR</Badge></View><Button onPress={() => { closePreview(); onExit(); }}>← Return to learning</Button></View></View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled"><View style={[s.main, width < 600 && { padding: 16, paddingTop: 24 }]}>
      <Text style={s.eyebrow}>Curriculum workshop</Text><Text accessibilityRole="header" style={s.title}>Draft. Try. Review.</Text>
      <Text style={s.body}>Save an immutable draft revision, try the saved lesson, then publish only after your review. Nothing publishes automatically.</Text>
      <Text style={s.muted}>Unsaved edits stay here when you return to learning. Save before reloading or closing this browser tab.</Text>
      {!!navigation && <View style={s.notice}><Text style={s.heading}>Keep your unsaved edits?</Text><Text style={s.body}>Save this draft first, discard the form to continue, or keep editing. Reloading latest will not merge your text.</Text><View style={s.row}>
        {navigation.kind === 'select' && <Button primary disabled={busy || loading || conflict} onPress={() => void saveAndNavigate()}>Save draft and switch</Button>}
        <Button disabled={busy || loading} onPress={discardAndNavigate}>Discard edits and continue</Button><Button disabled={busy} onPress={keepEditing}>Keep editing</Button>
      </View></View>}
      {!!problem && <View style={s.error}><Text accessibilityRole="alert" style={s.heading}>The editor request didn’t complete.</Text><Text style={s.body}>{problem.message}</Text>
        {conflict ? <><Text style={s.body}>A newer revision may exist. Your form is still here. Reload latest explicitly before saving again; nothing is merged or retried automatically.</Text><Button disabled={busy || loading} onPress={reloadSelected}>Reload latest revision</Button></>
          : problem.kind === 'validation' ? <Text style={s.body}>Correct the form, then save again. No revision has been sent.</Text>
            : <><Text style={s.body}>For local editing, start the API with npm run dev:api, then retry your action. Learner lessons still work without it.</Text>{!saved && <Button disabled={loading} onPress={() => void loadLatest()}>Retry loading lessons</Button>}</>}
      </View>}
      {!!message && <View style={[s.notice, { backgroundColor: colors.green }]}><Text accessibilityLiveRegion="polite" style={s.body}>{message}</Text></View>}
      {loading ? <View style={s.card}><ActivityIndicator color={colors.ink} /><Text accessibilityLiveRegion="polite" style={s.body}>Loading local curriculum…</Text></View> : <>
        {!catalogue.length && !problem && <View style={s.card}><Text style={s.heading}>No local lessons yet.</Text><Text style={s.body}>The first editor updates existing curriculum. Start the local API with its bundled lesson seeds.</Text><Button onPress={() => void loadLatest()}>Reload catalogue</Button></View>}
        {!!catalogue.length && <View style={{ gap: 12 }}>
          <TextInput accessibilityLabel="Search curriculum" placeholder="Find a topic or lesson" value={search} onChangeText={setSearch} style={s.input} />
          <ScrollView style={{ maxHeight: 240 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
            <View style={{ gap: 8 }}>{matchingLessons.map(lesson =>
              <Button key={lesson.id} selected={saved?.id === lesson.id} disabled={busy || saved?.id === lesson.id}
                onPress={() => selectLesson(lesson)}>{lesson.topic} · {lesson.subtitle}</Button>)}</View>
          </ScrollView>
          {!matchingLessons.length && <Text style={s.muted}>No matching lessons.</Text>}
        </View>}
        {saved && draft && <>
          <View style={s.card}><View style={s.row}><Badge>{saved.status} · revision {saved.revision}</Badge><Badge>{dirty ? 'Unsaved changes' : 'Form matches saved revision'}</Badge></View><Text style={s.heading}>{saved.title}</Text>
            <View style={s.row}><Button primary disabled={busy || conflict || (!dirty && saved.status === 'draft')} onPress={() => void saveDraft()}>{busy ? 'Working…' : saved.status === 'published' ? 'Save new draft revision' : 'Save draft revision'}</Button>
              <Button disabled={busy || conflict || dirty || saved.status !== 'draft'} onPress={() => void previewDraft()}>Preview saved revision</Button>
              <Button disabled={busy} onPress={reloadSelected}>Reload latest revision</Button>
              {preview && <Button disabled={busy} onPress={closePreview}>Back to draft fields</Button>}
            </View>{dirty && <Text style={s.muted}>Save your changes before previewing. Editing clears the previous preview receipt and review approval.</Text>}
          </View>
          {preview ? <SavedPreview key={`${preview.lesson.id}.${preview.lesson.revision}.${preview.previewToken}`} preview={preview} onClose={closePreview} /> : <DraftFields draft={draft} onChange={change} disabled={busy} durationText={durationText} onDurationChange={changeDuration} />}
          <View style={s.card}><Text accessibilityRole="header" style={s.heading}>Publication review</Text><Text style={s.body}>Check the French and English for naturalness and accuracy, the accepted exercise answers, picture meaning, level, and media rights. Device speech is synthetic and has not been reviewed.</Text>
            <Text style={s.muted}>{saved.provenance.rights}</Text><Text style={s.muted}>{preview && !dirty ? `Preview receipt: revision ${preview.lesson.revision}. Valid for up to 15 minutes.` : 'Save and preview the current draft to enable review and publication.'}</Text>
            <Pressable accessibilityRole="checkbox" aria-checked={reviewed} aria-disabled={busy || !preview || dirty} accessibilityState={{ checked: reviewed, disabled: busy || !preview || dirty }} disabled={busy || !preview || dirty} onFocus={() => setReviewFocused(true)} onBlur={() => setReviewFocused(false)} onPress={toggleReviewed} style={({ pressed }) => [s.notice, { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: reviewed ? colors.green : colors.sand, borderWidth: 2, borderColor: reviewFocused ? '#246944' : 'transparent', opacity: pressed ? 0.7 : 1 }]}>
              <Text style={s.heading}>{reviewed ? '☑' : '☐'}</Text><Text style={[s.body, { flex: 1 }]}>I have reviewed this saved revision for language, answers, suitability, and rights, and approve its local publication.</Text>
            </Pressable>
            <Button primary disabled={busy || conflict || !preview || !reviewed || dirty} onPress={() => void publishDraft()}>Publish reviewed revision</Button><Text style={s.muted}>Publication creates a new local revision. Earlier content and learner history are retained.</Text>
          </View>
        </>}
      </>}
    </View></ScrollView>
  </View>;
}
