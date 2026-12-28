import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { completedLessonPracticeIds, lessonProgress, type LessonPracticeResult, type LessonPracticeTask, type LearningEvent, type Lesson, type LessonPracticeSet, asTargetLanguage } from '@smartlingo/domain';
import { getLearnerGrammar, getLessonPractice, type LearnerGrammarNote } from '@smartlingo/content';
import { Button } from './controls';
import { colors, designTokens as tokens, styles as s } from './theme';
import type { LessonLearning } from './learningCapabilities';
import { LessonConversation, LessonWords } from './LessonStudy';
import { GrammarNote } from './GrammarNote';
import { PictureActivity, SentenceActivity } from './LessonPractice';
import { ListeningQuestionPlayer } from '../listening/ListeningQuestionPlayer';
import { buildLessonListeningQuestion } from '../listening/lessonQuestions';
import type { ListeningQuestion } from '../listening/comprehension';
import { ContextImage } from './ContextImage';
import type { ContextPhoto } from './contextPhotos';
import { getLessonDialoguePhoto } from './dialoguePhotos';
import { routePress } from './routePress';
import { learnerScrollKey, useNavigation, useVisitState } from '../app/WebNavigation';
import { SupplementaryPractice } from './SupplementaryPractice';
import { lessonStages, routeHref, topicRouteKey, type LessonStage } from '../app/routes';

function resumeStage(wordsStudied: boolean, progress: ReturnType<typeof lessonProgress>): LessonStage {
  return progress.completed || (wordsStudied && progress.pictureDone) ? 'sentence' : 'dialogue';
}

const focusStageKey = 'lesson.focus-stage';

interface LessonSequence {
  position: number;
  total: number;
  previous?: Lesson;
  next?: Lesson;
  unfinished?: Lesson;
  open: (lesson: Lesson, stage?: LessonStage) => void;
}

interface LessonLink {
  title: string;
  href: string;
  onOpen: () => void;
}

interface CourseLessonSession {
  stage: LessonStage;
  progress: { wordsStudied: boolean; pictureDone: boolean; sentenceDone: boolean; completed: boolean };
  exitHref: string;
  disabled: boolean;
  browseOnly: boolean;
  stageHref: (step: LessonStage) => string;
  changeStage: (step: LessonStage, snapshot: Record<string, unknown>) => void;
  studyDialogue: (snapshot: Record<string, unknown>) => void;
  studyWords: (snapshot: Record<string, unknown>) => void;
  record: (activity: LearningEvent['activity'], itemId: string, result: LearningEvent['result'], hints: number, after?: () => void) => void;
  nextLesson?: LessonLink;
  dialoguePhoto?: ContextPhoto;
  listeningQuestion?: ListeningQuestion;
  practice?: LessonPracticeSet;
  practiceCompletedIds?: readonly string[];
  onPracticeResult?: (task: LessonPracticeTask, result: LessonPracticeResult, assisted: boolean) => void;
}

export function LessonScreen({ lesson, model, onExit, studyDayHref, sequence, routed = false, courseSession, timeEstimate, grammarNote }: {
  lesson: Lesson; model: LessonLearning; onExit: () => void; studyDayHref?: string; sequence?: LessonSequence; routed?: boolean;
  courseSession?: CourseLessonSession;
  timeEstimate?: string;
  grammarNote?: LearnerGrammarNote;
}) {
  const { route, navigate, read } = useNavigation();
  const [focusRoutedStage, setFocusRoutedStage] = useVisitState<LessonStage | null>(focusStageKey, null);
  const topicProgress = useMemo(() => lessonProgress(lesson, model.events), [lesson, model.events]);
  const progress = courseSession?.progress ?? topicProgress;
  const studiedWords = courseSession ? (courseSession.progress.wordsStudied ? lesson.vocabulary.length : 0)
    : lesson.vocabulary.filter(entry => topicProgress.viewedIds.has(entry.id)).length;
  const wordsStudied = studiedWords === lesson.vocabulary.length;
  const topicPractice = useMemo(() => getLessonPractice(lesson), [lesson]);
  const practical = courseSession?.practice ?? topicPractice;
  const topicPracticeIds = useMemo(() => completedLessonPracticeIds(lesson, model.events, topicPractice),
    [lesson, model.events, topicPractice]);
  const completedPracticeIds = courseSession?.practiceCompletedIds ?? topicPracticeIds;
  // The six scene questions are part of the topic itself. Guided and legacy
  // supplementary tasks continue to have independent progress.
  const quizTasks = !courseSession && lesson.exercises && practical ? practical.tasks : [];
  const quizDone = quizTasks.every(task => completedPracticeIds.includes(task.id));
  const recordedItems = studiedWords + Number(progress.pictureDone) + Number(progress.sentenceDone)
    + (quizTasks.length ? completedPracticeIds.length : 0);
  const resume = resumeStage(wordsStudied, topicProgress);
  const [localStage, setLocalStage] = useState(resume);
  const [returnAfterCompletion, setReturnAfterCompletion] = useState(false);
  const lessonRoute = routed && route.kind === 'lesson' && route.lessonId === lesson.id && route.language === lesson.language ? route : undefined;
  const stage = courseSession?.stage ?? (lessonRoute ? lessonRoute.stage ?? resume : localStage);
  const usesVisitState = !!lessonRoute || !!courseSession;
  const titleId = useId();
  const headingId = useId();
  const focusLocalStage = useRef<LessonStage | null>(null);
  const restoringScroll = useRef(Number(read(learnerScrollKey) ?? 0) > 0);
  const compact = useWindowDimensions().width < tokens.layout.compactBreakpoint;
  const compactCourse = compact && !!courseSession;
  const lessonStatus = lesson.status === 'draft' ? 'Draft' : 'Published';
  const lessonMeta = compact ? `${lesson.level} · ${lessonStatus}` : `${lesson.level} · ${lesson.topic} · ${lessonStatus}`;
  const meaningMatch = lesson.pictureActivity.mode === 'meaning';
  const courseListeningQuestion = courseSession?.listeningQuestion;
  const listeningQuestion = useMemo(() => courseListeningQuestion ?? buildLessonListeningQuestion(lesson), [lesson, courseListeningQuestion]);
  const afterGrammar = listeningQuestion ? 'listening' : 'picture';
  const { heading } = stageLabels(stage, meaningMatch);
  const scene = stage === 'dialogue' ? courseSession?.dialoguePhoto ?? getLessonDialoguePhoto(lesson) : undefined;
  const canComplete = wordsStudied && progress.pictureDone && !progress.completed;
  const skipStudiedPhrases = wordsStudied && !courseSession;
  const exitBlocked = model.busy || !!model.saveError || !!courseSession?.disabled;
  const browseOnly = courseSession?.browseOnly ?? !!model.loadError;
  const exerciseBlocked = courseSession ? exitBlocked || browseOnly : model.blocked;
  const returnFocus = routed || !!courseSession;

  useEffect(() => {
    if (lessonRoute && !lessonRoute.stage && !model.loading) navigate({ ...lessonRoute, stage }, { replace: true });
  }, [lessonRoute, model.loading, navigate, stage]);

  useEffect(() => {
    if (!returnAfterCompletion || exitBlocked) return;
    setReturnAfterCompletion(false);
    onExit();
  }, [exitBlocked, onExit, returnAfterCompletion]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    // The parent restores its scroll in a layout effect. Focus only after an
    // explicit step action, without scrolling revisited history entries.
    if (usesVisitState) {
      if (focusRoutedStage !== stage) return;
      setFocusRoutedStage(null);
    } else {
      if (focusLocalStage.current !== stage) return;
      focusLocalStage.current = null;
    }
    const headingElement = document.getElementById(headingId);
    if (!headingElement) return;
    headingElement.tabIndex = -1;
    headingElement.focus({ preventScroll: true });
    headingElement.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [headingId, stage, usesVisitState, focusRoutedStage, setFocusRoutedStage]);

  useLayoutEffect(() => {
    if (!returnFocus || Platform.OS !== 'web' || restoringScroll.current) return;
    const title = document.getElementById(titleId);
    if (!title) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }, [returnFocus, titleId]);

  function setStage(next: LessonStage, afterSave = false) {
    if (next === stage) return;
    const snapshot = { [focusStageKey]: next };
    if (courseSession) courseSession.changeStage(next, snapshot);
    else if (lessonRoute) navigate({ ...lessonRoute, stage: next }, { afterSave, snapshot });
    else {
      focusLocalStage.current = next;
      setLocalStage(next);
    }
  }

  const stageHref = (next: LessonStage) => courseSession?.stageHref(next) ?? (lessonRoute ? routeHref({ ...lessonRoute, stage: next }) : undefined);
  const topicHref = lessonRoute ? routeHref({ kind: 'topics', language: lessonRoute.language, topic: topicRouteKey(lesson.topic) }) : undefined;
  const exitHref = courseSession?.exitHref ?? studyDayHref ?? topicHref;
  const returnLabel = courseSession ? 'Exit lesson' : studyDayHref ? 'Back to guided lesson' : undefined;

  function lessonLink(target: Lesson | undefined, stage?: LessonStage) {
    if (!sequence || !target) return undefined;
    const href = routeHref({ kind: 'lesson', language: asTargetLanguage(target.language), lessonId: target.id, stage });
    return { title: target.subtitle, href, onOpen: () => sequence.open(target, stage) };
  }

  const previousLesson = lessonLink(sequence?.previous);
  const nextLesson = progress.completed ? courseSession?.nextLesson ?? lessonLink(sequence?.next, 'dialogue') : undefined;
  const skipAhead = progress.completed && sequence?.unfinished && sequence.unfinished.id !== sequence.next?.id
    ? lessonLink(sequence.unfinished) : undefined;

  function entry(activity: LearningEvent['activity'], itemId: string, result: LearningEvent['result'], hints: number): LearningEvent {
    return { id: crypto.randomUUID(), lessonId: lesson.id, revision: lesson.revision, itemId, activity, result, hints,
      occurredAt: new Date().toISOString(), ...(activity === 'completion' ? { automaticCompletion: true } : {}) };
  }

  function record(activity: LearningEvent['activity'], itemId: string, result: LearningEvent['result'], hints = 0, after?: () => void) {
    if (courseSession) {
      courseSession.record(activity, itemId, result, hints, after);
      return;
    }
    const attempt = entry(activity, itemId, result, hints);
    const finishesSentence = activity === 'sentence' && quizDone;
    const finishesQuiz = activity === 'practice' && progress.sentenceDone && quizTasks.length > 0
      && quizTasks.every(task => task.id === itemId || completedPracticeIds.includes(task.id));
    if (canComplete && result === 'correct' && (finishesSentence || finishesQuiz)) {
      model.recordMany([attempt, entry('completion', lesson.id, 'completed', 0)], after);
    } else {
      model.record(attempt, after);
    }
  }

  function continueFromVocabulary() {
    if (browseOnly || wordsStudied) setStage('grammar');
    else if (courseSession) courseSession.studyWords({ [focusStageKey]: 'grammar' });
    else record('vocabulary', lesson.id, 'viewed', 0, () => setStage('grammar', true));
  }

  function recordPractice(task: LessonPracticeTask, result: LessonPracticeResult, assisted: boolean) {
    if (courseSession) {
      courseSession.onPracticeResult?.(task, result, assisted);
    } else if (!exerciseBlocked && !browseOnly) {
      record('practice', task.id, result === 'self-reviewed' ? 'viewed' : result, Number(assisted));
    }
  }

  const language = asTargetLanguage(lesson.language);

  return <View style={[layout.page, compact && layout.compactPage]}>
    {!courseSession && <View style={[s.row, layout.breadcrumb]}>
      <Button compact quiet icon="arrow-left" href={exitHref} disabled={exitBlocked} onPress={onExit}>{returnLabel ?? 'All lessons'}</Button>
      <Text style={[s.muted, layout.meta]}>{lessonMeta}</Text>
    </View>}
    <View style={[layout.intro, compact && layout.compactIntro]}>
      {sequence && <View style={[s.row, { justifyContent: 'space-between', gap: 8 }]}>
        <Text style={s.eyebrow}>Lesson {sequence.position} of {sequence.total}</Text>
        {previousLesson && <Button compact quiet icon="arrow-left" label={`Previous lesson: ${previousLesson.title}`}
          href={previousLesson.href} onPress={previousLesson.onOpen} disabled={exitBlocked}>Previous lesson</Button>}
      </View>}
      <View style={[layout.headline, compact && layout.compactHeadline]}>
      <View style={layout.introCopy}>
      {courseSession && !compact && <Text style={s.eyebrow}>{lesson.level === 'foundation' ? 'Foundations' : lesson.level}</Text>}
      <Text nativeID={titleId} accessibilityRole="header" aria-level={1}
        style={[s.title, compact && s.compactTitle, compactCourse && layout.compactCourseTitle]}>{lesson.subtitle}</Text>
      <Text style={[s.body, layout.outcome, compact && s.muted, compactCourse && layout.compactCourseOutcome]}>{lesson.outcome}</Text>
      {timeEstimate && <Text style={[s.muted, layout.meta]}>{timeEstimate}</Text>}
      </View>
      {scene && <View testID="dialogue-context-photo" style={[layout.scene, compact && layout.compactScene]}>
        <ContextImage photo={scene} style={layout.sceneImage} />
      </View>}
      </View>
      <LessonProgress stage={stage} compact={compact} meaningMatch={meaningMatch}
        recorded={browseOnly ? undefined : recordedItems} total={lesson.vocabulary.length + 2 + quizTasks.length}
        disabled={exitBlocked} hrefForStep={stageHref} onStep={setStage} />
    </View>
    <View testID="lesson-stage" style={layout.stage}>
      <Text key={stage} nativeID={headingId} testID="lesson-stage-heading" accessibilityRole="header"
        aria-level={2} style={layout.stageHeading}>{heading}</Text>
      {stage === 'dialogue' && <>
        <LessonConversation lesson={lesson} />
        {practical?.prerequisites && <Text style={s.muted}>{practical.prerequisites}</Text>}
        <StudyActions sticky={!compactCourse}>
          {skipStudiedPhrases && <Button quiet href={stageHref('vocabulary')} disabled={exitBlocked} onPress={() => setStage('vocabulary')}>Review key phrases</Button>}
          {skipStudiedPhrases
            ? <Button primary trailingIcon="arrow-right" href={stageHref('grammar')} disabled={exitBlocked}
              onPress={() => setStage('grammar')}>Next</Button>
            : <Button primary trailingIcon="arrow-right" href={stageHref('vocabulary')} disabled={exitBlocked}
              onPress={() => courseSession ? courseSession.studyDialogue({ [focusStageKey]: 'vocabulary' }) : setStage('vocabulary')}>Next</Button>}
        </StudyActions>
      </>}
      {stage === 'vocabulary' && <>
        <LessonWords lesson={lesson} model={model} guided={!!courseSession} />
        <StudyActions sticky={!compact}>
          <Button primary trailingIcon="arrow-right" disabled={exerciseBlocked && !browseOnly}
            onPress={continueFromVocabulary}>Next</Button>
        </StudyActions>
      </>}
      {stage === 'grammar' && <>
        <GrammarNote note={grammarNote ?? (routed ? getLearnerGrammar(lesson) : lesson.grammar)} compact={compact}
          language={language} />
        {lesson.tip && <View style={s.card}>
          <Text style={s.eyebrow}>Usage tip</Text>
          <Text style={s.body}>{lesson.tip}</Text>
        </View>}
        <StudyActions sticky={!compactCourse}>
          <Button primary trailingIcon="arrow-right" href={stageHref(afterGrammar)} disabled={exitBlocked}
            onPress={() => setStage(afterGrammar)}>Next</Button>
        </StudyActions>
      </>}
      {stage === 'listening' && (listeningQuestion
        ? <ListeningQuestionPlayer question={listeningQuestion} revision={lesson.revision} compact={compact}
          continuation={{ label: 'Next', skipLabel: 'Next', href: stageHref('picture'),
            onPress: () => setStage('picture'), disabled: exitBlocked }} />
        : <View style={s.notice}>
          <Text style={s.body}>Listening practice is unavailable for this lesson.</Text>
          <Button primary href={stageHref('picture')} disabled={exitBlocked} onPress={() => setStage('picture')}>Next</Button>
        </View>)}
      {stage === 'picture' && <PictureActivity lesson={lesson} routed={usesVisitState} disabled={exerciseBlocked} browseOnly={browseOnly}
        done={progress.pictureDone} record={record} nextHref={stageHref('sentence')} onNext={() => setStage('sentence')} />}
      {stage === 'sentence' && <SentenceActivity lesson={lesson} routed={usesVisitState} disabled={exerciseBlocked} browseOnly={browseOnly}
        done={progress.sentenceDone || (!courseSession && progress.completed)} completed={progress.completed} canComplete={canComplete && progress.sentenceDone && quizDone}
        record={record} nextHref={exitHref} onNext={onExit} returnLabel={returnLabel} nextLesson={nextLesson} skipAhead={skipAhead}
        revisit={sequence && progress.completed && <Button compact quiet icon="book" href={stageHref('vocabulary')}
          disabled={exitBlocked} onPress={() => setStage('vocabulary')}>Revisit key phrases</Button>}
        extraPractice={practical
          ? <SupplementaryPractice language={language} practice={practical} completedIds={completedPracticeIds}
            disabled={exerciseBlocked} browseOnly={browseOnly} guided={!!courseSession} quiz={!!quizTasks.length} onResult={recordPractice} />
          : undefined}
        onComplete={() => record('completion', lesson.id, 'completed', 0, () => setReturnAfterCompletion(true))} />}
    </View>
  </View>;
}

function StudyActions({ children, sticky = true }: { children: ReactNode; sticky?: boolean }) {
  const row = <View style={[s.row, layout.actions]}>{children}</View>;
  if (Platform.OS !== 'web' || !sticky) return row;
  return <div style={{ position: 'sticky', bottom: 0, zIndex: 1,
    paddingBlock: 8, backgroundColor: colors.paper, borderTop: '1px solid ' + colors.line }}>{row}</div>;
}

function stageLabels(stage: LessonStage, meaningMatch: boolean) {
  switch (stage) {
    case 'vocabulary': return { label: 'Key phrases', short: 'Phrases', heading: 'Key phrases' };
    case 'dialogue': return { label: 'Read dialogue', short: 'Read', heading: 'Read a conversation' };
    case 'grammar': return { label: 'Grammar', short: 'Grammar', heading: 'Grammar' };
    case 'listening': return { label: 'Listen', short: 'Listen', heading: 'Listening practice' };
    case 'picture': return { label: meaningMatch ? 'Match meanings' : 'Match a picture', short: 'Match', heading: meaningMatch ? 'Match the meaning' : 'Match a picture' };
    case 'sentence': return { label: 'Build a sentence', short: 'Build', heading: 'Build a sentence' };
  }
}

function LessonProgress({ stage, compact, meaningMatch, recorded, total, disabled, hrefForStep, onStep }: {
  stage: LessonStage; compact: boolean; meaningMatch: boolean; recorded?: number; total: number;
  disabled: boolean; hrefForStep: (step: LessonStage) => string | undefined; onStep: (step: LessonStage) => void;
}) {
  const current = lessonStages.indexOf(stage);
  return <View style={[layout.progress, compact && layout.compactProgress]}>
    <View style={layout.progressLabels}>
      <Text style={layout.stepCount}>Step {current + 1} of {lessonStages.length}</Text>
      {recorded !== undefined && <Text style={layout.recorded}>
        {compact ? `${recorded}/${total} items recorded` : `${recorded} of ${total} study items recorded`}
      </Text>}
    </View>
    {recorded !== undefined && <View accessibilityRole="progressbar" accessibilityLabel="Lesson study progress"
      aria-valuemin={0} aria-valuemax={total} aria-valuenow={recorded} style={[s.progressTrack, layout.progressTrack]}>
      <View style={[s.progressFill, { width: `${recorded / total * 100}%` }]} />
    </View>}
    <View role="navigation" accessibilityLabel="Lesson steps" style={[layout.steps, compact && layout.compactSteps]}>
      {lessonStages.map((step, index) => {
        const { label, short } = stageLabels(step, meaningMatch);
        return <LessonStep key={step} step={step} number={index + 1} label={label} text={compact ? short : label}
          current={step === stage} compact={compact} disabled={disabled} href={hrefForStep(step)} onPress={() => onStep(step)} />;
      })}
    </View>
  </View>;
}

function LessonStep({ step, number, label, text, current, compact, disabled, href, onPress }: {
  step: LessonStage; number: number; label: string; text: string; current: boolean;
  compact: boolean; disabled: boolean; href?: string; onPress: () => void;
}) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  return <Pressable testID={'lesson-step-' + step} accessibilityRole={href ? 'link' : 'button'} accessibilityLabel={label}
    aria-current={current ? 'step' : undefined} disabled={disabled} accessibilityState={{ disabled }}
    {...routePress(disabled ? undefined : href, onPress)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
    style={({ pressed }) => [layout.segment, compact && layout.compactSegment, hovered && !disabled && layout.hoverSegment,
      current && layout.activeSegment, focused && layout.focusSegment, pressed && layout.pressedSegment, disabled && layout.disabledSegment]}>
    <View aria-hidden style={layout.stepNumber}>
      <Text style={[layout.numberText, current && layout.activeNumberText]}>{number}</Text>
    </View>
    <Text style={[layout.stepLabel, compact && layout.compactLabel, current && layout.activeLabel, focused && layout.focusLabel]}>{text}</Text>
  </Pressable>;
}

const layout = StyleSheet.create({
  page: { width: '100%', maxWidth: 820, alignSelf: 'center', minWidth: 0, gap: 24 },
  compactPage: { gap: 16 },
  breadcrumb: { gap: 8 },
  meta: { flexShrink: 1, minWidth: 0 },
  intro: { gap: 12, minWidth: 0 },
  headline: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  compactHeadline: { gap: 10 },
  introCopy: { flex: 1, minWidth: 0, gap: 4 },
  compactIntro: { gap: 4 },
  compactCourseTitle: { fontSize: 28, lineHeight: 36 },
  compactCourseOutcome: { fontSize: 16, lineHeight: 24 },
  outcome: { color: colors.muted, maxWidth: 690 },
  stage: { minWidth: 0, gap: 16 },
  stageHeading: { ...tokens.typography.sectionHeading, color: colors.ink },
  scene: { width: '26%', maxWidth: 192, aspectRatio: 1.4 },
  compactScene: { width: '22%', aspectRatio: 1 },
  sceneImage: { flex: 1, borderRadius: tokens.radius.md },
  actions: { justifyContent: 'flex-end', gap: 8 },
  progress: { gap: 8, marginTop: 8 },
  compactProgress: { marginTop: 4 },
  progressLabels: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', columnGap: 12, rowGap: 4 },
  stepCount: { ...tokens.typography.smallLabel, color: colors.primary, fontVariant: ['tabular-nums'] },
  recorded: { ...tokens.typography.caption, color: colors.muted, fontVariant: ['tabular-nums'] },
  progressTrack: { height: 4 },
  steps: { flexDirection: 'row', gap: 4, borderBottomWidth: 1, borderColor: colors.line },
  compactSteps: { gap: 2 },
  segment: { flex: 1, minWidth: 0, minHeight: tokens.control.minimumTarget, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8, paddingHorizontal: 4, paddingVertical: 8,
    outlineStyle: 'solid', outlineWidth: 0, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  compactSegment: { flexDirection: 'column', gap: 0, paddingHorizontal: 0, paddingVertical: 4 },
  hoverSegment: { backgroundColor: colors.sand },
  activeSegment: { backgroundColor: colors.brandTint, borderBottomColor: colors.primary },
  focusSegment: { outlineColor: colors.focusRing, outlineWidth: tokens.focus.outlineWidth, outlineOffset: -3 },
  focusLabel: { color: colors.ink, textDecorationLine: 'underline' },
  pressedSegment: { opacity: tokens.opacity.pressed },
  disabledSegment: { opacity: tokens.opacity.disabled },
  stepNumber: { minWidth: 12, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  numberText: { ...tokens.typography.caption, fontSize: 12, lineHeight: 16, color: colors.muted, fontVariant: ['tabular-nums'] },
  activeNumberText: { color: colors.ink, backgroundColor: colors.yellow, borderRadius: tokens.radius.sm,
    minWidth: 18, textAlign: 'center', fontWeight: '700' },
  stepLabel: { ...tokens.typography.smallLabel, flexShrink: 1, fontSize: 13, lineHeight: 16, textAlign: 'center', color: colors.muted },
  compactLabel: { fontSize: 12 },
  activeLabel: { color: colors.ink, fontWeight: '600' },
});
