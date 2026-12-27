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

/** Missing metadata belongs to the original French notebook; never rewrite old notes. */
export function notebookLanguage(entry: NotebookEntry): TargetLanguage { return entry.language ?? defaultTargetLanguage; }
