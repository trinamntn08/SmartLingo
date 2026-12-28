import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { languageNames, normalizeSearch, languageLevels, type Lesson, type PracticeContext, type TargetLanguage, type TargetPracticeReply } from '@smartlingo/domain';
import { audio } from '../audio';
import { Badge, Button } from '../ui/controls';
import { Speak } from '../audio/Speak';
import { colors, designTokens, styles as s } from '../ui/theme';
import type { LearningModel } from '../ui/useLearning';
import { Conversation, type ConversationState } from './conversation';
import { RecordInput, type RecordInputHandle } from './RecordInput';
import { Disclosure } from '../ui/Disclosure';
import { Icon } from '../ui/Icon';
import { toolsStyles as t } from '../ui/learnerToolsStyles';

export function ConversationPractice({ language, lessons, model, active = true }: {
  language: TargetLanguage; lessons: readonly Lesson[]; model: LearningModel; active?: boolean;
}) {
  const languageName = languageNames[language];
  const [state, setState] = useState<ConversationState>({ busy: false, error: '', notice: '', exchanges: [] });
  const conversation = useRef<Conversation | null>(null);
  if (!conversation.current) conversation.current = new Conversation(setState);
  const practice = conversation.current;
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? '');
  const [level, setLevel] = useState<PracticeContext['level'] | null>(null);
  const [text, setText] = useState('');
  const [englishHelp, setEnglishHelp] = useState(false);
  const [recordingActive, setRecordingActive] = useState(false);
  const recordingGuard = useRef(false);
  const recording = useRef<RecordInputHandle | null>(null);
  const selected = lessons.find(lesson => lesson.id === lessonId) ?? lessons[0];
  const filtered = useMemo(() => {
    const search = normalizeSearch(query);
    return search ? lessons.filter(lesson => normalizeSearch(`${lesson.title} ${lesson.topic} ${lesson.role} ${lesson.level}`).includes(search)) : lessons;
  }, [lessons, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / 5));
  const visiblePage = Math.min(page, pages - 1);
  const usedTurns = state.exchanges.at(-1)?.response.usedTurns ?? 0;
  const limit = state.session?.maxTurns ?? state.status?.maxTurns ?? 8;
  const atLimit = usedTurns >= limit || !!state.usage && state.usage.usedToday >= state.usage.dailyLimit;
  const retryMatches = !!state.failed && state.failed.text === text.trim() && state.failed.englishHelp === englishHelp;

  useEffect(() => {
    if (active) void practice.check();
    else { practice.clear(); setText(''); }
    return () => { practice.clear(false); audio.stop(); };
  }, [active, practice]);
  useEffect(() => { if (state.exchanges.length) setText(''); }, [state.exchanges.length]);
  function stop() { recording.current?.clear(); recordingGuard.current = false; setRecordingActive(false); practice.clear(); setText(''); setEnglishHelp(false); audio.stop(); }

  return <View testID={`${languageName.toLowerCase()}-practice`} style={[t.page, layout.conversation]}>
    <View style={t.panelHeader}><View style={[s.row, { flexShrink: 1, minWidth: 0, flexWrap: 'nowrap' }]}><View style={layout.icon}><Icon name="mic" color={colors.primary} size={22} /></View><View style={[t.stack, { flexShrink: 1 }]}><Text accessibilityRole="header" style={s.heading}>{languageName} conversation</Text><Text style={s.muted}>Online conversation</Text></View></View><Badge>Optional AI practice</Badge></View>
    <Text style={s.body}>Try a short everyday conversation. {languageName} replies, English meanings and helpful feedback stay visible.</Text>
    <View style={[t.inset, layout.serviceNotice]}>
      <Text style={t.detail}>Sending a message or transcribing a recording shares it with OpenAI and may use paid API credits. Your conversation clears when you stop or leave. Only phrases you save stay in your notebook.</Text>
    </View>
    {!state.session && <View style={t.board}>
      <View style={t.main}>
      <Text style={s.eyebrow}>Choose a situation</Text>
      <TextInput accessibilityLabel="Search conversation lessons" placeholder="Search lesson, topic or role" value={query} onChangeText={value => { setQuery(value); setPage(0); }} editable={!state.busy} style={s.input} />
      {!filtered.length ? <Text style={s.body}>No lessons match. Try a broader search.</Text> : <>
        <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: 300 }} contentContainerStyle={{ gap: 8, padding: 4 }}>
          {filtered.slice(visiblePage * 5, visiblePage * 5 + 5).map(lesson => <SituationChoice key={lesson.id} lesson={lesson} selected={selected?.id === lesson.id} disabled={state.busy}
            onPress={() => { setLessonId(lesson.id); setLevel(null); }} />)}
        </ScrollView>
        {pages > 1 && <View style={s.row}><Button compact icon="arrow-left" disabled={state.busy || visiblePage === 0} onPress={() => setPage(visiblePage - 1)}>Previous situations</Button><Text style={s.muted}>{visiblePage + 1} / {pages}</Text><Button compact trailingIcon="arrow-right" disabled={state.busy || visiblePage === pages - 1} onPress={() => setPage(visiblePage + 1)}>More situations</Button></View>}
      </>}
      </View>
      <View style={[t.side, t.inset, { backgroundColor: colors.soft }]}>
      <Text style={t.sectionTitle}>Your situation</Text>
      {selected && <View style={t.stack}><Text style={s.body}>Topic: {selected.topic}</Text><Text style={s.body}>Your role: {selected.role}</Text><Text style={s.muted}>Selected lesson: {selected.title}</Text></View>}
      <Text style={s.eyebrow}>Conversation level</Text>
      <View style={s.row}>{languageLevels(language).map(choice => <Button key={choice} selected={(level ?? selected?.level) === choice} disabled={state.busy} onPress={() => setLevel(choice)}>{choice === 'foundation' ? 'Foundations' : choice}</Button>)}</View>
      {!lessons.length && <Text style={s.body}>Choose a conversation after lessons finish loading. Ordinary downloaded lessons remain available.</Text>}
      {state.status?.available === false && <View style={s.notice}><Text style={s.body}>AI practice is not configured. You can keep using scripted speaking and ordinary lessons. Check availability again when your local AI service is ready.</Text></View>}
      <View style={s.row}><Button primary icon="mic" disabled={!active || state.busy || !selected || state.status?.available !== true || atLimit}
        onPress={() => { if (selected) void practice.start({ topic: selected.topic, role: selected.role, level: level ?? selected.level, language }); }}>Start AI conversation</Button>
        <Button icon="review" disabled={!active || state.busy} onPress={() => void practice.check()}>Check AI availability</Button></View>
      </View>
    </View>}
    {state.session && <>
      <View style={t.panelHeader}><View style={s.row}><Icon name="mic" size={22} /><Badge>{usedTurns} / {limit} turns</Badge></View><Button compact onPress={stop}>Stop conversation</Button></View>
      {!state.exchanges.length && <View style={[s.notice, { backgroundColor: colors.green }]}><Text style={s.body}>Ready when you are. Write a greeting or a sentence for your situation, then send it. You can ask for English help.</Text></View>}
      {state.exchanges.map(exchange => <View key={exchange.request.requestId} style={{ gap: 14 }}>
        <View style={[t.inset, { alignSelf: 'flex-end', width: '92%', backgroundColor: colors.sand }]}><Text style={s.eyebrow}>You{exchange.request.englishHelp ? ' · English help requested' : ''}</Text><Text style={s.body}>{exchange.request.text}</Text></View>
        <View style={[t.inset, { alignSelf: 'flex-start', width: '100%', backgroundColor: colors.brandTint }]}>
          <Text style={s.eyebrow}>AI conversation partner</Text>
          <Speak text={exchange.response.reply.target} language={language} deviceOnly wordStyle={[s.heading, { fontWeight: '500' }]} />
          <View style={t.stack}><Text style={t.label}>English meaning</Text><Text style={s.body}>{exchange.response.reply.english}</Text></View>
          {!!exchange.response.reply.feedback && <View style={t.stack}><Text style={t.label}>A helpful note</Text><Text style={s.body}>{exchange.response.reply.feedback}</Text></View>}
          {exchange.response.reply.phrase && <SuggestedPhrase phrase={exchange.response.reply.phrase} id={`ai.${exchange.request.sessionId}.${exchange.request.requestId}`} language={language} model={model} />}
        </View>
      </View>)}
      {atLimit && <Text accessibilityLiveRegion="polite" style={s.body}>You have reached a practice limit. Your replies remain here until you stop or leave. Ordinary lessons are still available.</Text>}
      <View style={layout.composer}>
      <Text accessibilityRole="header" style={t.sectionTitle}>Your next message</Text>
      <TextInput accessibilityLabel={`Your ${languageName} message`} placeholder="Write a message" value={text} onChangeText={value => { if (!recordingGuard.current) setText(value); }} maxLength={1000} multiline editable={!state.busy && !recordingActive && !atLimit} style={[s.input, { minHeight: 100, textAlignVertical: 'top' }]} />
      {recordingActive && <Text accessibilityLiveRegion="polite" style={s.muted}>Message editing and sending are paused during recording or transcription. Stop recording or discard to return to typing; transcription fills this editable message when ready.</Text>}
      <Text style={s.muted}>{text.length} / 1000 characters. English is welcome when you need help.</Text>
      <View style={s.row}><Button selected={englishHelp} disabled={state.busy || atLimit} onPress={() => setEnglishHelp(!englishHelp)} label={`English help ${englishHelp ? 'on' : 'off'}`}>English help: {englishHelp ? 'on' : 'off'}</Button>
        <Button primary trailingIcon="arrow-right" disabled={state.busy || recordingActive || atLimit || !text.trim() || retryMatches} onPress={() => { if (!recordingGuard.current) void practice.send(text, englishHelp); }}>Send message</Button>
        {retryMatches && <Button primary icon="review" disabled={state.busy || recordingActive} onPress={() => { if (!recordingGuard.current) void practice.retry(); }}>Retry message</Button>}
      </View>
      {!!state.failed && <Text style={s.muted}>Retry keeps the same request ID to avoid duplicate processing. Editing the text or help setting creates a new request only when you press Send message.</Text>}
      <RecordInput ref={recording} sessionId={state.session.sessionId} languageName={languageName} available={state.status?.transcriptionAvailable === true} disabled={state.busy || atLimit}
        onBusy={busy => { recordingGuard.current = busy; setRecordingActive(busy); }}
        onTranscribed={result => { setText(result.text); practice.reportUsage(result.usage); }} />
      </View>
    </>}
    {state.busy && <View style={s.row}><ActivityIndicator color={colors.ink} /><Text accessibilityLiveRegion="polite" style={s.body}>{state.session ? 'Waiting for the AI reply…' : 'Connecting to local practice…'}</Text>{!state.session && <Button onPress={stop}>Cancel connection</Button>}</View>}
    {!!state.error && <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{state.error}</Text></View>}
    {!!state.notice && <Text accessibilityLiveRegion="polite" style={s.muted}>{state.notice}</Text>}
    {state.usage && <Text style={s.muted}>Local daily attempts: {state.usage.usedToday} / {state.usage.dailyLimit}. Reported conversation tokens: {state.usage.inputTokens} input, {state.usage.outputTokens} output. Transcription tokens are not included. Failed attempts can count; this is not a billing total. The local daily allowance resets when the server restarts.</Text>}
    <Disclosure title="Conversation privacy & recording">
      <Text style={s.muted}>Send message or Retry message sends your text, selected situation and conversation context through the local server to OpenAI. Transcribe recording or Retry transcription separately sends your local microphone clip. These explicit actions may use paid API credits.</Text>
      <Text style={s.muted}>SmartLingo keeps this conversation in memory only and clears it when you stop, leave Speaking or reload. Only phrases you explicitly save stay in your notebook. OpenAI processes sent text under your API account settings. Avoid private information.</Text>
      <Text style={s.muted}>Starting, checking availability and recording locally use no AI credits. Local clips are cleared after successful transcription or when you discard, stop, leave or reload. A failed transcription keeps the clip temporarily for an explicit retry. Replay uses your device voice.</Text>
    </Disclosure>
    <Text style={s.muted}>AI suggestions can be mistaken. This is supported practice, not a proficiency assessment.</Text>
  </View>;
}

const layout = StyleSheet.create({
  conversation: { width: '100%', maxWidth: 1120, minWidth: 0, alignSelf: 'center', marginTop: designTokens.space.lg, padding: designTokens.space.xl,
    borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, backgroundColor: colors.card, boxShadow: designTokens.shadow.card },
  icon: { width: 44, height: 44, borderRadius: designTokens.radius.md, backgroundColor: colors.brandTint, justifyContent: 'center', alignItems: 'center' },
  composer: { gap: 18, borderTopWidth: 1, borderColor: colors.line, paddingTop: 24, minWidth: 0 },
  situation: { padding: 14, minHeight: 72, borderRadius: designTokens.radius.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 12, minWidth: 0 },
  serviceNotice: { backgroundColor: colors.goldTint, borderLeftWidth: 3, borderColor: colors.yellow },
});

function SituationChoice({ lesson, selected, disabled, onPress }: { lesson: Lesson; selected: boolean; disabled: boolean; onPress(): void }) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={`Use ${lesson.title}, ${lesson.topic}, ${lesson.role}, ${lesson.level}`}
    accessibilityState={{ selected, disabled }} aria-selected={selected} aria-disabled={disabled} disabled={disabled} onPress={onPress}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
    style={({ pressed }) => [layout.situation, hovered && !disabled && s.buttonHover, selected && { backgroundColor: colors.brandTint, borderColor: colors.primary }, focused && !disabled && s.buttonFocus,
      { opacity: disabled ? designTokens.opacity.disabled : pressed ? designTokens.opacity.pressed : 1 }]}>
    <View style={{ flex: 1, minWidth: 0, gap: 4 }}><Text style={[s.body, { fontWeight: '600' }]}>{lesson.title}</Text><Text style={t.detail}>{lesson.topic} · {lesson.role} · {lesson.level === 'foundation' ? 'Foundations' : lesson.level}</Text></View>
    {selected && <Icon name="check" size={20} color={colors.primary} />}
  </Pressable>;
}

function SuggestedPhrase({ phrase, id, language, model }: { phrase: NonNullable<TargetPracticeReply['phrase']>; id: string; language: TargetLanguage; model: LearningModel }) {
  const [saved, setSaved] = useState(false);
  const saving = useRef(false);
  const captured = saved || model.notebook.some(entry => entry.id === id);
  function save() {
    if (saving.current || model.blocked || captured) return;
    saving.current = true;
    model.captureEntry({ id, sourceEntryId: id, language, target: phrase.target, meaning: phrase.meaning, example: '', updatedAt: new Date().toISOString() }, () => { saving.current = false; setSaved(true); });
  }
  useEffect(() => { if (!model.busy) saving.current = false; }, [model.busy]);
  return <View style={{ gap: 8 }}><View style={s.divider} /><Text style={s.eyebrow}>Suggested phrase</Text><Speak text={phrase.target} language={language} deviceOnly label={`Listen to suggested phrase ${phrase.target}`} wordStyle={s.body} /><Text style={s.body}>{phrase.meaning}</Text>
    <View style={{ alignItems: 'flex-start' }}><Button icon="bookmark" disabled={model.blocked || captured} onPress={save}>Save suggested phrase</Button></View>
    {captured && <Text accessibilityLiveRegion="polite" style={s.muted}>Saved to your notebook. You can edit it there.</Text>}
    {!!model.saveError && <><Text accessibilityRole="alert" style={s.body}>{model.saveError}</Text><Button disabled={model.busy} onPress={model.retry}>Retry notebook save</Button></>}
    {!!model.loadError && <Text style={s.muted}>Notebook unavailable: {model.loadError}</Text>}
  </View>;
}
