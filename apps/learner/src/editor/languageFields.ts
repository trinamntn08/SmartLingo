import { languageNames, targetLanguages, type TargetLanguage } from '@smartlingo/domain';

type LanguageFields = { gender?: boolean; readings?: string };

const fieldOptions: Partial<Record<TargetLanguage, LanguageFields>> = {
  'fr-FR': { gender: true },
  'ja-JP': { readings: 'Kana reading' },
};

export function curriculumLanguageName(locale: string): string {
  if (locale === 'en') return 'English';
  const language = targetLanguages.find(item => item === locale);
  return language ? languageNames[language] : locale;
}

export function curriculumLanguageFields(locale: string): LanguageFields {
  const language = targetLanguages.find(item => item === locale);
  return (language && fieldOptions[language]) || {};
}
