import { expect, test, type Page } from '@playwright/test';
import { japaneseAlphabetLessons } from '@smartlingo/content';
import { openKanaFromToday } from './learner-journeys';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

test('French slang is searchable, keeps its history and toggles notebook stars', async ({ page }, info) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  const narrow = info.project.name === 'small-screen';
  if (narrow) await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/today/fr');
  const navigation = page.getByRole('navigation', { name: 'Learning navigation' });
  await expect(navigation.getByRole('button')).toHaveText(['Today', 'Learn', 'Slang', 'Review', 'Report', 'Profile']);
  if (narrow) {
    for (const control of await navigation.getByRole('button').all()) {
      const bounds = await control.boundingBox();
      expect(bounds!.width).toBeGreaterThanOrEqual(44);
      expect(bounds!.height).toBeGreaterThanOrEqual(44);
    }
  } else {
    const language = button(page, 'Change language');
    const navigationOffset = async () => {
      const [nav, chooser] = await Promise.all([navigation.boundingBox(), language.boundingBox()]);
      return nav && chooser ? nav.y - chooser.y : undefined;
    };
    await page.setViewportSize({ width: 1050, height: 1000 });
    await expect.poll(async () => (await navigationOffset()) ?? 0).toBeGreaterThan(500);
    await page.setViewportSize({ width: 1100, height: 1000 });
    await expect.poll(async () => Math.abs((await navigationOffset()) ?? Infinity)).toBeLessThan(15);
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  await button(page, 'Slang').click();
  await expect(page).toHaveURL(/\/slang\/fr$/);
  await expect(button(page, 'Slang')).toHaveAttribute('aria-current', 'page');
  const title = page.getByRole('heading', { name: 'Everyday French & slang' });
  await expect(title).toBeVisible();
  const intro = page.getByTestId('slang-intro');
  const firstPhoto = intro.locator('img');
  await firstPhoto.evaluate(image => (image as HTMLImageElement).decode());
  if (narrow) expect((await title.boundingBox())!.y).toBeLessThan((await firstPhoto.boundingBox())!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: info.outputPath('slang-catalogue.png') });

  const cards = page.getByTestId(/^expression-fr\.slang\./);
  await expect(cards).toHaveCount(12);
  await expect(cards.first().getByText('Informal', { exact: true })).toHaveCount(0);
  await expect(cards.first().getByText('Small talk', { exact: true })).toHaveCount(0);
  const firstTerm = cards.first().getByTestId('slang-term');
  const playbackBounds = (await firstTerm.getByRole('button', { name: /^Listen to / }).boundingBox())!;
  const saveBounds = (await firstTerm.getByRole('button', { name: /^Save / }).boundingBox())!;
  expect(saveBounds.x).toBeGreaterThanOrEqual(playbackBounds.x + playbackBounds.width);
  expect(saveBounds.y).toBeLessThan(playbackBounds.y + playbackBounds.height);
  await button(page, 'Show more expressions').click();
  await expect(cards).toHaveCount(24);
  const search = page.getByRole('textbox', { name: 'Search slang' });
  await search.fill('ca marche');
  await expect(cards.first().getByRole('heading', { name: /ça marche/i })).toBeVisible();
  await search.fill('no-such-expression');
  await expect(page.getByRole('heading', { name: 'No expressions found' })).toBeVisible();
  await button(page, 'Reset search and category').click();

  await button(page, 'Verlan').click();
  await expect(button(page, 'Verlan')).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, 'All expressions')).toHaveAttribute('aria-pressed', 'false');
  await search.fill('relou');
  const card = cards.filter({ has: page.getByRole('heading', { name: /relou/i }) }).first();
  const term = card.getByTestId('slang-term');
  const target = (await term.getByRole('heading').textContent())!;
  await expect(term.getByRole('heading')).toHaveAttribute('lang', 'fr-FR');
  const listen = term.getByRole('button', { name: `Listen to ${target}`, exact: true });
  await expect(listen).toHaveText(target);
  const save = term.getByRole('button', { name: `Save ${target}`, exact: true });
  for (const control of [listen, save]) {
    await expect(control).toBeVisible();
    const bounds = (await control.boundingBox())!;
    expect(bounds.width).toBeGreaterThanOrEqual(44);
    expect(bounds.height).toBeGreaterThanOrEqual(44);
  }
  await expect(save).toHaveText('');
  await expect(save).toHaveAttribute('aria-pressed', 'false');
  await save.focus();
  await expect(save).toBeFocused();
  await page.keyboard.press('Enter');
  const saved = term.getByRole('button', { name: `Unsave ${target}`, exact: true });
  await expect(saved).toBeEnabled();
  await expect(saved).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'Calls & messages').click();
  await search.fill('tkt');
  await expect(cards.first().getByText('Text shorthand')).toBeVisible();
  await expect(button(page, 'Listen to tkt')).toHaveCount(0);
  await button(page, 'Save tkt').click();
  await expect(button(page, 'Unsave tkt')).toHaveAttribute('aria-pressed', 'true');

  await button(page, 'Review').click();
  const notebook = page.getByTestId('notebook-entries');
  await expect(notebook.getByRole('heading', { name: target, exact: true })).toBeVisible();
  await expect(notebook.getByText('Text shorthand')).toBeVisible();
  await expect(button(page, 'Listen to tkt')).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/slang\/fr$/);
  await expect(search).toHaveValue('tkt');
  await expect(button(page, 'Calls & messages')).toHaveAttribute('aria-pressed', 'true');
  await page.goForward();
  await expect(notebook.getByRole('heading', { name: 'tkt', exact: true })).toBeVisible();
  await page.reload();
  await expect(notebook.getByRole('heading', { name: 'tkt', exact: true })).toBeVisible();
  await button(page, 'Slang').click();
  await search.fill('tkt');
  const unsave = button(page, 'Unsave tkt');
  await expect(unsave).toBeEnabled();
  await expect(unsave).toHaveAttribute('aria-pressed', 'true');
  await unsave.press('Space');
  await expect(button(page, 'Save tkt')).toBeEnabled();
  await expect(button(page, 'Save tkt')).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await search.fill('tkt');
  await expect(button(page, 'Save tkt')).toHaveAttribute('aria-pressed', 'false');
  await button(page, 'Review').click();
  await expect(notebook.getByRole('heading', { name: 'tkt', exact: true })).toHaveCount(0);
  await expect(notebook.getByRole('heading', { name: target, exact: true })).toBeVisible();
});

test('the direct slang URL works and the Japanese navigation keeps its existing destinations', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/slang/fr');
  await expect(page.getByRole('heading', { name: 'Everyday French & slang' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Everyday French & slang' })).toBeVisible();
  await page.goto('/today/ja');
  const navigation = page.getByRole('navigation', { name: 'Learning navigation' });
  await expect(navigation.getByRole('button')).toHaveText(['Today', 'Learn', 'Review', 'Report', 'Profile']);
  await openKanaFromToday(page, 'Hiragana', japaneseAlphabetLessons[0]!.title);
  await expect(page.getByText(/Hiragana.*Row 1 of \d+.*Step 1 of 3/)).toBeVisible();
});
