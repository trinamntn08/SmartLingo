import type { NotebookEntry } from './learning';

export const targetLanguages = ['fr-FR', 'ja-JP'] as const;
export type TargetLanguage = typeof targetLanguages[number];
export const defaultTargetLanguage: TargetLanguage = 'fr-FR';
export const languageRouteCodes: Record<TargetLanguage, string> = { 'fr-FR': 'fr', 'ja-JP': 'ja' };
export const languageNames: Record<TargetLanguage, string> = { 'fr-FR': 'French', 'ja-JP': 'Japanese' };

export function isTargetLanguage(language: string): language is TargetLanguage {
  return targetLanguages.some(candidate => candidate === language);
}

export function asTargetLanguage(language: string): TargetLanguage {
  return isTargetLanguage(language) ? language : defaultTargetLanguage;
}

// The early library preview used Japanese source IDs before notes had a language field.
export function notebookLanguage(entry: NotebookEntry): TargetLanguage {
  if (entry.language) return entry.language;
  return /^ja\.(path|personal)\./.test(entry.sourceEntryId) ? 'ja-JP' : defaultTargetLanguage;
}
