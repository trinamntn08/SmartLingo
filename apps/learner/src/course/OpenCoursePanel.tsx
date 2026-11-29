import { useEffect, useId, useMemo } from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { frenchCourseLessonsByDay, getFrenchTopicPractice, getJapaneseDailyGuide } from '@smartlingo/content';
import { courseDayProgress, courseLessonStageForBlock, courseLessonStageId, coursePracticeProgress,
  type CourseDay, type CourseEvent, type JapanesePracticeResult, type JapanesePracticeTask, type LearningEvent, type Lesson, type OpenCourse } from '@smartlingo/domain';
import { useNavigation, useVisitState } from '../app/WebNavigation';
import { routeHref, type AppRoute, type LessonStage } from '../app/routes';
import { tabRoute } from '../app/useLearnerNavigation';
import { buildCourseListeningQuestion } from '../listening/lessonQuestions';
import { Button } from '../ui/controls';
import { getDailyDialoguePhoto } from '../ui/dialoguePhotos';
import { FrenchTransferPractice } from '../ui/FrenchTransferPractice';
import { LessonScreen } from '../ui/LessonScreen';
import { colors, designTokens, styles as s } from '../ui/theme';
import type { LearningModel } from '../ui/useLearning';
import { CourseCredits } from './CourseCredits';
import { buildCourseStudy } from './courseLessonContent';
import { CourseOutline } from './CourseOutline';
import { courseResumeStage } from './courseRecommendation';
import { CourseWriteStatus } from './CourseWriteStatus';
import { JapaneseDailyGuide } from './JapaneseDailyGuide';
import { RelatedCoursePractice } from './RelatedCoursePractice';
import { isAndroidApp } from '../platform/runtime';
import type { CourseLearningModel } from './useCourseLearning';

type CourseRoute = Extract<AppRoute, { kind: 'course' }>;
const outlineLevelKey = 'course.outline.level';

interface CourseProps {
  course: OpenCourse;
  route: CourseRoute;
  recommendedDay: CourseDay;
  learning: CourseLearningModel;
  model: LearningModel;
  lessons: readonly Lesson[];
}

interface LessonSelection {
  snapshot?: Record<string, unknown>;
  studiedStage?: 'dialogue' | 'vocabulary';
  fromOutline?: boolean;
}

export function OpenCoursePanel({ course, route, recommendedDay, learning, model, lessons }: CourseProps) {
  const { width, height } = useWindowDimensions();
  const compact = width < designTokens.layout.compactBreakpoint;
  const android = isAndroidApp();
  const compactAndroid = compact && android;
  const sidebarMinimumHeight = course.language === 'ja-JP' ? 720 : 640;
  const sidebar = Platform.OS === 'web' && width >= 900 && height >= sidebarMinimumHeight
    ? (width >= designTokens.layout.fullNavBreakpoint ? 'wide' : 'medium') : undefined;
  const { backTo, navigate, read } = useNavigation();
  const learn = tabRoute('Learn', course.language);
  const outlineId = useId();
  const outlineButtonId = `${outlineId}-button`;
  const [webOutlineOpen, setWebOutlineOpen] = useVisitState('course.outline.open', false);
  const outlineOpen = !!route.outline || (!android && webOutlineOpen);
  const lessonRoute = route.outline ? { ...route, outline: undefined } : route;
  const [level, setLevel] = useVisitState<CourseDay['level'] | 'All'>(outlineLevelKey, 'All');

  const requestedDay = course.days.find(item => item.id === route.dayId);
  const day = requestedDay ?? recommendedDay;
  const progress = useMemo(() => courseDayProgress(course, day, learning.events), [course, day, learning.events]);
  const { lesson, grammarNote } = useMemo(() => buildCourseStudy(course, day), [course, day]);
  const guide = course.language === 'ja-JP' ? getJapaneseDailyGuide(day.id) : undefined;
  const completedPracticeIds = useMemo(() => lesson.japanesePractice
    ? [...coursePracticeProgress(course, day, lesson.japanesePractice.tasks, learning.events).completedIds]
    : [], [course, day, lesson, learning.events]);
  const authored = frenchCourseLessonsByDay.get(day.id);
  const transfer = authored && getFrenchTopicPractice(authored);
  const listeningQuestion = useMemo(() => buildCourseListeningQuestion(day, course.language), [day, course.language]);
  const invalidDay = !!route.dayId && !requestedDay;
  const requestedStage = !invalidDay ? courseLessonStageForBlock(day, route.sectionId) : undefined;
  const invalidStage = !invalidDay && !!route.sectionId && !requestedStage;
  const stage = requestedStage ?? courseResumeStage(day, progress);
  const sectionId = courseLessonStageId(stage);
  const browseOnly = !!learning.loadError;
  const disabled = learning.loading || learning.busy || !!learning.saveError || model.busy || !!model.saveError;

  useEffect(() => {
    if (learning.loading || invalidDay || invalidStage) return;
    if (route.dayId !== day.id || route.sectionId !== sectionId) {
      navigate({ ...route, dayId: day.id, sectionId }, { replace: true });
    }
  }, [day.id, invalidDay, invalidStage, learning.loading, navigate, route, sectionId]);

  function close() {
    backTo(learn, previous => 'language' in previous && previous.language === course.language
      && ['today', 'courses', 'topics', 'letters', 'listening', 'speaking'].includes(previous.kind), true);
  }

  function toggleOutline() {
    if (!android && !route.outline) {
      setWebOutlineOpen(value => !value);
      return;
    }
    if (!outlineOpen) {
      navigate({ ...route, outline: true }, { snapshot: { 'course.outline-opened': true, [outlineLevelKey]: level } });
    } else if (read('course.outline-opened')) {
      backTo(lessonRoute);
    } else {
      navigate(lessonRoute, { replace: true, snapshot: { [outlineLevelKey]: level } });
    }
  }

  function select(target: CourseDay, targetStage: LessonStage, { snapshot, studiedStage, fromOutline }: LessonSelection = {}) {
    if (disabled) return;
    function focusOutlineButton() {
      if (fromOutline && !sidebar && Platform.OS === 'web') document.getElementById(outlineButtonId)?.focus({ preventScroll: true });
    }
    if (target.id === day.id && targetStage === stage) {
      if (outlineOpen) toggleOutline();
      focusOutlineButton();
      return;
    }
    const destination = { ...lessonRoute, dayId: target.id, sectionId: courseLessonStageId(targetStage) };
    function open(afterSave: boolean) {
      focusOutlineButton();
      navigate(destination, { afterSave, replace: !!route.outline,
        snapshot: level === 'All' ? snapshot : { ...snapshot, [outlineLevelKey]: level } });
    }
    if (browseOnly) { open(false); return; }
    const events: CourseEvent[] = [];
    if (studiedStage) events.push({ ...learning.eventFields(course, target, studiedStage), kind: 'study' });
    events.push({ ...learning.eventFields(course, target, targetStage), kind: 'navigation' });
    learning.save(events, () => open(true));
  }

  function record(activity: LearningEvent['activity'], _itemId: string, result: LearningEvent['result'], hints: number, after?: () => void) {
    if (disabled || browseOnly || (activity !== 'picture' && activity !== 'sentence')) return;
    const outcome = result === 'correct' ? 'correct' : 'incorrect';
    learning.save([{ ...learning.eventFields(course, day, activity), kind: 'choice', choiceId: outcome, result: outcome, supported: hints > 0 }], after);
  }

  function recordPractice(task: JapanesePracticeTask, result: JapanesePracticeResult, supported: boolean) {
    if (disabled || browseOnly || !lesson.japanesePractice?.tasks.some(authoredTask => authoredTask.id === task.id)) return;
    learning.save([{ ...learning.eventFields(course, day, 'sentence'), kind: 'practice', taskId: task.id, result, supported }]);
  }

  const following = course.days[day.dayNumber];
  const nextLesson = following && {
    title: `Lesson ${following.dayNumber}: ${following.title}`,
    href: routeHref({ ...lessonRoute, dayId: following.id, sectionId: courseLessonStageId('dialogue') }),
    onOpen: () => select(following, 'dialogue'),
  };
  const outline = (sidebar || outlineOpen) && <CourseOutline id={outlineId} sidebar={sidebar} course={course} route={lessonRoute} day={day}
    events={learning.events} level={level} onLevelChange={setLevel} blocked={disabled}
    progress={learning.loading ? 'loading' : browseOnly ? 'unavailable' : 'available'}
    onDay={target => select(target, courseResumeStage(target, courseDayProgress(course, target, learning.events)), { fromOutline: true })} />;

  return <View testID="open-course-panel" style={[layout.panel, compact && layout.compactPanel]}>
    <View style={[s.row, layout.header]}>
      {!compactAndroid && <View style={layout.context}>
        <Text accessibilityRole="header" style={[s.heading, { fontSize: 21 }]}>{course.title}</Text>
        {course.language === 'fr-FR' && <Text style={s.muted}>{sidebar ? 'Draft preview'
          : `${course.days.length} guided ${course.days.length === 1 ? 'lesson' : 'lessons'} · Draft preview`}</Text>}
      </View>}
      <View style={[s.row, layout.navigation, compact && layout.compactNavigation]}>
        <Button compact quiet icon="arrow-left" iconOnly={compactAndroid} label={compactAndroid && outlineOpen ? 'Close course outline' : 'Close course'}
          href={routeHref(compactAndroid && outlineOpen ? lessonRoute : learn)} disabled={disabled}
          onPress={compactAndroid && outlineOpen ? toggleOutline : close}>Close course</Button>
        {!sidebar && <Button compact nativeID={outlineButtonId} label="Course outline" expanded={outlineOpen}
          controls={outlineOpen ? outlineId : undefined} selected={compact && outlineOpen}
          icon={compact ? 'menu' : undefined} trailingIcon={compact ? undefined : outlineOpen ? 'chevron-up' : 'chevron-down'}
          disabled={disabled} onPress={toggleOutline}>{compact ? 'Outline' : 'Course outline'}</Button>}
      </View>
    </View>
    {learning.loading && <Text accessibilityLiveRegion="polite" style={s.muted}>Loading saved course progress…</Text>}
    {!learning.loading && (invalidDay || invalidStage) && <View style={s.notice}>
      <Text accessibilityRole="alert" style={s.body}>{invalidDay ? 'That lesson is unavailable. Your current lesson is shown here.' : 'That step is unavailable. Your available step is shown here.'}</Text>
      <Button disabled={disabled} onPress={() => navigate({ ...route, dayId: day.id, sectionId }, { replace: true })}>Open this step</Button>
    </View>}
    {browseOnly && <View style={s.error}>
      <Text accessibilityRole="alert" style={s.body}>{learning.loadError}</Text>
      <Text style={s.muted}>You can browse every step. Progress cannot be saved until browser storage is available.</Text>
      <Button onPress={() => void learning.load()}>Retry course storage</Button>
    </View>}
    <CourseWriteStatus learning={learning} />
    <View testID="course-journey" style={[layout.journey, compact && layout.compactJourney, sidebar && layout.splitJourney]}>
      {outline}
      <View style={[layout.reader, sidebar && layout.splitReader]}>
        <LessonScreen key={`${lesson.id}.${lesson.revision}`} lesson={lesson} model={model} onExit={close} grammarNote={grammarNote}
          extraDialogue={guide && <JapaneseDailyGuide key={day.id} guide={guide} />}
          extraPractice={transfer && <FrenchTransferPractice lessonId={lesson.id} {...transfer} checks={[transfer.check]} />}
          timeEstimate={course.language === 'fr-FR' ? `About ${lesson.durationMinutes} min` : undefined} courseSession={{
          stage, progress: { wordsStudied: progress.lessonWordsStudied, pictureDone: progress.lessonPictureDone,
            sentenceDone: progress.lessonSentenceDone, completed: progress.completed },
          practiceCompletedIds: completedPracticeIds, onPracticeResult: recordPractice,
          exitHref: routeHref(learn), disabled, browseOnly, nextLesson, listeningQuestion, dialoguePhoto: getDailyDialoguePhoto(day.id),
          stageHref: targetStage => routeHref({ ...lessonRoute, dayId: day.id, sectionId: courseLessonStageId(targetStage) }),
          changeStage: (targetStage, snapshot) => select(day, targetStage, { snapshot }),
          studyDialogue: snapshot => select(day, 'vocabulary', { snapshot, studiedStage: 'dialogue' }),
          studyWords: snapshot => select(day, 'grammar', { snapshot, studiedStage: 'vocabulary' }), record,
        }} />
        {guide && stage === 'sentence' && <View testID="daily-checkpoint-status" style={[s.notice, { gap: 6 }]}>
          <Text accessibilityRole="header" style={s.heading}>Checkpoint progress</Text>
          <Text accessibilityLiveRegion="polite" style={s.body}>{completedPracticeIds.length} of {lesson.japanesePractice?.tasks.length ?? 0} practice activities saved · {guide.checkpoint.filter(task => completedPracticeIds.includes(task.id)).length} of {guide.checkpoint.length} checkpoint activities saved</Text>
        </View>}
        {android && stage === 'sentence' && <RelatedCoursePractice section={{ ...lessonRoute, dayId: day.id, sectionId }} lessons={lessons} disabled={disabled} />}
        <CourseCredits course={course} />
      </View>
    </View>
  </View>;
}

const layout = StyleSheet.create({
  panel: { minWidth: 0, gap: 24 },
  compactPanel: { gap: 8 },
  header: { justifyContent: 'space-between', gap: 8, paddingBottom: 8, borderBottomWidth: 1, borderColor: colors.line },
  context: { flexGrow: 1, flexShrink: 1, flexBasis: 260, minWidth: 0, gap: 4 },
  navigation: { justifyContent: 'flex-end', gap: 8 },
  compactNavigation: { flexGrow: 1, justifyContent: 'space-between' },
  journey: { gap: 24, minWidth: 0 },
  compactJourney: { gap: 8 },
  splitJourney: { flexDirection: 'row', alignItems: 'flex-start' },
  reader: { gap: 16, minWidth: 0 },
  splitReader: { flex: 1 },
});
