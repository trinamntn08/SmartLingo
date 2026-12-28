import { test, expect, type Page } from '@playwright/test';
import { bundledTopicLessons, getLessonPractice } from '@smartlingo/content';
import { romaji } from '@smartlingo/domain';
import { openKeyPhrases, openTopic, openTopicVocabulary } from './learner-journeys';

test.use({ storageState: { cookies: [], origins: [] } });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

for (const id of ['fr.path.album', 'ja.path.trains']) {
  const lesson = bundledTopicLessons.find(item => item.id === id)!;
  const japanese = lesson.language === 'ja-JP';
  const word = lesson.vocabulary[1];
  test(`${lesson.language} new topic discovery, study, typed answers, quiz and saved progress`, async ({ page }, info) => {
    await page.route('**/127.0.0.1:3001/**', route => route.abort());
    if (info.project.name === 'small-screen') await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/');
    await button(page, japanese ? 'Learn Japanese' : 'Learn French').click();
    await button(page, 'Learn').click();
    await button(page, 'New topics').click();
    await expect(button(page, japanese ? 'Topic Everyday greetings' : 'Topic Restaurant')).toHaveCount(0);
    await page.getByLabel('Topic category').selectOption({ label: lesson.category });
    await button(page, lesson.level === 'foundation' ? 'Foundations level' : `${lesson.level} level`).click();
    await page.getByRole('textbox', { name: 'Search lessons' }).fill(japanese ? romaji(word.reading!) : 'pere');
    await button(page, `Topic ${lesson.topic}`).click();
    await button(page, `Open ${lesson.subtitle}`).click();
    await expect(page.getByTestId('dialogue-turn')).toHaveCount(4);
    await openKeyPhrases(page);
    const card = page.getByTestId(`vocabulary-${word.id}`);
    await expect(card).toContainText(word.exampleMeaning);
    if (japanese) {
      await expect(card.locator('ruby rt')).toHaveText(word.reading!);
      await expect(card).toContainText(word.exampleReading!);
      await expect(card.getByTestId('word-pronunciation')).toHaveText(romaji(word.reading!));
      await button(page, 'Hide romaji').click();
      await expect(card.getByTestId('word-pronunciation')).toHaveCount(0);
      await button(page, 'Show romaji').click();
    } else await expect(card).toContainText(word.reading!);
    await button(page, `Save ${word.target}`).click();
    await expect(card).toContainText('to your notebook.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByTestId('lesson-stage').getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByText(lesson.tip!, { exact: true })).toBeVisible();
    await page.getByTestId('lesson-step-picture').click();
    await button(page, lesson.vocabulary[0].target).click();
    await button(page, 'Next').click();
    const tokens = [...lesson.sentenceActivity.tokens];
    let remaining = lesson.sentenceActivity.answers[0];
    while (tokens.length) {
      const index = tokens.findIndex(token => remaining.startsWith(token));
      expect(index).toBeGreaterThanOrEqual(0);
      const token = tokens.splice(index, 1)[0];
      await button(page, token).click();
      remaining = remaining.slice(token.length).trim();
    }
    await button(page, 'Check sentence').click();
    await expect(page.getByRole('heading', { name: 'Lesson complete' })).toHaveCount(0);
    await button(page, 'Practice and review quiz').click();
    const tasks = getLessonPractice(lesson)!.tasks;
    for (const [index, task] of tasks.entries()) {
      const card = page.getByTestId(task.id);
      if (task.mode === 'text') {
        const blank = card.getByRole('textbox', { name: 'Type your answer' });
        const check = card.getByRole('button', { name: 'Check answer' });
        if (!index) {
          await blank.fill('unrelated');
          await check.click();
          await expect(card).toContainText('Try again');
        }
        if (!index) {
          await blank.fill(task.answers.at(-1)!);
          await check.click();
        } else {
          await card.getByRole('button', { name: 'Show word bank' }).click();
          await card.getByRole('button', { name: task.answers[0], exact: true }).click();
        }
      } else if (task.mode === 'choice') {
        await card.getByRole('button', { name: task.answer, exact: true }).click();
      }
      await expect(card).toContainText('Correct');
      if (!index) {
        await expect(page.getByText('1 of 6 tasks recorded')).toBeVisible();
        await page.reload();
        await button(page, 'Practice and review quiz').click();
        await expect(card).toContainText('Practice recorded');
      }
    }
    await expect(page.getByRole('heading', { name: 'Lesson complete' })).toBeVisible();
    await expect(page.getByText(/Practice complete\. Revisit any task/)).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Lesson complete' })).toBeVisible();
    await button(page, 'Practice and review quiz').click();
    for (const task of tasks) await expect(page.getByTestId(task.id)).toContainText('Practice recorded');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const path = bundledTopicLessons.filter(item => item.exercises && item.language === lesson.language);
    const next = path[path.indexOf(lesson) + 1];
    await page.goto(japanese ? '/learn/ja' : '/learn/fr');
    await expect(page.getByText('1 of 50 new lessons complete')).toBeVisible();
    await expect(button(page, `Next topic lesson · ${next.subtitle}`)).toBeVisible();
  });
}

test('long Japanese phrases wrap on a phone and romaji preferences survive reload', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.addInitScript(() => {
    if (!localStorage.getItem('smartlingo.romaji.v1')) localStorage.setItem('smartlingo.romaji.v1', 'off');
    localStorage.setItem('smartlingo.course.v1', 'ja-JP');
  });
  await page.goto('/');
  await expect(button(page, 'Learn')).toBeVisible();
  const lesson = bundledTopicLessons.find(item => item.id === 'ja.path.office-call')!;
  const word = lesson.vocabulary
    .find(entry => entry.target === 'お世話になっております')!;
  const card = page.getByTestId(`vocabulary-${word.id}`);
  await openTopic(page, lesson.topic);
  await openTopicVocabulary(page);
  await expect(card).toBeVisible();
  await expect(card.getByTestId('word-pronunciation')).toHaveCount(0);
  await page.goto('/lesson/ja/ja.path.office-call/vocabulary');
  await expect(card).toBeVisible();
  await expect(card.locator('ruby')).toHaveCount(0);
  await expect(card.getByTestId('word-pronunciation')).toHaveCount(0);
  await button(page, 'Show romaji').click();
  await page.reload();
  await expect(card.getByTestId('word-pronunciation')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Japanese notes from the first topic preview retain the correct review and editing language', async ({ page }) => {
  await page.goto('/today/ja');
  await expect(button(page, 'Review')).toBeVisible();
  await page.evaluate(async () => {
    const database = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('smartlingo-learning');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    try {
      await new Promise<void>((resolve, reject) => {
        const transaction = database.transaction('notebook', 'readwrite');
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.objectStore('notebook').put({
          id: 'notebook.ja.path.trains.w2', sourceEntryId: 'ja.path.trains.w2',
          target: '電車', meaning: 'train', example: '電車で行きます。', updatedAt: new Date().toISOString(),
        });
      });
    } finally { database.close(); }
  });
  await page.reload();
  await button(page, 'Review').click();
  await expect(page.getByText('Japanese → meaning', { exact: true })).toBeVisible();
  await button(page, 'Edit note').click();
  await expect(page.getByRole('textbox', { name: 'Japanese word or phrase', exact: true })).toHaveValue('電車');
  await expect(page.getByRole('textbox', { name: 'Kana reading', exact: true })).toBeEditable();
});
