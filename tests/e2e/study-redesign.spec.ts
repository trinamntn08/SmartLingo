import { expect, test } from '@playwright/test';

test('Japanese composition commits text before an explicit answer check', async ({ page }) => {
  await page.route('**/127.0.0.1:3001/**', route => route.abort());
  await page.goto('/learn/ja/letters/ja.alphabet.hiragana.a/words');
  const task = page.getByTestId('ja.alphabet.hiragana.a.type');
  const input = task.getByRole('textbox', { name: 'Type your answer', exact: true });
  await input.focus();
  await input.dispatchEvent('compositionstart', { data: '' });
  await input.fill('あお');
  await input.dispatchEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, isComposing: true });
  await input.dispatchEvent('compositionend', { data: 'あお' });
  await expect(input).toHaveValue('あお');
  await expect(task.getByRole('heading', { name: 'Correct', exact: true })).toHaveCount(0);
  await expect(page.getByText('0 of 2 tasks saved.', { exact: true })).toBeVisible();
  await task.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(task.getByRole('heading', { name: 'Correct', exact: true })).toBeVisible();
  await expect(page.getByText('1 of 2 tasks saved.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(task).toContainText('Practice recorded.');
});
