import { useId, useLayoutEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { type CourseDay, type CourseProgressIndex, type OpenCourse } from '@smartlingo/domain';
import { routeHref } from '../app/routes';
import { Button } from '../ui/controls';
import { SidebarRow } from '../ui/SidebarRow';
import { colors, designTokens, styles as s } from '../ui/theme';
import { CourseLaunchCard, type CourseLaunchProps } from './CourseLaunchCard';

/** Preserve the named-course preview for previously saved picker links. */
export function CourseSelection({ selected, progressIndex, onBrowse, onOpenDay }: {
  selected: CourseLaunchProps;
  progressIndex: CourseProgressIndex;
  onBrowse: () => void;
  onOpenDay: (course: OpenCourse, day: CourseDay) => void;
}) {
  const headingId = useId();
  const { course, disabled, loading } = selected;
  useLayoutEffect(() => {
    if (Platform.OS !== 'web') return;
    const heading = document.getElementById(headingId);
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [headingId, course]);

  return <View style={layout.screen} testID="chosen-course">
    <View style={layout.header}>
      <Text nativeID={headingId} accessibilityRole="header" aria-level={1} style={[s.heading, layout.title]}>{course.title}</Text>
      <Button compact icon="layers" href={routeHref({ kind: 'courses', language: course.language })}
        disabled={disabled} onPress={onBrowse}>Courses</Button>
    </View>
    <CourseLaunchCard {...selected} featured showCourseName={false} />
    <Text accessibilityRole="header" aria-level={2} style={s.heading}>Lessons</Text>
    <View style={layout.list}>{course.days.map(day => {
      const completed = progressIndex.progress(course, day).completed;
      const current = day.id === selected.day.id;
      return <SidebarRow key={day.id} title={day.title} marker={String(day.dayNumber)} disabled={disabled || loading}
        current={current} description={current ? 'Recommended lesson' : completed ? 'Completed' : undefined}
        label={`Lesson ${day.dayNumber}: ${day.title}${completed ? ', completed' : ''}`}
        href={routeHref({ kind: 'course', language: course.language, courseId: course.id, dayId: day.id })}
        trailingIcon={completed ? 'check' : 'chevron'} onPress={() => onOpenDay(course, day)} />;
    })}</View>
  </View>;
}

const layout = StyleSheet.create({
  screen: { maxWidth: 840, width: '100%', alignSelf: 'center', minWidth: 0, gap: designTokens.space.xl },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  title: { flex: 1, minWidth: 0 },
  list: { minWidth: 0, gap: 4, paddingTop: 8, borderTopWidth: 1, borderColor: colors.line },
});
