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
