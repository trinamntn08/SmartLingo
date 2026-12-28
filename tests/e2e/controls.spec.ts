import { openRestaurant } from './learner-journeys';
import { test, expect, type Locator } from '@playwright/test';

async function expectStableFocus(button: Locator) {
  await button.scrollIntoViewIfNeeded();
  const before = await button.boundingBox();
  expect(before).not.toBeNull();
  await button.focus();
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  await expect(button).toHaveCSS('outline-width', '3px');
  expect(await button.boundingBox()).toEqual(before);
}

test('keyboard focus preserves narrow action geometry and opens the chosen lesson', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/today/fr');
  const course = page.getByTestId('open-course-panel');
  const start = course.getByRole('button', { name: 'Start lesson', exact: true });
  await expectStableFocus(start);
  await start.press('Enter');
  await expect(course.getByTestId('lesson-stage-heading')).toHaveText('Read a conversation');

  const next = course.getByTestId('lesson-stage').getByRole('button', { name: 'Next', exact: true });
  await expectStableFocus(next);
  await next.press('Enter');
  await expect(course.getByTestId('lesson-stage-heading')).toHaveText('Key phrases');
});

test('Today opens due cards and keeps saved words separate by language', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/today/fr');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const progress = page.getByTestId('today-progress');
  await expect(button('Start lesson')).toBeInViewport();
  await expect(progress).toContainText('Words saved');
  await expect(button('Start review')).toHaveCount(0);
  await openRestaurant(page);
  await button('Save bonjour').click();
  await expect(page.getByText('Saved bonjour to your notebook.', { exact: false })).toBeVisible();
  await button('Today').click();
  await expect(progress).toContainText(/1\s*Words saved/);
  await button('Start review').press('Enter');
  await expect(page.getByRole('heading', { name: 'Review saved words' })).toBeVisible();
  await button('Reveal meaning').click();
  await button('Remembered').click();
  await expect(page.getByText('You’re up to date for today.')).toBeVisible();
  await button('Today').click();
  await expect(button('My notebook')).toBeVisible();
  await expect(progress).toContainText(/0\s*Reviews due/);
  await button('Change language').click();
  await button('Learn Japanese').click();
  await expect(progress).toContainText(/0\s*Words saved/);
  await expect(button('My notebook')).toHaveCount(0);
});

test('Today topic shortcuts open the selected language and respect Back', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  for (const language of ['fr', 'ja']) {
    await page.goto('/today/' + language);
    const topics = page.getByRole('navigation', { name: 'Featured topics' }).getByRole('link');
    await expect(topics).toHaveCount(3);
    const destination = await topics.first().getAttribute('href');
    expect(destination).toMatch(new RegExp('^/learn/' + language + '/topics/'));
    await topics.first().press('Enter');
    await expect(page).toHaveURL(destination!);
    await page.goBack();
    await expect(page).toHaveURL('/today/' + language);
    await expect(topics.first()).toBeVisible();
  }
});
