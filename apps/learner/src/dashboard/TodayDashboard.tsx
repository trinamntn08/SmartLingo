import { useEffect, useId } from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { languageNames, type LearningEvent, type TargetLanguage } from '@smartlingo/domain';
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
import { preferJapaneseLetters } from './preferJapaneseLetters';

interface TodayDashboardProps {
  language: TargetLanguage;
  courseLaunch: CourseLaunchProps;
  otherCourses: readonly CourseLaunchProps[];
  courseStudiedAt?: string;
  alphabetEvents: readonly LearningEvent[];
  showCourses: boolean;
  onExplore: () => void;
  onListen: () => void;
  onSpeak: () => void;
}

export function TodayDashboard({ language, courseLaunch, otherCourses, courseStudiedAt, alphabetEvents, showCourses,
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

  return <View style={[today.screen, wide && today.wideScreen]}>
    <View style={[today.recommendation, wide && today.wideRecommendation]}>
      <View style={today.masthead}>
        <View style={today.headingCopy}>
          <Text style={today.sectionLabel}>{languageNames[language]}</Text>
          <Text accessibilityRole="header" aria-level={1} style={[s.title, compact && s.compactTitle]}>Today</Text>
        </View>
        {compact && <ContextImage photo={getContextPhoto(language)} style={today.compactPhoto} />}
      </View>
      <View style={[today.feature, !compact && today.splitFeature]}>
        <View testID="today-next-step" style={[today.nextStep, !compact && today.splitNextStep]}>
        {recommendedRow ? <StudyLaunchCard featured context={recommendedRow.script === 'hiragana' ? 'Hiragana' : 'Katakana'}
          title={alphabetLessonTitle(recommendedRow)}
          status={alphabet.completed ? `${alphabet.completed} of ${alphabet.total} rows studied` : undefined}
          action={{ label: !alphabet.completed && !alphabet.taskIds.size ? 'Start Hiragana' : 'Continue Japanese letters',
            href: routeHref(lettersRoute), onOpen: () => navigate(lettersRoute), disabled }} />
          : <CourseLaunchCard {...courseLaunch} featured />}
        </View>
        {!compact && <ContextImage photo={getContextPhoto(language)} style={today.scene} />}
      </View>
      {language === 'ja-JP' && <View style={today.letters}><KanaStudyLinks disabled={disabled} /></View>}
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
  </View>;
}

const today = StyleSheet.create({
  screen: { width: '100%', maxWidth: 1344, alignSelf: 'center', gap: 20, minWidth: 0 },
  wideScreen: { flexDirection: 'row-reverse', alignItems: 'flex-start', gap: 32 },
  recommendation: { gap: 16, minWidth: 0 },
  wideRecommendation: { flex: 1 },
  masthead: { minWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16,
    paddingBottom: 14, borderBottomWidth: 2, borderColor: colors.primary },
  headingCopy: { gap: 2, minWidth: 0 },
  sectionLabel: { ...tokens.typography.smallLabel, color: colors.primary },
  compactPhoto: { width: 90, height: 66, borderRadius: tokens.radius.sm },
  feature: { minWidth: 0, backgroundColor: colors.card, borderRadius: tokens.radius.lg, borderColor: colors.line,
    borderWidth: 1 },
  splitFeature: { flexDirection: 'row' },
  nextStep: { minWidth: 0 },
  splitNextStep: { flex: 1, justifyContent: 'center' },
  scene: { width: '34%', borderTopRightRadius: tokens.radius.lg, borderBottomRightRadius: tokens.radius.lg },
  letters: { paddingVertical: 8 },
  sidebar: { width: tokens.layout.sidebarWidth, flexShrink: 0, borderWidth: 0, borderTopWidth: 2,
    borderColor: colors.brandBorder, borderRadius: 0, paddingTop: 16 },
  options: { maxWidth: 768, paddingVertical: 4 },
  hidden: { display: 'none' },
  navigation: { gap: 16 },
  heading: { paddingHorizontal: 8 },
  courseGroup: { paddingTop: 8 },
  courseHeading: { ...tokens.typography.smallLabel, color: colors.primary },
  skillsGroup: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 12 },
});
