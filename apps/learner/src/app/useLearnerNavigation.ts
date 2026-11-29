import { useEffect, useMemo, useRef } from 'react';
import { asTargetLanguage, type CatalogueLevel, type Lesson, type TargetLanguage } from '@smartlingo/domain';
import type { LearnerTab } from '../dashboard/LearnerNavigation';
import type { LearnMode } from '../learn/LearningHub';
import { findKanaTopic } from '../alphabet/kanaTopics';
import { useNavigation, useVisitState } from './WebNavigation';
import { topicRouteKey, type AppRoute, type LessonStage } from './routes';

export function tabRoute(tab: LearnerTab, language: TargetLanguage): AppRoute {
  switch (tab) {
    case 'Learn': return { kind: 'topics', language };
    case 'Slang': return language === 'fr-FR' ? { kind: 'slang', language } : { kind: 'unavailable' };
    case 'Today': return { kind: 'today', language };
    case 'Review': return { kind: 'review', language };
    case 'Report': return { kind: 'report', language };
    case 'Profile': return { kind: 'profile', language };
  }
}

export function learnRoute(mode: LearnMode, language: TargetLanguage, topic?: string): AppRoute {
  const practiceTopic = language === 'ja-JP' && findKanaTopic(topic) ? undefined : topic;
  switch (mode) {
    case 'Listening & videos': return { kind: 'listening', language, topic: practiceTopic };
    case 'Speaking': return { kind: 'speaking', language, topic: practiceTopic };
    case 'Lessons': return { kind: 'topics', language, topic };
  }
}

export function useLearnerNavigation({ preferred, active, blocked, onChooseLanguage, lessons }: {
  preferred: TargetLanguage | null; active: boolean; blocked: boolean;
  onChooseLanguage: (language: TargetLanguage) => void; lessons: Lesson[];
}) {
  const { route: current, visit, navigate, backTo } = useNavigation();
  const lastLearnerRoute = useRef<AppRoute>({ kind: 'home' });
  if (current.kind !== 'editor') lastLearnerRoute.current = current;
  const route = lastLearnerRoute.current;
  const language = 'language' in route ? route.language : preferred;
  const choosing = route.kind === 'languages' || (route.kind === 'home' && !language);
  const [search, setSearch] = useVisitState<{ query: string; level: CatalogueLevel }>('topic-search', { query: '', level: 'All' });
  const lesson = route.kind === 'lesson' ? lessons.find(item => item.id === route.lessonId && item.language === route.language) : undefined;
  const topicKey = 'topic' in route ? route.topic : undefined;
  const selectedTopic = useMemo(() => {
    if (!topicKey) return lesson?.topic ?? null;
    const kanaTopic = route.kind === 'topics' && language === 'ja-JP' ? findKanaTopic(topicKey) : undefined;
    if (kanaTopic) return kanaTopic.name;
    const matches = new Set(lessons.filter(item => item.language === language && topicRouteKey(item.topic) === topicKey).map(item => item.topic));
    return matches.size === 1 ? [...matches][0]! : topicKey;
  }, [lessons, language, route.kind, topicKey, lesson?.topic]);
  const tab: LearnerTab = route.kind === 'review' ? 'Review' : route.kind === 'profile' ? 'Profile' : route.kind === 'report' ? 'Report'
    : route.kind === 'slang' ? 'Slang' : route.kind === 'today' || route.kind === 'home' ? 'Today' : 'Learn';
  const learnMode: LearnMode = route.kind === 'listening' ? 'Listening & videos'
    : route.kind === 'speaking' ? 'Speaking' : 'Lessons';

  useEffect(() => {
    if (active && current.kind === 'home' && !blocked) navigate(language ? { kind: 'today', language } : { kind: 'languages' }, { replace: true });
  }, [active, blocked, current.kind, language, navigate]);

  function selectTopic(topic: string | null) {
    if (language) navigate({ kind: 'topics', language, topic: topic ? topicRouteKey(topic) : undefined });
  }

  function chooseLanguage(next: TargetLanguage) {
    if (blocked) return;
    onChooseLanguage(next);
    navigate({ kind: 'today', language: next });
  }

  function exitLesson(studyDay?: Extract<AppRoute, { kind: 'course' }>) {
    if (!language) return;
    if (studyDay) { backTo(studyDay, undefined, true); return; }
    const topic = lesson?.topic && topicRouteKey(lesson.topic);
    backTo({ kind: 'topics', language, topic }, previous => previous.kind === 'topics'
      && previous.language === language && (!previous.topic || previous.topic === topic), true);
  }

  return { route, visit, language, choosing, tab, lesson, selectedTopic, learnMode,
    navigate: (next: LearnerTab) => { if (language) navigate(tabRoute(next, language)); },
    selectTopic,
    selectLearnMode: (mode: LearnMode) => { if (language) navigate(learnRoute(mode, language, topicKey ?? (selectedTopic ? topicRouteKey(selectedTopic) : undefined))); },
    openLearnMode: (mode: LearnMode) => { if (language) navigate(learnRoute(mode, language)); },
    openLesson: (next: Lesson, stage?: LessonStage) => navigate({
      kind: 'lesson', language: asTargetLanguage(next.language), lessonId: next.id, stage,
    }),
    exitLesson, chooseLanguage,
    changeLanguage: () => navigate({ kind: 'languages' }),
    chooseHome: () => navigate({ kind: 'languages' }),
    catalogueSearch: { ...search,
      onQueryChange: (query: string) => setSearch(current => ({ ...current, query })),
      onLevelChange: (level: CatalogueLevel) => setSearch(current => ({ ...current, level })),
    },
  };
}
