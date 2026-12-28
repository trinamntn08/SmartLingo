import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { defaultTargetLanguage, lessonProgress, courseLessonStageForBlock, courseLessonStageId, groupLessonTopics, languageNames, notebookLanguage,
  type CourseDay, type OpenCourse, type TargetLanguage } from '@smartlingo/domain';
import { getLessonTimeEstimate, languageCurricula } from '@smartlingo/content';
import { isAlphabetLessonId } from '../alphabet/progress';
import { findKanaTopic, kanaTopics } from '../alphabet/kanaTopics';
import { useCatalogue } from '../content/useCatalogue';
import type { CourseLaunchProps } from '../course/CourseLaunchCard';
import { courseRecommendation, courseResumeStage, latestCourseStudy } from '../course/courseRecommendation';
import { CourseSelection } from '../course/CourseSelection';
import { GuidedCourseCatalogue } from '../course/GuidedCourseCatalogue';
import { OpenCoursePanel } from '../course/OpenCoursePanel';
import { CourseWriteStatus } from '../course/CourseWriteStatus';
import { useCourseLearning } from '../course/useCourseLearning';
import { TodayDashboard } from '../dashboard/TodayDashboard';
import { LearningReportScreen } from '../dashboard/LearningReportScreen';
import { learnerContentId, LearnerNavigation, LearnerSkipLinks } from '../dashboard/LearnerNavigation';
import { useLearningReport } from '../dashboard/useLearningReport';
import { useTargetLanguage } from '../language/useTargetLanguage';
import { LanguageChooser } from '../language/LanguageChooser';
import { LearningHub } from '../learn/LearningHub';
import { isAndroidApp } from '../platform/runtime';
import { ProfileScreen } from '../profile/ProfileScreen';
import { Button } from '../ui/controls';
import { LessonScreen } from '../ui/LessonScreen';
import { nextInTopic } from '../ui/lessonNavigation';
import { Notebook } from '../ui/Notebook';
import { SlangCatalogue } from '../ui/SlangCatalogue';
import { BrandHome } from '../ui/BrandHome';
import { TopicSidebar } from '../ui/TopicSidebar';
import { colors, designTokens, styles as s } from '../ui/theme';
import { useLearning, type LearningModel } from '../ui/useLearning';
import { tabRoute, useLearnerNavigation } from './useLearnerNavigation';
import { learnerScrollKey, useNavigation } from './WebNavigation';
import { routeHref } from './routes';

interface LearnerAppProps {
  active: boolean;
  onOpenEditor: () => void;
}

export function LearnerApp({ active, onOpenEditor }: LearnerAppProps) {
  const catalogue = useCatalogue();
  const globalModel = useLearning();
  const courseLearning = useCourseLearning();
  const selection = useTargetLanguage();
  const [childWriteBlocked, setChildWriteBlocked] = useState(false);
  const switchingBlocked = globalModel.busy || !!globalModel.saveError || childWriteBlocked || courseLearning.busy || !!courseLearning.saveError;
  const navigation = useNavigation();
  const { registerBlock, registerLearnerScroll, read } = navigation;
  useLayoutEffect(() => {
    registerBlock(active && switchingBlocked, 'learner');
    return () => registerBlock(false, 'learner');
  }, [active, switchingBlocked, registerBlock]);
  const { route, visit, language, choosing, tab, lesson, selectedTopic, learnMode, navigate, selectTopic, selectLearnMode,
    openLearnMode, openLesson, exitLesson, chooseLanguage, chooseHome, changeLanguage, catalogueSearch } = useLearnerNavigation({
    preferred: selection.language, active, blocked: switchingBlocked, onChooseLanguage: selection.choose, lessons: catalogue.lessons,
  });
  const lessons = useMemo(() => catalogue.lessons.filter(lesson => lesson.language === language), [catalogue.lessons, language]);
  const lessonIds = useMemo(() => new Set(lessons.map(lesson => lesson.id)), [lessons]);
  // Scope reads to the active language. Writes still use the shared learning model.
  const notebook = useMemo(() => globalModel.notebook.filter(entry => language && notebookLanguage(entry) === language),
    [globalModel.notebook, language]);
  const events = useMemo(() => globalModel.events.filter(event =>
    lessonIds.has(event.lessonId) || (language === 'ja-JP' && isAlphabetLessonId(event.lessonId))), [globalModel.events, language, lessonIds]);
  const model: LearningModel = { ...globalModel, notebook, events };
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const learnerReady = active && !catalogue.loading && !model.loading;
  useLayoutEffect(() => {
    if (!learnerReady) return;
    return registerLearnerScroll(() => {
      const node: unknown = scroll.current?.getScrollableNode();
      return typeof HTMLElement !== 'undefined' && node instanceof HTMLElement ? node.scrollTop : undefined;
    });
  }, [learnerReady, registerLearnerScroll]);
  const { width } = useWindowDimensions();
  const compact = width < designTokens.layout.compactBreakpoint;
  const compactAndroid = compact && isAndroidApp();
  const compactReader = compactAndroid && (route.kind === 'course' || !!lesson);
  const mobileNav = width < designTokens.layout.fullNavBreakpoint;
  const wasInCatalogue = useRef(false);
  useLayoutEffect(() => {
    const trigger = route.kind === 'today' ? 'today-courses-trigger'
      : route.kind === 'topics' ? 'learn-courses-trigger'
      : route.kind === 'course' ? 'outline-courses-trigger' : undefined;
    if (wasInCatalogue.current && trigger && typeof document !== 'undefined') {
      document.getElementById(trigger)?.focus({ preventScroll: true });
    }
    wasInCatalogue.current = route.kind === 'courses';
  }, [route.kind]);
  useLayoutEffect(() => {
    if (learnerReady) scroll.current?.scrollTo({ y: Number(read(learnerScrollKey) ?? 0), animated: false });
  }, [visit, learnerReady]);
  const showLibrary = route.kind === 'topics' && !choosing;
  const wideToday = route.kind === 'today' && !choosing && width >= designTokens.layout.sidebarBreakpoint;
  const topics = useMemo(() => groupLessonTopics(lessons), [lessons]);
  const kanaTopicSelected = language === 'ja-JP' && !!findKanaTopic(selectedTopic);
  const wideLibrary = showLibrary && width >= designTokens.layout.sidebarBreakpoint;
  const courses = languageCurricula[language ?? defaultTargetLanguage].courses;
  const reportVisible = active && !!language && !choosing && !lesson && tab === 'Report';
  const reportState = useLearningReport({ language: language ?? defaultTargetLanguage, lessons, courses }, reportVisible);
  useEffect(() => {
    if (model.saveError || courseLearning.saveError) scroll.current?.scrollTo({ y: 0, animated: false });
  }, [model.saveError, courseLearning.saveError]);

  const courseUnavailable = !!courseLearning.loadError;
  const recommendations = useMemo(() => courses.map(course => ({
    course, ...courseRecommendation(course, courseLearning.progressIndex, courseUnavailable),
  })), [courses, courseLearning.progressIndex, courseUnavailable]);
  const latestStudy = useMemo(() => latestCourseStudy(courses, courseLearning.events), [courses, courseLearning.events]);
  const courseLaunches: CourseLaunchProps[] = recommendations.map(recommendation => {
    const { course, day } = recommendation;
    const startRoute = { kind: 'course', language: course.language, courseId: course.id, dayId: day.id } as const;
    return { ...recommendation, resumeStage: courseResumeStage(day, courseLearning.progressIndex.progress(course, day)), loading: courseLearning.loading, href: routeHref(startRoute),
      disabled: switchingBlocked, onOpen: () => navigation.navigate(startRoute) };
  });
  const recentCourse = courseLaunches.find(item => item.course.id === latestStudy?.courseId);
  const courseLaunch = recentCourse ?? courseLaunches[0]!;
  const otherCourses = courseLaunches.filter(item => item !== courseLaunch);
  const selectedCourse = route.kind === 'courses' && route.courseId
    ? courseLaunches.find(item => item.course.id === route.courseId) : undefined;
  const activeCourse = route.kind === 'course' ? recommendations.find(item => item.course.id === route.courseId) : undefined;
  const missingDestination = route.kind === 'unavailable' || (route.kind === 'lesson' && !lesson)
    || (route.kind === 'course' && !activeCourse)
    || (route.kind === 'courses' && !!route.courseId && !selectedCourse)
    || (route.kind === 'topics' && !!selectedTopic && !kanaTopicSelected && !topics.some(topic => topic.name === selectedTopic));
  const courseVisible = route.kind === 'course' && !missingDestination && !model.loading && !catalogue.loading;

  function openGuidedLesson(course: OpenCourse, day: CourseDay) {
    if (switchingBlocked || courseLearning.loading) return;
    const stage = courseResumeStage(day, courseLearning.progressIndex.progress(course, day));
    const destination = { kind: 'course', language: course.language, courseId: course.id, dayId: day.id,
      sectionId: courseLessonStageId(stage) } as const;
    if (courseUnavailable) {
      navigation.navigate(destination);
      return;
    }
    courseLearning.save([{ ...courseLearning.eventFields(course, day, stage), kind: 'navigation' }],
      () => navigation.navigate(destination, { afterSave: true }));
  }

  function closeCourseCatalogue(targetLanguage: TargetLanguage) {
    navigation.backTo(tabRoute('Learn', targetLanguage), previous => 'language' in previous && previous.language === targetLanguage
      && ['today', 'topics', 'course', 'letters', 'listening', 'speaking'].includes(previous.kind), true, true);
  }

  function unavailable() {
    return <View style={s.card}>
      <Text accessibilityRole="header" style={s.heading}>This learning link is unavailable</Text>
      <Text style={s.body}>The lesson or section may have changed, or it may need to be loaded on this device.</Text>
      <View style={s.row}><Button onPress={() => language ? selectTopic(null) : chooseHome()}>{language ? 'Browse all lessons' : 'Choose a language'}</Button></View>
    </View>;
  }

  function renderDestination(targetLanguage: TargetLanguage) {
    if (missingDestination) return unavailable();
    if (lesson) {
      const link = route.kind === 'lesson' ? route.studyDay : undefined;
      const day = link && courses.find(course => course.id === link.courseId)?.days.find(item => item.id === link.dayId);
      const studyDay = link && day && courseLessonStageForBlock(day, link.sectionId)
        ? { kind: 'course', language: targetLanguage, ...link } as const : undefined;
      const topicLessons = studyDay ? undefined : topics.find(topic => topic.name === lesson.topic)?.lessons;
      const index = topicLessons?.findIndex(item => item.id === lesson.id) ?? -1;
      const sequence = topicLessons && index >= 0 ? {
        position: index + 1, total: topicLessons.length, previous: topicLessons[index - 1], next: topicLessons[index + 1], open: openLesson,
        unfinished: nextInTopic(lesson, topicLessons, model.events),
      } : undefined;
      return <LessonScreen key={`${lesson.id}.${lesson.revision}`} lesson={lesson} model={model}
        timeEstimate={getLessonTimeEstimate(lesson)}
        studyDayHref={studyDay && routeHref(studyDay)} sequence={sequence} onExit={() => exitLesson(studyDay)} routed />;
    }
    if (route.kind === 'course' && activeCourse) return <OpenCoursePanel key={activeCourse.course.id} route={route} course={activeCourse.course}
      recommendedDay={activeCourse.day} learning={courseLearning} model={model} lessons={lessons} />;
    if (route.kind === 'courses' && selectedCourse) return <CourseSelection selected={selectedCourse} progressIndex={courseLearning.progressIndex}
      onBrowse={() => navigation.navigate({ kind: 'courses', language: targetLanguage }, { replace: true })}
      onOpenDay={openGuidedLesson} />;
    if (route.kind === 'courses') return <GuidedCourseCatalogue language={targetLanguage} courses={courses}
      progressIndex={courseLearning.progressIndex} loading={courseLearning.loading} progressAvailable={!courseUnavailable}
      disabled={switchingBlocked} onOpenDay={openGuidedLesson} onClose={() => closeCourseCatalogue(targetLanguage)} />;
    if (route.kind === 'slang') return <SlangCatalogue model={model} />;
    if (tab === 'Today') {
      const completed = courseUnavailable || courseLearning.loading || model.loadError ? null
        : lessons.filter(item => lessonProgress(item, model.events).completed).length
          + courses.reduce((sum, course) => sum + course.days.filter(day => courseLearning.progressIndex.progress(course, day).completed).length, 0);
      return <TodayDashboard language={targetLanguage} courseLaunch={courseLaunch} otherCourses={otherCourses}
        topics={topics}
        notebook={model.loadError ? undefined : notebook} completed={completed}
        courseStudiedAt={latestStudy?.occurredAt} alphabetEvents={model.events}
        showCourses={route.kind === 'today' && route.section === 'courses'} onExplore={() => openLearnMode('Lessons')}
        onListen={() => openLearnMode('Listening & videos')} onSpeak={() => openLearnMode('Speaking')}
      />;
    }
    if (tab === 'Report') return <LearningReportScreen
      language={targetLanguage} state={reportState} onTopic={selectTopic}
      onExplore={() => openLearnMode('Lessons')} onReview={() => navigate('Review')}
    />;
    if (tab === 'Learn') return <LearningHub
      language={targetLanguage} lessons={lessons} model={model} mode={learnMode} kanaLesson={route.kind === 'letters'}
      courseLaunch={courseLaunch}
      onMode={selectLearnMode} selectedTopic={selectedTopic} onSelectTopic={selectTopic}
      onOpen={openLesson} disabled={switchingBlocked} active={active} catalogueSearch={catalogueSearch}
      topics={topics} topicNavigation={showLibrary && !wideLibrary && renderTopicNavigation(true)}
    />;
    if (tab === 'Review') return <Notebook
      key={targetLanguage} language={targetLanguage} onWriteBlocked={setChildWriteBlocked}
      model={model} onExplore={() => openLearnMode('Lessons')}
    />;
    return <ProfileScreen language={targetLanguage} model={model} catalogue={catalogue} onOpenEditor={onOpenEditor}
      onChangeLanguage={changeLanguage} languageChangeDisabled={switchingBlocked} />;
  }

  function renderTopicNavigation(compact: boolean) {
    return <TopicSidebar topics={language === 'ja-JP' ? [...kanaTopics, ...topics] : topics}
      selected={selectedTopic} onSelect={selectTopic} disabled={switchingBlocked} compact={compact} />;
  }

  return <View nativeID={!language || choosing ? 'language-selection-paper' : undefined} style={s.app}>
    <LearnerSkipLinks mobileNavigation={!!language && !choosing && mobileNav} />
    {!compactReader && <View style={[s.header, compact && { paddingHorizontal: 14, paddingVertical: 3 }]}>
      <View style={[s.headerInner, mobileNav && { gap: 8, flexWrap: 'nowrap' }]}>
        <BrandHome onPress={chooseHome} />
        {language && !choosing && !mobileNav && <LearnerNavigation language={language} selected={tab} disabled={switchingBlocked} onSelect={navigate} hrefFor={item => routeHref(tabRoute(item, language))} mobile={false} />}
        {language && !choosing && <View style={{ flexShrink: 1, minWidth: 0 }}>
          <Button compact quiet={compactAndroid} iconOnly={compactAndroid} icon={compact && !compactAndroid ? undefined : 'globe'}
            trailingIcon={compactAndroid ? undefined : 'chevron-down'} label="Change language"
            disabled={switchingBlocked} onPress={changeLanguage}>{languageNames[language]}</Button>
        </View>}
      </View>
    </View>}
    <View style={{ flex: 1, width: '100%', maxWidth: designTokens.layout.shellMaxWidth, alignSelf: 'center', flexDirection: 'row', minHeight: 0 }}>
      {wideLibrary && !model.loading && !catalogue.loading && <View style={{ width: designTokens.layout.sidebarWidth, flexShrink: 0 }}>
        {renderTopicNavigation(false)}
      </View>}
      <ScrollView testID="learner-content" ref={scroll} style={{ flex: 1, minWidth: 0 }} keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}>
        <View role="main" nativeID={learnerContentId} tabIndex={-1}
          style={[s.main, showLibrary && { maxWidth: designTokens.layout.libraryMaxWidth, paddingTop: 20 },
            wideToday && { maxWidth: designTokens.layout.shellMaxWidth }, route.kind === 'letters' && { maxWidth: 900 },
            compact && { padding: 16, paddingTop: compactReader ? 8 : 16, paddingBottom: 24, gap: 12 }]}>
          {!courseVisible && <CourseWriteStatus learning={courseLearning} />}
          {route.kind === 'unavailable' ? unavailable() : !language || choosing ? <LanguageChooser onChoose={chooseLanguage} /> : model.loading || catalogue.loading ? <View style={s.card}>
            <ActivityIndicator color={colors.ink} />
            <Text accessibilityLiveRegion="polite" style={s.body}>Loading lessons and progress…</Text>
          </View> : <>
            {!!model.loadError && <View style={s.error}>
              <Text accessibilityRole="alert" style={s.heading}>Your learning data couldn’t be opened.</Text>
              <Text style={s.body}>{model.loadError}</Text>
              <Text style={s.body}>You can browse the bundled lessons. Saving and lesson progress need browser storage.</Text>
              <Button onPress={() => void model.load()}>Retry opening storage</Button>
            </View>}
            {!!model.saveError && <View style={s.error}>
              <Text accessibilityRole="alert" style={s.heading}>This change hasn’t been confirmed as saved.</Text>
              <Text style={s.body}>{model.saveError}</Text>
              <Text style={s.muted}>Retry keeps the same event, so your practice won’t be counted twice.</Text>
              <View style={s.row}>
                <Button primary disabled={model.busy} onPress={model.retry}>Retry save</Button>
                <Button disabled={model.busy} onPress={model.cancelWrite}>Dismiss and continue</Button>
              </View>
            </View>}
            {model.busy && !compact && <Text accessibilityLiveRegion="polite" style={s.muted}>Saving…</Text>}
            {!!selection.message && <Text accessibilityLiveRegion="polite" style={s.muted}>{selection.message}</Text>}
            {switchingBlocked && <Text style={s.muted}>Finish saving or resolve the save message before leaving this screen or changing language.</Text>}
            {renderDestination(language)}
          </>}
        </View>
      </ScrollView>
    </View>
    {language && !choosing && mobileNav && <View nativeID="learner-bottom-bar" style={{ flexShrink: 0, backgroundColor: colors.card,
      borderTopWidth: 1, borderColor: colors.line, paddingHorizontal: 5, paddingVertical: 3 }}>
      <LearnerNavigation language={language} selected={tab} disabled={switchingBlocked} onSelect={navigate} hrefFor={item => routeHref(tabRoute(item, language))} mobile />
    </View>}
  </View>;
}
