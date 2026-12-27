import { useEffect, useId } from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { languageNames, type LearningEvent, type LessonTopic, type NotebookEntry, type TargetLanguage } from '@smartlingo/domain';
import { KanaStudyLinks } from '../alphabet/KanaStudyLinks';
import { alphabetLessonTitle, alphabetProgress } from '../alphabet/progress';
import { routeHref } from '../app/routes';
import { useNavigation, useVisitState } from '../app/WebNavigation';
import { CourseLaunchCard, type CourseLaunchProps } from '../course/CourseLaunchCard';
import { isAndroidApp } from '../platform/runtime';
import { SidebarRow, sidebarStyles } from '../ui/SidebarRow';
import { ContextImage } from '../ui/ContextImage';
import { getContextPhoto } from '../ui/contextPhotos';
import { StudyLaunchCard } from '../ui/StudyLaunchCard';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';
import { TodayTopics } from './TodayTopics';
import { TodayProgress } from './TodayProgress';
import { preferJapaneseLetters } from './preferJapaneseLetters';

interface TodayDashboardProps {
  language: TargetLanguage;
  courseLaunch: CourseLaunchProps;
  otherCourses: readonly CourseLaunchProps[];
  courseStudiedAt?: string;
  topics: LessonTopic[];
  notebook?: NotebookEntry[];
  completed: number | null;
  alphabetEvents: readonly LearningEvent[];
  showCourses: boolean;
  onExplore: () => void;
  onListen: () => void;
  onSpeak: () => void;
}

export function TodayDashboard({ language, courseLaunch, otherCourses, courseStudiedAt, alphabetEvents, showCourses, topics, notebook, completed,
  onExplore, onListen, onSpeak }: TodayDashboardProps) {
  const { width } = useWindowDimensions();
  const compact = width < tokens.layout.compactBreakpoint;
  const wide = width >= tokens.layout.sidebarBreakpoint;
  const { navigate } = useNavigation();
  const [expanded, setExpanded] = useVisitState('today.study-options', showCourses);
  const [coursesFocused, setCoursesFocused] = useVisitState('today.courses-focused', false);
  const optionsId = useId();
  const coursesId = useId();
  const panelTitle = `Explore ${languageNames[language]}`;
  const showNavigation = wide || expanded;
  const disabled = courseLaunch.disabled;
  const coursesRoute = { kind: 'courses', language } as const;
  const lettersRoute = { kind: 'letters', language: 'ja-JP' } as const;
  const alphabet = alphabetProgress(alphabetEvents);
  const french = language === 'fr-FR';
  const date = new Date().toLocaleDateString('en-GB', { weekday: compact ? 'short' : 'long', month: compact ? 'short' : 'long', day: 'numeric' });
  const recommendedRow = isAndroidApp() && language === 'ja-JP' && preferJapaneseLetters(alphabetEvents, courseStudiedAt) ? alphabet.next : undefined;

  useEffect(() => {
    if (Platform.OS !== 'web' || !showCourses || !showNavigation || coursesFocused) return;
    // Wait for the learner shell to restore its scroll position before moving to the course choices.
    const frame = requestAnimationFrame(() => {
      const heading = document.getElementById(coursesId);
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'start', inline: 'nearest' });
      setCoursesFocused(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [coursesFocused, coursesId, setCoursesFocused, showCourses, showNavigation]);

  return <View style={today.screen}>
    <View style={[today.layout, wide && today.wideScreen]}>
      <View style={[today.recommendation, wide && today.wideRecommendation]}>
        <View style={today.masthead}>
          <View style={today.headingCopy}>
            <Text style={today.sectionLabel}>{languageNames[language]}</Text>
            <Text accessibilityRole="header" aria-level={1} style={[s.title, compact && s.compactTitle]}>Today</Text>
          </View>
          <Text style={today.date}>{date}</Text>
        </View>
        <View style={[today.feature, !compact && today.splitFeature, french && today.warm]}>
          {french && Platform.OS === 'web' ? <img alt="" src="/paris-cafe.webp" style={compact
            ? { width: '100%', height: width < 360 ? 104 : 138, objectFit: 'cover', objectPosition: 'center 8%', maskImage: 'linear-gradient(black 68%,transparent)' }
            : { position: 'absolute', right: 0, top: 0, height: '100%', width: '53%', objectFit: 'cover',
              objectPosition: 'center 14%', maskImage: 'linear-gradient(to right,transparent,black 30%)' }} />
            : <ContextImage photo={getContextPhoto(language)} style={compact ? today.compactPhoto : today.scene} />}
          <View testID="today-next-step" style={[today.nextStep, !compact && today.splitNextStep, !compact && french && Platform.OS === 'web' && today.illustrated]}>
          {recommendedRow ? <StudyLaunchCard featured context={recommendedRow.script === 'hiragana' ? 'Hiragana' : 'Katakana'}
            title={alphabetLessonTitle(recommendedRow)}
            status={alphabet.completed ? `${alphabet.completed} of ${alphabet.total} rows studied` : undefined}
            action={{ label: !alphabet.completed && !alphabet.taskIds.size ? 'Start Hiragana' : 'Continue Japanese letters',
              href: routeHref(lettersRoute), onOpen: () => navigate(lettersRoute), disabled }} />
            : <CourseLaunchCard {...courseLaunch} featured />}
          </View>
        </View>
        {language === 'ja-JP' && <View style={today.letters}><KanaStudyLinks disabled={disabled} /></View>}
        {notebook && <TodayProgress language={language} notebook={notebook} completed={completed === null ? null : completed + alphabet.completed} disabled={disabled} />}
      </View>
      <View style={[sidebarStyles.panel, wide ? today.sidebar : today.options]}>
        {!wide && <View accessibilityRole="header" aria-level={2}>
          <SidebarRow title={panelTitle} expanded={expanded} controls={optionsId}
            onPress={() => setExpanded(value => !value)} />
        </View>}
        <View nativeID={optionsId} style={!showNavigation && today.hidden}>
          {showNavigation && <View role="navigation" accessibilityLabel={panelTitle} style={today.navigation}>
            {wide && <Text accessibilityRole="header" aria-level={2}
              style={[sidebarStyles.title, today.heading]}>{panelTitle}</Text>}
            <View style={sidebarStyles.group}>
              <Text accessibilityRole="header" aria-level={3}
                style={[sidebarStyles.sectionLabel, today.heading]}>Find lessons</Text>
              <SidebarRow title="Browse lessons by topic" icon="grid" prominent
                href={routeHref({ kind: 'topics', language })} onPress={onExplore} disabled={disabled} />
              <View style={[sidebarStyles.group, today.courseGroup]}>
                <Text nativeID={coursesId} accessibilityRole="header" aria-level={4}
                  style={[sidebarStyles.meta, today.heading, today.courseHeading]}>Guided courses</Text>
                <SidebarRow nativeID="today-courses-trigger" title="Browse guided courses" icon="layers"
                  href={routeHref(coursesRoute)} onPress={() => navigate(coursesRoute)} disabled={disabled} />
                {[courseLaunch, ...otherCourses].map(option => {
                  const title = option.course.title.replace(/^French ([A-C][12]):\s*/u, '$1 · ');
                  return <SidebarRow key={option.course.id} title={title}
                    href={option.href} onPress={option.onOpen} disabled={option.loading || option.disabled} />;
                })}
              </View>
            </View>
            <View style={[sidebarStyles.group, today.skillsGroup]}>
              <Text accessibilityRole="header" aria-level={3}
                style={[sidebarStyles.sectionLabel, today.heading]}>Practise a skill</Text>
              <SidebarRow title="Listening & videos" icon="headphones"
                href={routeHref({ kind: 'listening', language })} onPress={onListen} disabled={disabled} />
              <SidebarRow title="Speaking" icon="mic"
                href={routeHref({ kind: 'speaking', language })} onPress={onSpeak} disabled={disabled} />
            </View>
          </View>}
        </View>
      </View>
    </View>
    <TodayTopics topics={topics} language={language} disabled={disabled} onExplore={onExplore} />
  </View>;
}

const today = StyleSheet.create({
  screen: { width: '100%', maxWidth: 1344, alignSelf: 'center', gap: 20, minWidth: 0 },
  layout: { gap: 20 },
  wideScreen: { flexDirection: 'row-reverse', alignItems: 'flex-start', gap: 32 },
  recommendation: { gap: 16, minWidth: 0 },
  wideRecommendation: { flex: 1 },
  masthead: { minWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' },
  headingCopy: { gap: 2, minWidth: 0 },
  sectionLabel: { ...tokens.typography.smallLabel, color: colors.primary },
  date: { ...tokens.typography.smallLabel, color: colors.muted },
  compactPhoto: { width: '100%', height: 104 },
  warm: { backgroundColor: '#FFF0CE', borderColor: '#EFDDB7' },
  illustrated: { flex: 0, flexBasis: '58%', minHeight: 310 },
  feature: { minWidth: 0, backgroundColor: colors.card, borderRadius: tokens.radius.lg, borderColor: colors.line,
    borderWidth: 1, overflow: 'hidden' },
  splitFeature: { flexDirection: 'row-reverse', justifyContent: 'flex-end' },
  nextStep: { minWidth: 0 },
  splitNextStep: { flex: 1, justifyContent: 'center' },
  scene: { width: '34%', borderTopRightRadius: tokens.radius.lg, borderBottomRightRadius: tokens.radius.lg },
  letters: { paddingVertical: 8 },
  sidebar: { width: tokens.layout.sidebarWidth, flexShrink: 0, paddingTop: 16, borderRadius: tokens.radius.lg },
  options: { maxWidth: 768, paddingVertical: 4 },
  hidden: { display: 'none' },
  navigation: { gap: 16 },
  heading: { paddingHorizontal: 8 },
  courseGroup: { paddingTop: 8 },
  courseHeading: { ...tokens.typography.smallLabel, color: colors.primary },
  skillsGroup: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 12 },
});
