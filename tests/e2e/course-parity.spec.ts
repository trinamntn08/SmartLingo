import { expect, test } from '@playwright/test';
import { buildCourseStudy, languageCurricula } from '@smartlingo/content';
import { languageNames, targetLanguages } from '@smartlingo/domain';
import { routeHref } from '../../apps/learner/src/app/routes';
import { buildAcceptedSentence, openCourseOutline } from './learner-journeys';

for (const language of targetLanguages) {
  test(`${languageNames[language]} shares the guided reader and saves a supplementary attempt`, async ({ page }) => {
    const [course] = languageCurricula[language].courses;
    const [day] = course.days;
    const { lesson, practice } = buildCourseStudy(course, day);
    const task = practice?.tasks.find(task => task.mode === 'self');
    if (!task || !practice) throw new Error(`Missing an authored self-review task for ${day.id}`);

    await page.goto(routeHref({ kind: 'topics', language }));
    await page.getByRole('button', { name: 'Courses', exact: true }).click();
    await page.getByTestId('guided-course-catalogue').getByRole('link', { name: `Lesson 1: ${day.title}`, exact: true }).click();
    const reader = page.getByTestId('open-course-panel');
    await expect(reader.getByTestId('dialogue-english-transcript')).toBeVisible();
    await expect(reader.getByRole('heading', { name: 'Today’s Can-dos' })).toHaveCount(0);
    await openCourseOutline(reader);
    await expect(reader.getByTestId('course-outline').getByText(`0 of ${course.days.length} lessons complete`)).toBeVisible();
    const disclosure = reader.getByRole('button', { name: 'Course outline', exact: true, expanded: true });
    if (await disclosure.isVisible()) await disclosure.click();
    const next = reader.getByTestId('lesson-stage').getByRole('button', { name: 'Next', exact: true });
    await next.click();
    await next.click();
    await next.click();
    await expect(reader.getByRole('heading', { name: 'Listening practice', exact: true })).toBeVisible();
    await next.click();
    const answer = lesson.vocabulary.find(word => word.id === lesson.pictureActivity.entryId)!;
    await reader.getByRole('button', { name: answer.target, exact: true }).click();
    await next.click();
    await buildAcceptedSentence(page, lesson);
    await expect(reader.getByRole('heading', { name: 'Lesson complete', exact: true })).toBeVisible();

    const supplementary = reader.getByRole('button', { name: practice.checkpoint ? 'Can-do practice and checkpoint' : 'Can-do practice', exact: true });
    await supplementary.click();
    const taskCard = reader.getByTestId(task.id);
    if (task.response === 'write') await taskCard.getByRole('textbox').fill(task.model);
    await taskCard.getByRole('button', { name: task.response ? 'Show model and checklist' : 'Show example reply', exact: true }).click();
    await taskCard.getByRole('button', { name: 'Mark self-review complete', exact: true }).click();
    await page.reload();
    await expect(page).toHaveURL(/\/lesson-sentence$/u);
    await expect(reader.getByRole('heading', { name: 'Lesson complete', exact: true })).toBeVisible();
    await supplementary.click();
    await expect(taskCard).toContainText('Practice recorded.');
  });
}
