import { expect, test, type Page } from '@playwright/test';
import { japaneseAlphabetLessons, japaneseLessons } from '@smartlingo/content';
import { guidedLessonButton, openKanaFromToday, openKeyPhrases, openLessonFromTopics, openProfileSection, openTodayStudyOptions } from '../e2e/learner-journeys';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

interface AndroidFixture extends Window {
  androidBridge: object;
  Capacitor: object;
  backupRequests: Array<{ filename: string; contents: string }>;
  completeBackup: (saved: boolean) => void;
  speechRequests: Array<{ text: string; language: string; rate: number; voiceName: string }>;
  speechStops: number;
  completeSpeech?: (error?: string) => void;
}

test.beforeEach(async ({ page }) => {
  // Exercise the JavaScript/native contract in Chromium.
  await page.addInitScript(() => {
    const runtime = window as unknown as AndroidFixture;
    runtime.androidBridge = {};
    runtime.backupRequests = [];
    runtime.speechRequests = [];
    runtime.speechStops = 0;
    runtime.Capacitor = {
      PluginHeaders: [
        { name: 'LearningBackup', methods: [{ name: 'save', rtype: 'promise' }] },
        { name: 'DeviceSpeech', methods: ['getVoices', 'speak', 'stop'].map(name => ({ name, rtype: 'promise' })) },
      ],
      nativePromise(plugin: string, method: string, options: AndroidFixture['backupRequests'][number] | AndroidFixture['speechRequests'][number]) {
        if (plugin === 'DeviceSpeech') {
          if (method === 'getVoices' && 'language' in options) {
            return Promise.resolve({ voices: [{
              voiceURI: 'android:Test voice', name: 'Test voice', lang: options.language, localService: true, default: true,
            }] });
          }
          if (method === 'speak' && 'text' in options) {
            runtime.completeSpeech?.();
            runtime.speechRequests.push(options);
            return new Promise((resolve, reject) => {
              runtime.completeSpeech = error => {
                runtime.completeSpeech = undefined;
                if (error) reject({ message: error }); else resolve(undefined);
              };
            });
          }
          if (method === 'stop') {
            runtime.speechStops++;
            runtime.completeSpeech?.();
            return Promise.resolve();
          }
        }
        if (plugin !== 'LearningBackup' || method !== 'save') return Promise.reject(new Error('Unexpected native call'));
        if (!('filename' in options)) return Promise.reject(new Error('Missing backup filename'));
        runtime.backupRequests.push(options);
        return new Promise((resolve, reject) => {
          runtime.completeBackup = saved => saved ? resolve({ saved: true }) : reject(new Error('Backup save cancelled.'));
        });
      },
    };
  });
});

test('French lessons and Japanese kana use native speech, with voice preferences, stop and retry', async ({ page }) => {
  const requests = () => page.evaluate(() => (window as unknown as AndroidFixture).speechRequests);
  await page.goto('/#/today/fr');
  await guidedLessonButton(page.getByTestId('open-course-panel')).click();
  await openKeyPhrases(page);
  const text = 'bonjour';
  const phrase = button(page, `Listen to ${text}`);
  await phrase.click();
  await expect.poll(requests).toEqual([{ text, language: 'fr-FR', rate: 0.85, voiceName: '' }]);
  await page.evaluate(() => (window as unknown as AndroidFixture).completeSpeech?.());
  await expect(phrase).toBeVisible();

  await button(page, 'Today').click();
  await button(page, 'Change language').click();
  await button(page, 'Learn Japanese').click();
  const alphabetLesson = japaneseAlphabetLessons[0]!;
  await openKanaFromToday(page, 'Hiragana', alphabetLesson.title);
  const character = alphabetLesson.characters[0]!;
  const listen = button(page, `Listen to ${character.kana}`);
  const bundled = page.waitForResponse(response => response.url().includes('/japanese-audio/') && response.request().resourceType() === 'media');
  await page.getByText(character.kana, { exact: true }).click();
  expect((await bundled).ok()).toBe(true);
  expect(await requests()).toHaveLength(1);
  await button(page, 'Profile').click();
  await openProfileSection(page, 'Audio & pronunciation');
  await expect(page.getByText(/Current voice: Test voice \(ja-JP\)/)).toBeVisible();
  await page.getByLabel('Japanese voice', { exact: true }).selectOption(JSON.stringify(['android:Test voice', 'Test voice', 'ja-JP']));
  await button(page, 'Speaking speed: Slow').click();
  await button(page, 'Today').click();
  await openKanaFromToday(page, 'Hiragana', alphabetLesson.title);
  const reference = page.waitForResponse(response => response.url().includes('/japanese-audio/') && response.request().resourceType() === 'media');
  await listen.click();
  expect((await reference).ok()).toBe(true);
  expect(await requests()).toHaveLength(1);

  // If the bundled reference fails, a usable Japanese device voice can still play the vowel.
  await page.route('**/japanese-audio/*.mp3', route => route.abort());
  await expect(listen).toBeVisible();
  await listen.click();
  await expect.poll(async () => (await requests()).at(-1)).toEqual({
    text: character.audioText, language: 'ja-JP', rate: 0.7, voiceName: 'Test voice',
  });
  await button(page, `Stop audio for ${character.kana}`).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as AndroidFixture).speechStops)).toBe(1);
  await listen.click();
  await expect.poll(requests).toHaveLength(3);
  await page.evaluate(() => (window as unknown as AndroidFixture).completeSpeech?.('Install Japanese voice data, then retry.'));
  await expect(page.getByText('Install Japanese voice data, then retry.', { exact: true })).toBeVisible();
  await listen.click();
  await expect.poll(requests).toHaveLength(4);
  await page.evaluate(() => (window as unknown as AndroidFixture).completeSpeech?.());
  await expect(listen).toBeVisible();
  await expect(page.getByText('Install Japanese voice data, then retry.', { exact: true })).toHaveCount(0);
});

test('Android study, navigation and reload retain the shared learner without desktop services', async ({ page, context }) => {
  const apiRequests: string[] = [];
  await context.route('**/127.0.0.1:3001/**', route => {
    apiRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/#/editor');
  await expect(page.getByTestId('language-chooser')).toBeVisible();
  await button(page, 'Learn French').click();
  await expect(page).toHaveURL('/#/today/fr');
  const browseGuided = (await openTodayStudyOptions(page)).getByRole('link', { name: 'Browse guided courses', exact: true });
  await browseGuided.click();
  await expect(page).toHaveURL('/#/learn/fr?view=courses');
  const guided = page.getByTestId('guided-course-catalogue');
  await expect(guided.getByRole('heading', { name: 'Guided courses', exact: true })).toBeVisible();
  await expect(guided.getByRole('link', { name: /^Lesson \d+:/ }).first()).toBeVisible();
  await button(page, 'Close courses').click();
  await expect(browseGuided).toBeFocused();
  const launch = guidedLessonButton(page.getByTestId('open-course-panel'));
  await launch.click();
  const photo = page.getByTestId('dialogue-context-photo').locator('img').first();
  await expect.poll(() => photo.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await openKeyPhrases(page);
  await expect(page.getByRole('heading', { name: 'Key phrases', exact: true })).toBeVisible();
  const savedStep = page.url();
  await page.goBack();
  await expect(button(page, 'Next')).toBeVisible();
  await button(page, 'Today').click();
  await page.reload();
  await launch.click();
  await expect(page).toHaveURL(savedStep);
  await expect(page.getByRole('heading', { name: 'Key phrases', exact: true })).toBeVisible();
  await button(page, 'Learn').click();
  await button(page, 'Speaking').click();
  await expect(page.getByText('Optional AI conversation', { exact: false })).toHaveCount(0);
  await button(page, 'Profile').click();
  await expect(button(page, 'Curriculum tools')).toHaveCount(0);
  await openProfileSection(page, 'Audio & pronunciation');
  await expect(page.getByText('Neural French audio', { exact: true })).toHaveCount(0);
  await openProfileSection(page, 'Offline & backups');
  await expect(page.getByText(/French and Japanese lessons are bundled/)).toBeVisible();
  await expect(button(page, 'Download for offline use')).toHaveCount(0);
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);

  await button(page, 'Change language').click();
  await button(page, 'Learn Japanese').click();
  await page.goto('/#/learn/ja/letters');
  await expect(page.getByTestId('japanese-alphabet')).toBeVisible();
  const lesson = japaneseLessons[0];
  await openLessonFromTopics(page, lesson);
  await openKeyPhrases(page);
  const word = lesson.vocabulary[0];
  const card = page.getByTestId('vocabulary-' + word.id);
  await expect(card.getByText(word.reading!, { exact: true }).first()).toBeVisible();
  const save = button(page, 'Save ' + word.target);
  await save.click();
  const unsave = button(page, 'Unsave ' + word.target);
  await expect(unsave).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(unsave).toHaveAttribute('aria-pressed', 'true');
  await unsave.click();
  await expect(save).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('lesson-stage').getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByTestId('grammar-note')).toBeVisible();
  await expect(page).toHaveURL(/\/grammar$/u);
  await page.reload();
  await expect(page.getByTestId('grammar-note')).toBeVisible();
  await button(page, 'Profile').click();
  await openProfileSection(page, 'Audio & pronunciation');
  await expect(page.getByText(/VOICEVOX/)).toHaveCount(0);
  expect(apiRequests).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('Android export waits for the picker and merges validated v4 learning explicitly', async ({ page }) => {
  await page.goto('/#/today/ja');
  const lesson = japaneseLessons[0];
  const word = lesson.vocabulary[0];
  await openLessonFromTopics(page, lesson);
  await openKeyPhrases(page);
  const saveWord = button(page, 'Save ' + word.target);
  await saveWord.click();
  await expect(button(page, 'Unsave ' + word.target)).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'Profile').click();
  await openProfileSection(page, 'Offline & backups');
  const save = button(page, 'Download learning backup');
  const success = page.getByText(/Learning backup saved to your chosen location/);
  const requests = () => page.evaluate(() => (window as unknown as AndroidFixture).backupRequests);
  await save.click();
  await expect.poll(requests).toHaveLength(1);
  await expect(save).toBeDisabled();
  await expect(success).toHaveCount(0);
  const [exported] = await requests();
  expect(exported.filename).toMatch(/^smartlingo-learning-\d{4}-\d{2}-\d{2}\.json$/);
  expect(JSON.parse(exported.contents)).toMatchObject({
    version: 4,
    notebook: [{ target: word.target, language: 'ja-JP', reading: word.reading }],
  });
  await page.evaluate(() => (window as unknown as AndroidFixture).completeBackup(false));
  await expect(page.getByRole('alert')).toContainText('Backup save cancelled.');
  await expect(success).toHaveCount(0);

  await save.click();
  await expect.poll(requests).toHaveLength(2);
  await page.evaluate(() => (window as unknown as AndroidFixture).completeBackup(true));
  await expect(success).toBeVisible();

  const file = page.getByLabel('Choose a learning backup', { exact: true });
  await file.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
  await expect(page.getByRole('alert')).toContainText('not a supported SmartLingo learning backup');
  await file.setInputFiles({ name: exported.filename, mimeType: 'application/json', buffer: Buffer.from(exported.contents) });
  await expect(button(page, 'Restore backup')).toBeDisabled();
  await page.getByRole('checkbox').check();
  await button(page, 'Restore backup').click();
  await expect(page.getByText('Backup merged successfully', { exact: true })).toBeVisible();
  await expect(page.getByText(/0 added, 1 existing notes kept/)).toBeVisible();
  await button(page, 'Reload learning').click();
  await expect(page).toHaveURL('/#/profile/ja');
  await button(page, 'Review').click();
  await expect(page.getByTestId('notebook-entries').getByRole('heading', { name: word.target, exact: true })).toBeVisible();
});

test('a failed save keeps Android Back on the same step even with forward history', async ({ page }) => {
  await page.goto('/#/today/fr');
  await guidedLessonButton(page.getByTestId('open-course-panel')).click();
  await expect(button(page, 'Next')).toBeEnabled();
  const dialogue = page.url();
  await openKeyPhrases(page);
  await expect(page.getByRole('heading', { name: 'Key phrases', exact: true })).toBeVisible();
  const phrases = page.url();
  await button(page, 'Next').click();
  await expect(page.getByTestId('grammar-note')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(phrases);
  await page.evaluate(() => {
    const add = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (value, key) {
      if (this.name === 'courseEvents' && value.kind === 'navigation') throw new Error('Simulated save failure');
      return add.call(this, value, key);
    };
    const visits: string[] = [];
    window.addEventListener('popstate', () => visits.push(location.href));
    Object.defineProperty(window, 'androidTestBackVisits', { value: visits });
  });
  await button(page, 'Next').click();
  await expect(button(page, 'Retry course save')).toBeVisible();
  await page.evaluate(() => history.back());
  const visits = () => page.evaluate(() => (window as unknown as { androidTestBackVisits: string[] }).androidTestBackVisits);
  await expect.poll(visits).toEqual([dialogue, phrases]);
  await expect(button(page, 'Retry course save')).toBeVisible();
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  expect(await visits()).toEqual([dialogue, phrases]);
  await expect(page).toHaveURL(phrases);
});
