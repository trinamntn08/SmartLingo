import { useId, useLayoutEffect, useMemo, useRef, useState, type ComponentRef, type RefObject } from 'react';
import type { TargetLanguage } from '@smartlingo/domain';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useVisitState } from '../app/WebNavigation';
import { audio, playListeningRecording } from '../audio';
import { Button } from '../ui/controls';
import { Icon } from '../ui/Icon';
import { PracticeFeedback } from '../ui/PracticeFeedback';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';
import type { ListeningQuestion } from './comprehension';
import { buildFrenchListeningCards } from './frenchListeningCards';
import { ListeningWordCards } from './ListeningWordCards';

type PlayRef = RefObject<ComponentRef<typeof Pressable> | null>;

interface Attempt {
  selected: number | null;
  selectedCards: readonly number[];
  checked: boolean;
  transcriptOverride: boolean | null;
  usedTranscript: boolean;
  played: boolean;
}

const emptyAttempt: Attempt = { selected: null, selectedCards: [], checked: false, transcriptOverride: null, usedTranscript: false, played: false };

interface QuestionContinuation {
  label: string;
  skipLabel: string;
  href?: string;
  onPress: () => void;
  disabled?: boolean;
}

export function ListeningQuestionPlayer({ question, revision, position, total, active = true, playRef, compact,
  onPrevious, onNext, continuation }: {
  question: ListeningQuestion; revision: number; compact: boolean; active?: boolean; playRef?: PlayRef;
  position?: number; total?: number; onPrevious?: () => void; onNext?: () => void; continuation?: QuestionContinuation;
}) {
  // A changed recording, prompt or answer set needs a clean attempt.
  const attemptKey = JSON.stringify(['listening-attempt', question.id, revision, question.sentence, question.reading,
    question.prompt, question.meaning, question.choices, question.correctIndex, question.recording?.url, question.responseMode]);
  const [attempt, setAttempt] = useVisitState(attemptKey, emptyAttempt);
  const { selected, selectedCards, checked, transcriptOverride, usedTranscript, played } = attempt;
  const embedded = position === undefined || total === undefined;
  const useWordCards = embedded && !question.recording && question.responseMode !== 'choose-detail' && question.language === 'fr-FR';
  const cards = useMemo(() => useWordCards ? buildFrenchListeningCards(question.sentence) : [],
    [useWordCards, question.sentence]);
  const wordCards = cards.length > 1;
  const orderedCards = useMemo(() => [...cards].sort((left, right) => left.position - right.position), [cards]);
  const ready = wordCards ? selectedCards.length === cards.length : selected !== null;
  const isCorrect = wordCards ? ready && selectedCards.every((index, position) => cards[index]?.text === orderedCards[position]?.text)
    : selected === question.correctIndex;
  const passed = checked && (!wordCards || isCorrect);
  const transcriptVisible = transcriptOverride ?? passed;
  const [playing, setPlaying] = useState(false);
  const [playFocused, setPlayFocused] = useState(false);
  const [transcriptFocused, setTranscriptFocused] = useState(false);
  const [error, setError] = useState('');
  const localPlayRef = useRef<ComponentRef<typeof Pressable>>(null);
  const playerRef = playRef ?? localPlayRef;
  const request = useRef<symbol | null>(null);
  const focusFeedback = useRef(false);
  const transcriptId = useId();
  const feedbackId = useId();

  useLayoutEffect(() => {
    setPlaying(false);
    setError('');
    return () => {
      if (!request.current) return;
      request.current = null;
      audio.stop();
    };
  }, [active, attemptKey]);

  useLayoutEffect(() => {
    if (!checked || !focusFeedback.current || Platform.OS !== 'web') return;
    focusFeedback.current = false;
    const feedback = document.getElementById(feedbackId);
    if (feedback) {
      feedback.tabIndex = -1;
      feedback.focus();
    }
  }, [checked, feedbackId]);

  function stop() {
    if (!request.current) return;
    request.current = null;
    audio.stop();
    setPlaying(false);
  }

  async function play() {
    if (!active) return;
    if (request.current) { stop(); return; }
    const current = Symbol();
    request.current = current;
    setError('');
    setPlaying(true);
    setAttempt(previous => ({ ...previous, played: true }));
    try {
      if (question.recording) await playListeningRecording(question.recording.url);
      else await audio.speak(question.sentence, question.language as TargetLanguage);
    }
    catch {
      if (current !== request.current) return;
      setError('Audio could not play. Try again or use the transcript.');
      setAttempt(previous => ({ ...previous, transcriptOverride: true, usedTranscript: previous.usedTranscript || !passed }));
    }
    finally {
      if (current === request.current) {
        request.current = null;
        setPlaying(false);
      }
    }
  }

  function checkAnswer() {
    stop();
    focusFeedback.current = true;
    setAttempt(previous => ({
      ...previous, checked: true, transcriptOverride: embedded && (!wordCards || isCorrect) ? null : previous.transcriptOverride,
    }));
  }

  function toggleCard(index: number) {
    setAttempt(previous => ({ ...previous, checked: false, selectedCards: previous.selectedCards.includes(index)
      ? previous.selectedCards.filter(card => card !== index) : [...previous.selectedCards, index] }));
  }

  function tryAgain() {
    stop();
    // Embedded feedback reveals the transcript, so a retry follows that support.
    setAttempt(previous => ({ ...previous, selected: null, checked: false, transcriptOverride: null, usedTranscript: true }));
    playerRef.current?.focus();
  }

  const audioLabel = question.recording ? 'voicemail' : 'sentence';
  const playLabel = playing ? 'Stop audio' : `${played ? 'Replay' : 'Play'} ${audioLabel}`;
  const canRetry = embedded && !wordCards && checked && !isCorrect;
  const answer = question.choices[question.correctIndex];
  const matchesTranslation = answer === question.meaning;
  const feedbackTitle = wordCards ? isCorrect ? 'That’s what you heard.' : 'Try a different order.' : matchesTranslation
    ? isCorrect ? 'That’s the meaning.' : 'Here’s the meaning.'
    : isCorrect ? 'That’s right.' : 'Here’s the answer.';
  const next: QuestionContinuation | undefined = continuation ?? (onNext ? {
    label: 'Next sentence', skipLabel: 'Skip sentence', onPress: onNext,
  } : undefined);
  const languageProps = Platform.OS === 'web' ? { lang: question.language } : { accessibilityLanguage: question.language };

  return <View testID="listening-question-player" style={[s.card, layout.exercise]}>
    <View style={[layout.player, compact && layout.playerCompact, embedded && layout.embeddedPlayer,
      embedded && compact && layout.embeddedPlayerCompact]}>
      <Text style={s.eyebrow}>{wordCards ? 'Listen and build' : 'Listen and choose'}</Text>
      {!embedded && <View style={layout.progress}>
        <Text style={[s.eyebrow, layout.progressText]} accessibilityLiveRegion="polite">Sentence {position} of {total}</Text>
        <View aria-hidden style={layout.progressTrack}><View style={[layout.progressFill, { width: `${position / total * 100}%` }]} /></View>
      </View>}
      <View style={[layout.playerActions, embedded && layout.embeddedPlayerActions]}>
        <Pressable ref={playerRef} accessibilityRole="button" accessibilityLabel={playLabel}
          onPress={() => void play()} onFocus={() => setPlayFocused(true)} onBlur={() => setPlayFocused(false)}
          style={({ pressed }) => [layout.play, embedded && layout.embeddedPlay, playFocused && layout.focus, pressed && layout.pressed]}>
          <Icon name={playing ? 'stop' : 'speaker'} size={18} color={colors.onPrimary} />
          <Text style={[s.buttonText, layout.playText, embedded && layout.embeddedPlayText,
            embedded && compact && layout.embeddedPlayTextCompact]}>{playLabel}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: transcriptVisible }} aria-expanded={transcriptVisible}
          aria-controls={transcriptVisible ? transcriptId : undefined} onPress={() => setAttempt(previous => ({
            ...previous, transcriptOverride: !transcriptVisible, usedTranscript: previous.usedTranscript || (!transcriptVisible && !passed),
          }))} onFocus={() => setTranscriptFocused(true)} onBlur={() => setTranscriptFocused(false)}
          style={({ pressed }) => [layout.transcriptAction, transcriptFocused && layout.focus, pressed && layout.pressed]}>
          <Text style={[s.buttonText, layout.transcriptActionText]}>{transcriptVisible ? 'Hide transcript' : 'Show transcript'}</Text>
        </Pressable>
      </View>
    </View>
    <View style={[layout.answers, compact && layout.answersCompact]}>
      {question.recording && <Text style={s.muted}>{question.recording.credit}</Text>}
      {!!error && <Text accessibilityRole="alert" style={[s.muted, layout.error]}>{error}</Text>}
      {transcriptVisible && <View nativeID={transcriptId} testID="listening-transcript" style={layout.transcript}>
        <Text style={s.eyebrow}>Transcript</Text>
        <Text {...languageProps} style={[s.body, layout.transcriptSentence]}>{question.sentence}</Text>
        {!!question.reading && <Text {...languageProps} style={s.muted}>{question.reading}</Text>}
        {question.recording && <Text style={s.body}>{question.meaning}</Text>}
      </View>}
      {wordCards && !passed && <ListeningWordCards cards={cards} selected={selectedCards} onToggle={toggleCard} />}
      {!wordCards && <View style={layout.question}>
        <Text accessibilityRole="header" aria-level={embedded ? 3 : undefined} style={[s.heading, layout.questionTitle]}>
          {question.prompt ?? 'What does the sentence mean?'}
        </Text>
        <View style={layout.choices}>{question.choices.map((choice, index) => <ListeningChoiceRow key={choice} label={choice} selected={selected === index}
          disabled={checked} correct={checked && index === question.correctIndex} incorrect={checked && selected === index && !isCorrect}
          onPress={() => setAttempt(previous => ({ ...previous, selected: index }))} />)}</View>
      </View>}
      {checked && <PracticeFeedback testID="listening-feedback" nativeID={feedbackId} tone={isCorrect ? 'success' : 'correction'} title={feedbackTitle}
        target={!wordCards ? answer : undefined}>
        {wordCards ? <>
          <Text style={s.body}>{isCorrect ? question.meaning : 'Replay the sentence or tap a card to move it back.'}</Text>
          {isCorrect && usedTranscript && <Text style={s.muted}>You used transcript support for this sentence.</Text>}
        </> : <>
          {question.feedback && <Text style={s.body}>{question.feedback}</Text>}
          {!matchesTranslation && !question.recording && <Text style={s.muted}>{question.meaning}</Text>}
          {!question.recording && <Text style={s.muted}>{usedTranscript ? 'You used transcript support for this sentence.' : played
            ? 'Replay and compare the sentence with its meaning.' : embedded
              ? 'Replay the sentence and listen for the answer.' : 'Try listening before answering the next sentence.'}</Text>}
        </>}
      </PracticeFeedback>}
      {(!passed || next || canRetry) && <View style={[layout.footer, embedded && layout.embeddedFooter]}>
        {onNext && <Button compact={compact} quiet label="Previous sentence" disabled={!onPrevious}
          onPress={() => { stop(); onPrevious?.(); }}>{compact ? 'Previous' : 'Previous sentence'}</Button>}
        <View style={layout.answerActions}>
          {canRetry && <Button compact={compact} quiet onPress={tryAgain}>Try again</Button>}
          {wordCards && !passed && selectedCards.length > 0 && <Button compact={compact} quiet
            onPress={() => setAttempt(previous => ({ ...previous, selectedCards: [], checked: false }))}>Clear</Button>}
          {next && <Button compact={compact} quiet={!passed} primary={passed} label={passed ? undefined : next.skipLabel}
            trailingIcon={passed ? 'arrow-right' : undefined} href={next.href} disabled={next.disabled}
            onPress={() => { stop(); next.onPress(); }}>
            {passed ? next.label : compact && !continuation ? 'Skip' : next.skipLabel}
          </Button>}
          {!passed && <Button compact={compact} primary disabled={!ready || checked} onPress={checkAnswer}>Check answer</Button>}
        </View>
      </View>}
    </View>
  </View>;
}

export function ListeningChoiceRow({ label, detail, selected, correct = false, incorrect = false, disabled = false, leading = 'indicator', onPress }: {
  label: string; detail?: string; selected: boolean; correct?: boolean; incorrect?: boolean; disabled?: boolean; leading?: 'indicator' | 'none'; onPress: () => void;
}) {
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected, disabled }}
    aria-pressed={selected} disabled={disabled} onPress={onPress} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    style={({ pressed }) => [layout.choice, selected && layout.choiceSelected, correct && layout.choiceCorrect,
      incorrect && layout.choiceOther, !disabled && pressed && layout.pressed, focused && layout.focus]}>
    {leading === 'indicator' && <View aria-hidden style={[layout.indicator, selected && layout.indicatorSelected,
      correct && layout.indicatorCorrect, incorrect && layout.indicatorOther]}>
      {correct ? <Icon name="check" size={14} color={colors.success} /> : incorrect ? <Icon name="close" size={14} color={colors.danger} /> : selected && <View style={layout.indicatorDot} />}
    </View>}
    <View style={layout.choiceCopy}>
      <Text style={[s.body, layout.choiceText]}>{label}</Text>
      {!!detail && <Text style={s.muted}>{detail}</Text>}
    </View>
    {leading === 'none' && <Icon name={selected ? 'check' : 'chevron'} size={18} color={colors.primary} />}
  </Pressable>;
}

const layout = StyleSheet.create({
  exercise: { padding: 0, gap: 0, minWidth: 0 },
  player: { backgroundColor: colors.brandTint, borderColor: colors.brandBorder, borderBottomWidth: 1,
    borderTopLeftRadius: tokens.radius.card - 1, borderTopRightRadius: tokens.radius.card - 1, padding: 20, gap: 16 },
  playerCompact: { padding: 16, gap: 12 },
  embeddedPlayer: { paddingHorizontal: 20, paddingVertical: 16 },
  embeddedPlayerCompact: { paddingHorizontal: 16 },
  progress: { alignSelf: 'stretch', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  progressText: { color: colors.muted, fontVariant: ['tabular-nums'] },
  progressTrack: { height: 4, flexGrow: 1, flexBasis: 80, backgroundColor: colors.brandBorder, borderRadius: 4 },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
  playerActions: { ...s.row, gap: 8 },
  embeddedPlayerActions: { justifyContent: 'space-between' },
  play: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center',
    minHeight: tokens.control.buttonHeight, minWidth: tokens.control.minimumTarget, maxWidth: '100%', flexShrink: 1, paddingHorizontal: 16, paddingVertical: 12, gap: 8, borderRadius: tokens.radius.input, backgroundColor: colors.primary },
  playText: { fontWeight: '600', color: colors.onPrimary, minWidth: 0, flexShrink: 1 },
  embeddedPlay: { minHeight: tokens.control.minimumTarget, paddingHorizontal: 12 },
  embeddedPlayText: { fontSize: 16 },
  embeddedPlayTextCompact: { fontSize: 16 },
  transcriptAction: { minHeight: tokens.control.minimumTarget, maxWidth: '100%', flexShrink: 1, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 8, borderRadius: tokens.radius.input },
  transcriptActionText: { color: colors.primary, fontSize: 16, textDecorationLine: 'underline' },
  answers: { padding: 24, gap: 16, minWidth: 0 },
  answersCompact: { padding: 16, gap: 16 },
  error: { color: colors.danger },
  transcript: { padding: 16, borderLeftWidth: 3, borderColor: colors.brandBorder, borderRadius: tokens.radius.sm, backgroundColor: colors.paper, gap: 8 },
  transcriptSentence: { fontWeight: '500', fontSize: 22, lineHeight: 32 },
  question: { gap: 12 },
  questionTitle: { fontSize: 22, lineHeight: 30 },
  choices: { gap: 8 },
  choice: { minHeight: 48, borderRadius: tokens.radius.input, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card,
    flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 12, gap: 12, minWidth: 0 },
  choiceCopy: { flex: 1, minWidth: 0 },
  choiceText: { fontSize: 16, lineHeight: 24, fontWeight: '500' },
  choiceSelected: { borderColor: colors.accent, backgroundColor: colors.brandTint },
  choiceCorrect: { borderColor: colors.successBorder, backgroundColor: colors.green },
  choiceOther: { borderColor: colors.errorBorder, backgroundColor: colors.softDanger },
  indicator: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: colors.inputBorder,
    justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  indicatorSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  indicatorCorrect: { borderColor: colors.success, backgroundColor: colors.green },
  indicatorOther: { borderColor: colors.danger, backgroundColor: colors.softDanger },
  indicatorDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.onPrimary },
  footer: { ...s.row, justifyContent: 'space-between', gap: 8, paddingTop: 16, borderTopWidth: 1, borderColor: colors.line },
  embeddedFooter: { justifyContent: 'flex-end' },
  answerActions: { ...s.row, justifyContent: 'flex-end', gap: 8, minWidth: 0, maxWidth: '100%', flexShrink: 1 },
  focus: { outlineColor: colors.focusRing, outlineWidth: tokens.focus.outlineWidth, outlineStyle: 'solid', outlineOffset: 2 },
  pressed: { opacity: tokens.opacity.pressed },
});
