import { useId, useLayoutEffect, useMemo } from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { courseOutlineUnits } from '@smartlingo/content';
import { type CourseDay, type CourseProgressIndex, type OpenCourse, type TargetLanguage } from '@smartlingo/domain';
import { KanaStudyLinks } from '../alphabet/KanaStudyLinks';
import { routeHref } from '../app/routes';
import { Button } from '../ui/controls';
import { SidebarRow, sidebarStyles } from '../ui/SidebarRow';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';

interface GuidedCourseCatalogueProps {
  language: TargetLanguage;
  courses: readonly OpenCourse[];
  progressIndex: CourseProgressIndex;
  loading: boolean;
  progressAvailable: boolean;
  disabled: boolean;
  onOpenDay: (course: OpenCourse, day: CourseDay) => void;
  onClose: () => void;
}

export function GuidedCourseCatalogue({ language, courses, progressIndex, loading, progressAvailable, disabled, onOpenDay, onClose }: GuidedCourseCatalogueProps) {
  const headingId = useId();
  const compact = useWindowDimensions().width < tokens.layout.compactBreakpoint;
  const completedByCourse = useMemo(() => {
    if (loading || !progressAvailable) return undefined;
    return new Map(courses.map(course => [course.id, new Set(course.days
      .filter(day => progressIndex.progress(course, day).completed).map(day => day.id))]));
  }, [courses, progressIndex, loading, progressAvailable]);

  useLayoutEffect(() => {
    if (Platform.OS !== 'web') return;
    const heading = document.getElementById(headingId);
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [headingId]);

  function renderCourse(course: OpenCourse) {
    const units = courseOutlineUnits(course);
    const complete = completedByCourse?.get(course.id);

    function renderLesson(day: CourseDay) {
      const completed = complete?.has(day.id);
      return <SidebarRow key={day.id} title={day.title} marker={String(day.dayNumber)} description={completed ? 'Completed' : undefined}
        label={`Lesson ${day.dayNumber}: ${day.title}${completed ? ', completed' : ''}`}
        trailingIcon={completed ? 'check' : undefined}
        href={routeHref({ kind: 'course', language, courseId: course.id, dayId: day.id })}
        disabled={disabled || loading} onPress={() => onOpenDay(course, day)} />;
    }

    return <View key={course.id} style={t.course}>
      <View style={t.courseHeading}>
        <Text accessibilityRole="header" aria-level={2} style={sidebarStyles.title}>{course.title}</Text>
        <Text style={sidebarStyles.meta}>
          {course.days.length} {course.days.length === 1 ? 'lesson' : 'lessons'}
          {complete ? ` · ${complete.size} completed` : ''}
        </Text>
      </View>
      {units?.length ? <View style={t.units}>
        {units.map((unit, index) => <View key={unit.id} style={[t.unit, compact && t.compactUnit]}>
          <Text accessibilityRole="header" aria-level={3} style={sidebarStyles.sectionLabel}>
            Unit {index + 1}: {unit.title}
          </Text>
          {unit.outcome && <Text style={sidebarStyles.meta}>{unit.outcome}</Text>}
          <View style={t.rows}>{course.days.filter(day => unit.dayIds.includes(day.id)).map(renderLesson)}</View>
        </View>)}
      </View> : <View style={t.rows}>{course.days.map(renderLesson)}</View>}
    </View>;
  }

  return <View testID="guided-course-catalogue" style={t.catalogue}>
    <View style={t.courseHeading}>
      <View style={[s.row, t.header]}>
        <Text nativeID={headingId} accessibilityRole="header" aria-level={1}
          style={[s.title, compact && s.compactTitle, t.title]}>Guided courses</Text>
        <Button compact quiet iconOnly icon="arrow-left" label="Close courses" disabled={disabled} onPress={onClose} />
      </View>
      <Text style={s.muted}>Choose a lesson to start or resume.</Text>
    </View>
    {language === 'ja-JP' && <KanaStudyLinks disabled={disabled} />}
    {loading && <Text accessibilityLiveRegion="polite" style={sidebarStyles.meta}>Loading saved course progress…</Text>}
    {!loading && !progressAvailable && <Text accessibilityLiveRegion="polite" style={sidebarStyles.meta}>Saved course progress is unavailable. You can still open and study any lesson.</Text>}
    {courses.length ? courses.map(renderCourse) : <Text style={s.muted}>No guided courses are available yet.</Text>}
  </View>;
}

const t = StyleSheet.create({
  catalogue: { width: '100%', maxWidth: 840, alignSelf: 'center', minWidth: 0, gap: tokens.space.xxl },
  course: { minWidth: 0, paddingTop: tokens.space.xxl, borderTopWidth: 1, borderColor: colors.line, gap: tokens.space.lg },
  courseHeading: { gap: tokens.space.xs },
  header: { flexWrap: 'nowrap', justifyContent: 'space-between' },
  title: { flexShrink: 1, minWidth: 0 },
  units: { gap: tokens.space.xxl },
  unit: { minWidth: 0, gap: tokens.space.sm },
  compactUnit: { gap: tokens.space.xs },
  rows: { borderTopWidth: 1, borderColor: colors.line, paddingTop: tokens.space.xs },
});
