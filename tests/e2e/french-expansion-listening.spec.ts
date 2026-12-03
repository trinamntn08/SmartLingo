import { expect, test } from '@playwright/test';
import { courseLessonStageId } from '@smartlingo/domain';
import { routeHref } from '../../apps/learner/src/app/routes';

const language = 'fr-FR';
const topicId = 'fr.neighbourhood-wayfinding.walk-from-a-crossing';
const courseId = 'fr.open-course-pilot';
const dayId = `${courseId}.day-10`;
const routes = {
  guided: routeHref({ kind: 'course', language, courseId, dayId, sectionId: courseLessonStageId('listening') }),
  topic: routeHref({ kind: 'lesson', language, lessonId: topicId, stage: 'listening' }),
};

for (const [entry, route] of Object.entries(routes)) {
  test(`French expansion checks the route detail in the ${entry} lesson`, async ({ page }) => {
    await page.goto(route);
    const player = page.getByTestId('listening-question-player');
    await expect(player.getByRole('heading', { name: 'Which turning should you take after crossing at the light?' })).toBeVisible();
    await player.getByRole('button', { name: 'The first street on the right', exact: true }).click();
    await player.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(player.getByTestId('listening-feedback')).toContainText('The second street on the right');
    await player.getByRole('button', { name: 'Try again', exact: true }).click();
    await player.getByRole('button', { name: 'Show transcript', exact: true }).click();
    await expect(player).toContainText('Traversez au feu. Puis prenez la deuxième rue à droite.');
    await player.getByRole('button', { name: 'The second street on the right', exact: true }).click();
    await player.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(player.getByTestId('listening-feedback')).toContainText('That’s right.');
  });
}
