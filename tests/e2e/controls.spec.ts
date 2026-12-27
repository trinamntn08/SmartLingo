import { test, expect, type Locator } from '@playwright/test';

async function expectStableFocus(button: Locator) {
  await button.scrollIntoViewIfNeeded();
  const before = await button.boundingBox();
  expect(before).not.toBeNull();
  await button.focus();
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('border-color', 'rgb(36, 105, 68)');
  expect(await button.boundingBox()).toEqual(before);
}

test('keyboard focus preserves narrow action geometry and opens the chosen lesson', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/');
  const explore = page.getByRole('button', { name: 'Explore lessons', exact: true });
  await expectStableFocus(explore);
  await explore.press('Enter');
  await expect(page.getByRole('textbox', { name: 'Search lessons', exact: true })).toBeVisible();

  const topic = page.getByRole('button', { name: 'Topic Restaurant', exact: true });
  await topic.scrollIntoViewIfNeeded();
  await topic.click();
  const open = page.getByRole('button', { name: 'Open At the restaurant', exact: true });
  await expectStableFocus(open);
  await open.press('Enter');
  await expect(page.getByRole('button', { name: /Continue to dialogue/ })).toBeEnabled();
});

test('Today, review and topic shortcuts keep the next action accessible', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await expect(button('Start greetings practice')).toBeInViewport({ ratio: 1 });
  await button('Start greetings practice').press('Enter');
  const main = page.getByRole('main');
  await expect(main).toBeFocused();
  await button('Save bonjour').click();
  await expect(button('Save bonjour')).toContainText('In notebook');
  await button('Today').click();
  await button('Start review').click();
  await expect(page.getByText('1 card due', { exact: true })).toBeVisible();
  await button('Reveal meaning').click();
  await button('Remembered').click();
  await expect(page.getByText('You’re up to date for today.')).toBeVisible();
  await button('Today').click();
  await expect(button('My notebook')).toBeVisible();
  await button('Topic Everyday greetings and politeness').click();
  await button('Jump to lessons').press('Enter');
  await expect(page.getByRole('heading', { name: 'Short lessons' })).toBeInViewport();
  await button('Back to vocabulary').press('Enter');
  await expect(page.getByRole('textbox', { name: 'Search lessons' })).toBeInViewport();
});

test('practice and settings shortcuts bring the requested section into view', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Practice').click();
  await button('Jump to lesson practice').click();
  await expect(page.getByRole('textbox', { name: 'Search lessons', exact: true })).toBeInViewport();
  await button('Profile').click();
  await button('Backup & restore').press('Enter');
  await expect(button('Download learning backup')).toBeInViewport();
  await button('Back to settings').click();
  await expect(page.getByRole('heading', { name: 'Profile & settings' })).toBeInViewport();
});
