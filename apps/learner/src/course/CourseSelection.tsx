import { useId, useLayoutEffect, useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { courseOutlineUnits } from '@smartlingo/content';
import { courseDayProgress, type CourseDay, type CourseEvent, type OpenCourse } from '@smartlingo/domain';
import { KanaStudyLinks } from '../alphabet/KanaStudyLinks';
import { routeHref } from '../app/routes';
import { Button } from '../ui/controls';
import { colors, styles as s } from '../ui/theme';
import { CourseLaunchCard, type CourseLaunchProps } from './CourseLaunchCard';

export function CourseSelection({ courses, current, selected, events, onClose, onChoose, onOpenDay }: {
  courses: readonly CourseLaunchProps[];
  current: string;
  selected?: CourseLaunchProps;
  events: readonly CourseEvent[];
  onClose: () => void;
  onChoose: (courseId?: string) => void;
  onOpenDay: (course: OpenCourse, day: CourseDay) => void;
}) {
  const headingId = useId();
  const language = courses[0]!.course.language;
  const course = selected?.course;

  useLayoutEffect(() => {
    if (Platform.OS !== 'web') return;
    const heading = document.getElementById(headingId);
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [headingId, course]);

  return <View style={layout.screen} testID={selected ? 'chosen-course' : 'course-picker'}>
    <View style={layout.header}>
      <Text nativeID={headingId} accessibilityRole="header" aria-level={1} style={[s.heading, layout.title]}>{course?.title ?? 'Courses'}</Text>
      {selected ? <Button compact icon="layers" href={routeHref({ kind: 'courses', language })}
        disabled={selected.disabled} onPress={() => onChoose()}>Courses</Button>
        : <Button compact iconOnly icon="close" label="Close courses" onPress={onClose} />}
    </View>
    {!selected ? <>
      <View style={layout.list}>
        {courses.map(({ course, disabled }) =>
          <Button key={course.id} label={course.title + (course.id === current ? ', current course' : '')} icon="book" selected={course.id === current}
            trailingIcon={course.id === current ? 'check' : 'chevron'} href={routeHref({ kind: 'courses', language, courseId: course.id })}
            disabled={disabled} onPress={() => onChoose(course.id)}>{course.title}</Button>)}
      </View>
      {language === 'ja-JP' && <KanaStudyLinks disabled={courses[0]!.disabled === true} />}
      <View testID="guided-course-catalogue" style={layout.catalogue}>
        <Text accessibilityRole="header" aria-level={2} style={s.heading}>Guided lessons</Text>
        {courses.map(launch => <View key={launch.course.id} style={s.card}>
          <Text accessibilityRole="header" aria-level={3} style={s.heading}>{launch.course.title}</Text>
          <CourseLessonList launch={launch} events={events} onOpenDay={onOpenDay} grouped />
        </View>)}
      </View>
    </> : <>
      <CourseLaunchCard {...selected} concise featured showCourseName={false} />
      <Text accessibilityRole="header" aria-level={2} style={s.heading}>Lessons</Text>
      <CourseLessonList launch={selected} events={events} onOpenDay={onOpenDay} />
    </>}
  </View>;
}

function CourseLessonList({ launch, events, grouped, onOpenDay }: {
  launch: CourseLaunchProps; events: readonly CourseEvent[]; grouped?: boolean;
  onOpenDay: (course: OpenCourse, day: CourseDay) => void;
}) {
  const { course, disabled, loading } = launch;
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

  function renderDay(day: CourseDay) {
    const completed = courseDayProgress(course, day, eventsByDay.get(day.id) ?? []).completed;
    return <Button key={day.id} compact marker={String(day.dayNumber)} disabled={disabled || loading}
      label={`Lesson ${day.dayNumber}: ${day.title}${completed ? ', completed' : ''}`}
      href={routeHref({ kind: 'course', language: course.language, courseId: course.id, dayId: day.id })}
      trailingIcon={completed ? 'check' : 'chevron'} onPress={() => onOpenDay(course, day)}>{day.title}</Button>;
  }

  const units = grouped ? courseOutlineUnits(course) : undefined;
  return <View style={units?.length ? layout.catalogue : layout.list}>
    {units?.length ? units.map((unit, index) => <View key={unit.id} style={layout.list}>
      <Text accessibilityRole="header" aria-level={4} style={s.body}>Unit {index + 1}: {unit.title}</Text>
      {course.days.filter(day => unit.dayIds.includes(day.id)).map(renderDay)}
    </View>) : course.days.map(renderDay)}
  </View>;
}

const layout = StyleSheet.create({
  screen: { maxWidth: 640, width: '100%', alignSelf: 'center', minWidth: 0, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1, minWidth: 0 },
  list: { minWidth: 0, gap: 8 },
  catalogue: { minWidth: 0, gap: 14 },
});
