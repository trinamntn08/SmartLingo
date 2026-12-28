import { pathLessons } from './paths';
import { scenePractice } from '@smartlingo/domain';
export { lessonCategory } from './categories';
import { getPreferredListeningTurn } from './listening-turns';
import { courseDayProgressRevision, isTargetLanguage, type CourseDay, type Lesson, type LessonPracticeSet, type OpenCourse, type TargetLanguage } from '@smartlingo/domain';
import { buildTopic } from './build-topic';
import { frenchSeedLessons } from './topics/preview-lessons';
import { foodHomeTopics } from './topics/food-home';
import { dailyLifeTopics } from './topics/daily-life';
import { reuseSharedVocabulary } from './shared-vocabulary';
import { orderCourseLessons } from './course-sequence';
import { buildGreetingsLessons } from './topics/greetings';
import { foundationTopics } from './topics/foundations';
import { communicationTopics } from './topics/communication';
import { foodTravelTopics } from './topics/food-travel';
import { studyWorkTopics } from './topics/study-work';
import { experienceTopics } from './topics/experiences';
import { cyclingTopic } from './topics/cycling';
import { householdWasteTopic } from './topics/household-waste';
import { buildOpenCoursePilot } from './open-course-pilot';
import { buildFrenchCourses } from './french-courses';
import { buildExpansion } from './expansion/build';
import { a1Expansion } from './expansion/a1';
import { a2Expansion } from './expansion/a2';
import { b1Expansion } from './expansion/b1';
import { buildRepairLessons, repairTasks } from './topics/french-repairs';
import { everydayPractice } from './french-practice/everyday';
import { foundationPractice } from './french-practice/foundations';
import type { FrenchTransferTask } from './french-practice/types';
import { a1CourseAliases, a1CourseTasks, a1CourseTopics } from './topics/french-course-a1';
import { a2CourseAliases, a2CourseTasks, a2CourseTopics } from './topics/french-course-a2';
import { b1CourseAliases, b1CourseTasks, b1CourseTopics } from './topics/french-course-b1';
import { frenchBriefGrammar } from './french-grammar';
import type { LearnerGrammarNote } from './grammar-note';
import { japaneseBriefGrammar } from './japanese-grammar';
import { japaneseLessons } from './japanese-lessons';
import { japaneseCourse } from './japanese-course';
import { getJapaneseDailyGuide, japaneseDailyGuides, japaneseDailyUnits } from './japanese-daily-practice';
import { frenchCoursePractice } from './daily-course-practice';
import { frenchOpeningStudy } from './french-opening-study';
import { projectCourseStudy, reflectionPractice, selfReviewTask, type CourseStudyMaterial } from './course-study';

export type { FrenchTransferTask } from './french-practice/types';
export { getWordVisual, wordVisuals, type WordVisual } from './visuals';
export { getVocabularyPhoto } from './photos';
export { previousSeedFingerprints } from './seed-baselines';
export { courseSequence, orderCourseLessons } from './course-sequence';
export { frenchCoursePractice } from './daily-course-practice';
export { findSlangExpressions, slangCategories, slangCategoryIds, slangExpressions,
  type SlangCategory, type SlangExpression, type SlangRegister } from './slang';
export { kanaScripts, japaneseAlphabetLessons, japaneseAlphabetNotes,
  type KanaScript, type KanaCharacter, type JapaneseAlphabetLesson } from './japanese-alphabet';

const existingLessons: Lesson[] = reuseSharedVocabulary([
  ...frenchSeedLessons,
  ...foodHomeTopics.flatMap(topic => buildTopic({ ...topic, revision: 3 })),
  ...dailyLifeTopics.flatMap(topic => buildTopic({ ...topic, revision: 3 })),
  ...foundationTopics.flatMap(buildTopic),
  ...foodTravelTopics.flatMap(buildTopic),
  ...studyWorkTopics.flatMap(buildTopic),
  ...communicationTopics.flatMap(buildTopic),
  ...experienceTopics.flatMap(buildTopic),
  ...buildTopic(cyclingTopic),
  ...buildTopic(householdWasteTopic),
]);
const openingLessons = [
  ...buildGreetingsLessons(existingLessons.flatMap(lesson => lesson.vocabulary)),
  ...existingLessons,
];
const courseDrafts = {
  A1: reuseSharedVocabulary(a1CourseTopics.flatMap(buildTopic), openingLessons.flatMap(lesson => lesson.vocabulary), a1CourseAliases),
  A2: reuseSharedVocabulary(a2CourseTopics.flatMap(buildTopic), openingLessons.flatMap(lesson => lesson.vocabulary), a2CourseAliases),
  B1: reuseSharedVocabulary(b1CourseTopics.flatMap(buildTopic), openingLessons.flatMap(lesson => lesson.vocabulary), b1CourseAliases),
};
const originalFrenchLessons = [...openingLessons, ...Object.values(courseDrafts).flat()];
const repairLessons = buildRepairLessons(originalFrenchLessons);
const coreFrenchLessons = [...originalFrenchLessons, ...repairLessons];
const canonicalCards = coreFrenchLessons.flatMap(lesson => lesson.vocabulary);
const expansion = {
  A1: buildExpansion('A1', a1Expansion, canonicalCards),
  A2: buildExpansion('A2', a2Expansion, canonicalCards),
  B1: buildExpansion('B1', b1Expansion, canonicalCards),
};
const addedUnits = Object.values(expansion).flatMap(batch => batch.units);
export const lessons: Lesson[] = orderCourseLessons([...coreFrenchLessons, ...addedUnits.flatMap(unit => unit.lessons)]);
const bundledLessonsById = new Map([...lessons, ...japaneseLessons, ...pathLessons].map(lesson => [lesson.id, lesson]));
const expansionListening = { ...expansion.A1.questions, ...expansion.A2.questions, ...expansion.B1.questions };

export function getExpansionListening(lesson: Lesson) {
  const question = expansionListening[lesson.id];
  const bundled = bundledLessonsById.get(lesson.id);
  if (!question || !bundled || lesson.language !== 'fr-FR' || lesson.status !== 'draft'
    || bundled.revision !== lesson.revision) return undefined;
  if (lesson.dialogue.length === bundled.dialogue.length && lesson.dialogue.every((line, i) => {
    const source = bundled.dialogue[i];
    return line.role === source.role && line.target === source.target && line.meaning === source.meaning;
  })) return question;
}

const briefGrammar = { ...frenchBriefGrammar, ...japaneseBriefGrammar,
  ...expansion.A1.notes, ...expansion.A2.notes, ...expansion.B1.notes };

/** Alternate learner copy for the exact bundled note. Custom and newer notes display as authored. */
export function getLearnerGrammar(lesson: Lesson): LearnerGrammarNote {
  const bundled = bundledLessonsById.get(lesson.id);
  if (lesson.status !== 'draft' || bundled?.revision !== lesson.revision || bundled.language !== lesson.language
    || bundled.grammar.title !== lesson.grammar.title
    || bundled.grammar.explanation !== lesson.grammar.explanation) return lesson.grammar;

  if (lesson.exercises) {
    // Each scene opens with one rule. Keep the remaining examples directly below it.
    const [rule, ...details] = lesson.grammar.explanation.split('. ');
    if (details.length) return { title: lesson.grammar.title, explanation: rule + '.', detail: details.join('. ') };
  }
  return briefGrammar[`${lesson.id}@${lesson.revision}`] ?? lesson.grammar;
}

export { frenchPilotBriefGrammar } from './french-grammar';
export type { GrammarExample, LearnerGrammarNote } from './grammar-note';
export const frenchTopicPractice: Readonly<Partial<Record<string, FrenchTransferTask>>> = {
  ...foundationPractice,
  ...everydayPractice,
  ...a1CourseTasks,
  ...a2CourseTasks,
  ...repairTasks,
  ...expansion.A1.tasks, ...expansion.A2.tasks, ...expansion.B1.tasks,
  ...b1CourseTasks,
};
const frenchDraftRevisions = new Map(lessons.map(lesson => [lesson.id, lesson.revision]));

export function getFrenchTopicPractice(lesson: Lesson): FrenchTransferTask | undefined {
  if (lesson.language === 'fr-FR' && lesson.status === 'draft' && frenchDraftRevisions.get(lesson.id) === lesson.revision) {
    return frenchTopicPractice[lesson.id];
  }
}

export const restaurantLesson = lessons.find(lesson => lesson.id === 'fr.restaurant.customer')!;
const french = buildFrenchCourses(buildOpenCoursePilot(openingLessons.flatMap(lesson => lesson.vocabulary)), courseDrafts,
  frenchTopicPractice, repairLessons, { A1: expansion.A1.units, A2: expansion.A2.units, B1: expansion.B1.units });
export const frenchCourses = french.courses;
export const [openCoursePilot] = frenchCourses;
export const frenchCourseLessonsByDay = french.lessonsByDay;

interface LanguageCurriculum {
  courses: readonly [OpenCourse, ...OpenCourse[]];
  topicLessons: readonly Lesson[];
  topicPractice?: (lesson: Lesson) => LessonPracticeSet | undefined;
  topicTimeEstimate?: (lesson: Lesson) => string | undefined;
  studyMaterial: (course: OpenCourse, day: CourseDay) => CourseStudyMaterial | undefined;
  outlineUnits?: ReadonlyMap<string, OpenCourse['units']>;
}

const japaneseLessonsByDay = new Map(japaneseCourse.days.map(day =>
  [day.id, bundledLessonsById.get(`ja.lesson.day-${day.dayNumber}`)]));
const japanesePracticeByDay = new Map(japaneseDailyGuides.map(guide => [guide.dayId, {
  tasks: [...guide.tasks, ...guide.checkpoint],
  checkpoint: guide.checkpoint.length > 0, prerequisites: guide.preparation, revisit: guide.review,
}] satisfies [string, LessonPracticeSet]));

export const languageCurricula: Readonly<Record<TargetLanguage, LanguageCurriculum>> = {
  'fr-FR': {
    courses: frenchCourses, topicLessons: [...lessons, ...pathLessons.filter(lesson => lesson.language === 'fr-FR')],
    topicPractice(lesson) {
      if (lesson.exercises) return scenePractice(lesson);
      const transfer = getFrenchTopicPractice(lesson);
      return transfer && { tasks: [selfReviewTask(`${lesson.id}.transfer`, transfer.prompt, transfer.modelTarget,
        transfer.modelMeaning, [transfer.check])] };
    },
    topicTimeEstimate: lesson => getFrenchTopicPractice(lesson) && '10–12 min with practice',
    studyMaterial(course, day) {
      const authored = frenchCourseLessonsByDay.get(day.id);
      const material = authored ? {
        ...authored, durationMinutes: 12,
        sentenceActivity: { ...authored.sentenceActivity, id: `${day.id}.sentence` },
        grammarNote: getLearnerGrammar(authored),
        preferredListeningTurn: getPreferredListeningTurn(authored),
      } : frenchOpeningStudy(course, day, courseDayProgressRevision(course, day));
      if (!material) return undefined;
      return { ...material, practice: reflectionPractice(day),
        guide: { objectives: [day.outcome] }, relatedLessonIds: frenchCoursePractice[day.id] ?? (authored && [authored.id]) };
    },
  },
  'ja-JP': {
    courses: [japaneseCourse], topicLessons: [...japaneseLessons, ...pathLessons.filter(lesson => lesson.language === 'ja-JP')],
    topicPractice: lesson => scenePractice(lesson) ?? lesson.japanesePractice,
    outlineUnits: new Map([[japaneseCourse.id, japaneseDailyUnits]]),
    studyMaterial(_course, day) {
      const authored = japaneseLessonsByDay.get(day.id);
      if (!authored) return undefined;
      const guide = getJapaneseDailyGuide(day.id);
      const practice = japanesePracticeByDay.get(day.id) ?? authored.japanesePractice;
      return {
        ...authored, grammarNote: getLearnerGrammar(authored), japanesePractice: practice, practice,
        guide: guide && { objectives: guide.canDos, preparation: guide.preparation, review: guide.review,
          details: [{ label: 'Script focus', text: guide.script }, { label: 'Register', text: guide.register }] },
        checkpointIds: guide?.checkpoint.map(task => task.id),
        relatedLessonIds: [authored.id],
      };
    },
  },
};

export const bundledTopicLessons = Object.values(languageCurricula).flatMap(curriculum => curriculum.topicLessons);

export function getLessonPractice(lesson: Lesson): LessonPracticeSet | undefined {
  return isTargetLanguage(lesson.language) ? languageCurricula[lesson.language].topicPractice?.(lesson) : undefined;
}

export function getLessonTimeEstimate(lesson: Lesson): string | undefined {
  return isTargetLanguage(lesson.language) ? languageCurricula[lesson.language].topicTimeEstimate?.(lesson) : undefined;
}

export function courseOutlineUnits(course: OpenCourse) {
  return course.units ?? languageCurricula[course.language].outlineUnits?.get(course.id);
}

export function buildCourseStudy(course: OpenCourse, day: CourseDay) {
  const material = languageCurricula[course.language].studyMaterial(course, day);
  if (!material) throw new Error(`Missing study material for ${day.id}`);
  return projectCourseStudy(course, day, material);
}

export function buildCourseLesson(course: OpenCourse, day: CourseDay) {
  return buildCourseStudy(course, day).lesson;
}

export function coursePracticeTasks(courses: readonly OpenCourse[]) {
  return new Map(courses.flatMap(course => course.days.flatMap(day => {
    const tasks = languageCurricula[course.language].studyMaterial(course, day)?.practice?.tasks;
    return tasks?.length ? [[day.id, tasks] as const] : [];
  })));
}

export type { CourseStudyGuide } from './course-study';
export { getPreferredListeningTurn } from './listening-turns';

export { japaneseCourse, japaneseLessons, japaneseDailyUnits };
export { japaneseDailyGuides, getJapaneseDailyGuide, type JapaneseDailyGuide } from './japanese-daily-practice';
export { currentJapaneseStudyExplanation } from './japanese-study-copy';
