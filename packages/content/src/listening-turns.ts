import type { Lesson } from '@smartlingo/domain';

// Select a turn carrying the room, time, route or other detail from the study goal.
const frenchCourseListeningTurns = new Map<string, number>([
  ['fr.workshop-check-in.ask-where-to-go', 3],
  ['fr.workshop-check-in.complete-workshop-check-in', 5],
  ['fr.neighbourhood-wayfinding.find-local-service', 3],
  ['fr.neighbourhood-wayfinding.locate-with-landmark', 2],
  ['fr.appointment-changes.move-appointment', 3],
  ['fr.appointment-changes.explain-constraint', 5],
  ['fr.appointment-changes.offer-another-time', 4],
  ['fr.appointment-changes.check-confirmation', 4],
  ['fr.travel-disruptions.understand-disruption', 1],
  ['fr.travel-disruptions.check-alternative', 5],
  ['fr.travel-disruptions.compare-routes', 2],
  ['fr.travel-disruptions.notify-delay', 1],
]);

export function getPreferredListeningTurn(lesson: Lesson | undefined): Lesson['dialogue'][number] | undefined {
  if (!lesson || lesson.status !== 'draft' || lesson.revision !== 1) return undefined;
  const index = frenchCourseListeningTurns.get(lesson.id);
  return index === undefined ? undefined : lesson.dialogue[index];
}
