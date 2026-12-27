import { expect, type Locator, type Page } from '@playwright/test';
import type { LearnerGrammarNote } from '@smartlingo/content';
import { normalizeAnswer, type Lesson } from '@smartlingo/domain';

export function guidedLessonButton(scope: Locator | Page) {
  return scope.getByRole('button', { name: /^(?:Start lesson|Continue lesson|Revisit lesson|Open course)$/ });
}

export async function openTodayStudyOptions(page: Page) {
  await expect(page.getByTestId('today-next-step')).toBeVisible();
  const name = /^Explore (French|Japanese)$/u;
  const disclosure = page.getByRole('button', { name, expanded: false });
  if (await disclosure.isVisible()) await disclosure.click();
  return page.getByRole('navigation', { name });
}

export async function openTodayCourse(page: Page, title: string) {
  const name = title.replace(/^French ([A-C][12]):\s*/u, '$1 · ');
  await (await openTodayStudyOptions(page)).getByRole('link', { name, exact: true }).click();
}

export async function openKanaTopicFromToday(page: Page, script: 'Hiragana' | 'Katakana') {
  const writing = page.getByRole('navigation', { name: 'Japanese writing', exact: true });
  await writing.getByRole('link', { name: script, exact: true }).click();
}

export async function openKanaFromToday(page: Page, script: 'Hiragana' | 'Katakana', lessonTitle: string) {
  await openKanaTopicFromToday(page, script);
  await page.getByRole('button', { name: `Open ${lessonTitle}`, exact: true }).click();
}

export async function openKeyPhrases(page: Page) {
  await page.getByRole('button', { name: /^(?:Review key phrases|Next)$/ }).first().click();
}

export async function openGrammar(page: Page) {
  await page.getByRole('navigation', { name: 'Lesson steps' }).getByRole('link', { name: 'Grammar', exact: true }).click();
}

export async function studyKeyPhrasesAndOpenMatch(page: Page) {
  await page.getByTestId('lesson-stage').getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByTestId('lesson-step-grammar')).toHaveAttribute('aria-current', 'step');
  await page.getByTestId('lesson-step-picture').click();
}

export async function expectGrammarNote(card: Locator, note: LearnerGrammarNote) {
  await expect(card.getByRole('heading', { name: note.title, exact: true })).toBeVisible();
  if (!note.example) {
    await expect(card.getByTestId('grammar-explanation')).toHaveText(note.explanation);
    return;
  }
  const { detail } = note;
  const secondExample = detail && typeof detail !== 'string' ? detail : undefined;
  const examples = secondExample ? [note.example, secondExample] : [note.example];
  await expect(card.getByTestId('grammar-target')).toHaveText(examples.map(example => example.target));
  await expect(card.getByTestId('grammar-meaning')).toHaveText(examples.map(example => example.meaning));
  if (typeof detail === 'string') await expect(card.getByTestId('grammar-detail')).toHaveText(detail);
  if (secondExample?.label) await expect(card.getByText(secondExample.label, { exact: true })).toBeVisible();
}

export async function openTopicVocabulary(page: Page) {
  const toggle = page.getByRole('button', { name: 'Topic vocabulary', exact: true });
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
}

export async function openProfileSection(page: Page, name: string) {
  const toggle = page.getByRole('button', { name, exact: true });
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
}

export async function openCourseOutline(panel: Locator) {
  const disclosure = panel.getByRole('button', { name: 'Course outline', exact: true, expanded: false });
  if (await disclosure.isVisible()) await disclosure.click();
  await expect(panel.getByTestId('course-outline')).toBeVisible();
}

/** Browse a topic through Learn. */
export async function openTopic(page: Page, name: string) {
  await page.getByRole('button', { name: 'Learn', exact: true }).click();
  const lessons = page.getByRole('button', { name: 'Lessons', exact: true });
  await lessons.click();
  await expect(lessons).toHaveAttribute('aria-selected', 'true');
  const allTopics = page.getByRole('button', { name: 'All topics', exact: true });
  if (await allTopics.isVisible()) await allTopics.click();
  await page.getByRole('button', { name: `Topic ${name}`, exact: true }).click();
}

export async function openLessonFromTopics(page: Page, lesson: Pick<Lesson, 'topic' | 'subtitle'>) {
  await openTopic(page, lesson.topic);
  await page.getByRole('button', { name: `Open ${lesson.subtitle}`, exact: true }).click();
}

/** Select the Restaurant journey explicitly, independent of the fresh Today suggestion. */
export async function openRestaurant(page: Page) {
  await openTopic(page, 'Restaurant');
  await page.getByRole('button', { name: 'Open At the restaurant', exact: true }).click();
  await openKeyPhrases(page);
}

export async function selectListeningLesson(listening: Locator, lesson: Pick<Lesson, 'title'>) {
  const chooser = listening.getByRole('button', { name: 'Change lesson', exact: true });
  await chooser.click();
  await listening.getByRole('textbox', { name: 'Search listening lessons', exact: true }).fill(lesson.title);
  await listening.getByRole('button', { name: lesson.title, exact: true }).click();
  await expect(chooser).toHaveAttribute('aria-expanded', 'false');
}

export async function openListeningFilters(library: Locator) {
  const filters = library.getByRole('button', { name: 'Filters', exact: true });
  if (await filters.isVisible()) {
    await expect(filters).toHaveAttribute('aria-expanded', 'false');
    await filters.click();
    await expect(filters).toHaveAttribute('aria-expanded', 'true');
  }
}

export async function expectPairedFrenchDialogue(scope: Locator, lines: readonly { target: string; meaning: string }[]) {
  const dialogue = scope.getByTestId('bilingual-dialogue');
  await expect(dialogue).toBeVisible();
  const turns = dialogue.getByTestId('dialogue-turn');
  await expect(turns).toHaveCount(lines.length);
  for (const [index, line] of lines.entries()) {
    const turn = turns.nth(index);
    await expect(turn.locator('[lang="fr-FR"]')).toHaveText(line.target);
    await expect(turn.locator('[lang="en"]')).toHaveText(line.meaning);
    await expect(turn.getByRole('button', { name: `Listen to ${line.target}`, exact: true })).toBeVisible();
    const order = await turn.locator('[lang="fr-FR"], [lang="en"]').evaluateAll(elements =>
      elements.map(element => element.getAttribute('lang')));
    expect(order).toEqual(['fr-FR', 'en']);
    const target = await turn.locator('[lang="fr-FR"]').boundingBox();
    const meaning = await turn.locator('[lang="en"]').boundingBox();
    expect(meaning!.y).toBeGreaterThanOrEqual(target!.y + target!.height);
  }
  return dialogue;
}

export async function expectDialoguePhoto(scope: Locator, filename: string) {
  const photo = scope.getByTestId('dialogue-context-photo');
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.locator('img').evaluateAll((images, name) => images.some(image =>
    image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0 && image.src.endsWith(`/learning-scenes/${name}`),
  ), filename)).toBe(true);
  const photoBox = await photo.boundingBox();
  const dialogueBox = await scope.getByTestId('bilingual-dialogue').boundingBox();
  expect(photoBox!.y + photoBox!.height).toBeLessThanOrEqual(dialogueBox!.y);
}

export async function buildAcceptedSentence(page: Page, lesson: Lesson) {
  const remaining = [...lesson.sentenceActivity.tokens];
  let answer = normalizeAnswer(lesson.sentenceActivity.answers[0]);
  // Preserve punctuation inside the answer when a tile ends a clause.
  const prefix = (token: string) => normalizeAnswer(`${token}…`).slice(0, -1);
  while (remaining.length) {
    const index = remaining.findIndex(token => answer === normalizeAnswer(token) || answer.startsWith(`${prefix(token)} `));
    if (index < 0) throw new Error(`Cannot build ${lesson.id}: ${answer}`);
    const token = remaining.splice(index, 1)[0];
    await page.getByRole('button', { name: token, exact: true }).click();
    answer = answer.slice(prefix(token).length).trimStart();
  }
  await page.getByRole('button', { name: 'Check sentence', exact: true }).click();
}
