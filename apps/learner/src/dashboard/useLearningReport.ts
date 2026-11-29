import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { coursePracticeTasks, getLessonPractice } from '@smartlingo/content';
import { buildLearningReport, type LearningReport, type Lesson, type OpenCourse, type TargetLanguage } from '@smartlingo/domain';
import { openLearningRepository } from '../persistence';

type Parameters = { language: TargetLanguage; lessons: readonly Lesson[]; courses: readonly OpenCourse[] };
type State = { key: string; report: LearningReport | null; loading: boolean; error: string };

/** Loads existing history only; report visits never record learning or change progress. */
export function useLearningReport(parameters: Parameters, active: boolean) {
  const { language, lessons, courses } = parameters;
  const key = useMemo(() => active ? JSON.stringify([language, lessons.map(lesson => [lesson.id, lesson.revision]),
    courses.map(course => [course.id, course.revision])]) : '', [active, language, lessons, courses]);
  const guidedPracticeByDay = useMemo(() => active ? coursePracticeTasks(courses) : undefined, [active, courses]);
  const topicPracticeByLesson = useMemo(() => active ? new Map(lessons.flatMap(lesson => {
    const practice = getLessonPractice(lesson);
    return practice ? [[lesson.id, practice.tasks] as const] : [];
  })) : undefined, [active, lessons]);
  const latest = useRef({ parameters, key, guidedPracticeByDay, topicPracticeByLesson });
  latest.current = { parameters, key, guidedPracticeByDay, topicPracticeByLesson };
  const generation = useRef(0);
  const [state, setState] = useState<State>({ key, report: null, loading: true, error: '' });
  const refresh = useCallback(async () => {
    const request = latest.current;
    if (!request.key) return;
    const version = ++generation.current;
    setState({ key: request.key, report: null, loading: true, error: '' });
    let repository;
    try {
      repository = await openLearningRepository();
      const [events, notebook, reviewEvents, courseEvents] = await Promise.all([
        repository.listEvents(), repository.listNotebook(), repository.listReviewEvents(), repository.listCourseEvents(),
      ]);
      const report = buildLearningReport({ ...request.parameters, events, notebook, reviewEvents, courseEvents, guidedPracticeByDay: request.guidedPracticeByDay,
        topicPracticeByLesson: request.topicPracticeByLesson,
        now: new Date().toISOString(), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' });
      if (version === generation.current && latest.current.key === request.key) setState({ key: request.key, report, loading: false, error: '' });
    } catch (failure) {
      if (version === generation.current && latest.current.key === request.key) setState({ key: request.key, report: null, loading: false,
        error: failure instanceof Error ? failure.message : 'Saved learning activity could not be opened.' });
    } finally { repository?.close(); }
  }, []);
  useEffect(() => {
    if (!key) return;
    void refresh();
    const update = () => { void refresh(); };
    const timer = setInterval(update, 60_000);
    if (typeof window !== 'undefined') window.addEventListener('focus', update);
    return () => { generation.current++; clearInterval(timer); if (typeof window !== 'undefined') window.removeEventListener('focus', update); };
  }, [key, refresh]);
  return { report: state.key === key ? state.report : null, loading: state.key !== key || state.loading,
    error: state.key === key ? state.error : '', refresh };
}
