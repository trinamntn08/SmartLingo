import { useId, useLayoutEffect, useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { courseDayProgress, type CourseDay, type CourseEvent, type OpenCourse } from '@smartlingo/domain';
import { routeHref } from '../app/routes';
import { Button } from '../ui/controls';
import { colors, styles as s } from '../ui/theme';
import { CourseLaunchCard, type CourseLaunchProps } from './CourseLaunchCard';

/** Preserve the named-course preview for previously saved picker links. */
export function CourseSelection({ selected, events, onBrowse, onOpenDay }: {
  selected: CourseLaunchProps;
  events: readonly CourseEvent[];
  onBrowse: () => void;
  onOpenDay: (course: OpenCourse, day: CourseDay) => void;
}) {
  const headingId = useId();
  const { course, disabled, loading } = selected;
  const eventsByDay = useMemo(() => {
    const byDay = new Map<string, CourseEvent[]>();
    for (const event of events) {
      if (event.courseId !== course.id) continue;
      const dayEvents = byDay.get(event.dayId) ?? [];
      dayEvents.push(event);
      byDay.set(event.dayId, dayEvents);
    }
    return byDay;
  }, [course.id, events]);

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
      const completed = courseDayProgress(course, day, eventsByDay.get(day.id) ?? []).completed;
      return <Button key={day.id} compact marker={String(day.dayNumber)} disabled={disabled || loading}
        label={`Lesson ${day.dayNumber}: ${day.title}${completed ? ', completed' : ''}`}
        href={routeHref({ kind: 'course', language: course.language, courseId: course.id, dayId: day.id })}
        trailingIcon={completed ? 'check' : 'chevron'} onPress={() => onOpenDay(course, day)}>{day.title}</Button>;
    })}</View>
  </View>;
}

const layout = StyleSheet.create({
  screen: { maxWidth: 640, width: '100%', alignSelf: 'center', minWidth: 0, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1, minWidth: 0 },
  list: { minWidth: 0, gap: 8 },
});
