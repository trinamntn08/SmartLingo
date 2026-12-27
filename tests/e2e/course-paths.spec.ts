import { test, expect, type Page } from '@playwright/test';
import { pathLessons } from '@smartlingo/content';
import { romaji } from '@smartlingo/domain';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

for (const id of ['fr.path.album', 'ja.path.trains']) {
  const lesson = pathLessons.find(item => item.id === id)!;
  const japanese = lesson.language === 'ja-JP';
  const word = lesson.vocabulary[1];
  test(`${lesson.language} discovery, typed and assisted recall, quiz resume and separate review`, async ({ page }, info) => {
    await page.route('**/127.0.0.1:3001/**', route => route.abort());
    if (info.project.name === 'small-screen') await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/');
    if (japanese) await button(page, 'Japanese').click();
    await button(page, 'Explore').click();
    if (!japanese) {
      await button(page, 'New topics').click();
      await expect(button(page, 'Explore Everyday greetings and politeness →')).toHaveCount(0);
    }
    await page.getByLabel('Topic category').selectOption({ label: lesson.category });
    await button(page, lesson.level === 'foundation' ? 'Foundations level' : `${lesson.level} level`).click();
    const search = page.getByRole('textbox', { name: 'Search lessons' });
    await search.fill(japanese ? romaji(word.reading!) : 'pere');
    await button(page, `Explore ${lesson.topic} →`).click();
    const card = page.getByTestId(`vocabulary-${word.id}`);
    if (japanese) {
      await button(page, 'Show romaji').click();
      await expect(card.locator('ruby rt')).toHaveText(word.reading!);
      await expect(card.getByText(romaji(word.reading!), { exact: true })).toBeVisible();
    } else await expect(card.getByText(`/${word.reading}/`, { exact: true })).toBeVisible();
    await button(page, `Save ${word.target}`).click();
    await expect(button(page, `Save ${word.target}`)).toBeDisabled();
    await button(page, `Open ${lesson.subtitle}`).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await button(page, 'Continue to dialogue →').click();
    await expect(page.getByText(lesson.tip!, { exact: true })).toBeVisible();
    await button(page, 'Try meaning practice →').click();
    await button(page, lesson.vocabulary[0].target).click();
    await button(page, 'Build a sentence →').click();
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
    await button(page, 'Continue →').click();
    const items = lesson.exercises!;
    const blank = page.getByRole('textbox', { name: 'Missing word or phrase' });
    await blank.fill('unrelated');
    await button(page, 'Check answer').click();
    await expect(page.getByText(/Check the spelling/)).toBeVisible();
    await blank.fill(items[0].kana ?? items[0].answer);
    await button(page, 'Check answer').click();
    await button(page, 'Next question →').click();
    await page.reload();
    await button(page, 'Continue your lesson →').click();
    await expect(page.getByRole('heading', { name: items[1].prompt, exact: true })).toBeVisible();
    await button(page, 'Show word bank').click();
    for (const [index, item] of items.entries()) {
      if (!index) continue;
      await button(page, item.answer).click();
      await button(page, index === 2 ? 'Start review quiz →' : index === 5 ? 'See results →' : 'Next question →').click();
    }
    await button(page, 'Finish and save session').click();
    await expect(page.getByText('Session saved', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Next lesson ·/ })).toBeVisible();
    await page.reload();
    await expect(button(page, 'Start next lesson →')).toBeVisible();
    await button(page, 'Review').click();
    await expect(page.getByTestId('notebook-entries').getByText(word.target, { exact: true })).toBeVisible();
    await button(page, japanese ? 'French' : 'Japanese').click();
    await expect(page.getByText('A fresh page.', { exact: true })).toBeVisible();
    await button(page, 'Today').click();
    await expect(page.getByText(/^0 of \d+ lessons completed$/)).toBeVisible();
  });
}

test('advanced topics and Japanese device playback stay within the chosen course', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(globalThis, 'speechSynthesis', { configurable: true, value: {
      getVoices: () => [{ lang: 'fr-FR' }, { lang: 'ja-JP' }], cancel() {},
      speak: (phrase: SpeechSynthesisUtterance) => {
        sessionStorage.setItem('test-locale', phrase.lang);
        phrase.onend?.({} as SpeechSynthesisEvent);
      },
    } });
    Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', { configurable: true, value: class {} });
  });
  await page.goto('/');
  await button(page, 'Japanese').click();
  await button(page, 'Practice').click();
  await expect(page.getByTestId('french-practice')).toHaveCount(0);
  await button(page, 'N1 level').click();
  const lesson = pathLessons.find(item => item.level === 'N1')!;
  await button(page, `Explore ${lesson.topic} →`).click();
  await button(page, `Listen to ${lesson.vocabulary[0].target}`).click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('test-locale'))).toBe('ja-JP');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
