# 0063. French and Japanese study paths

The owner expanded the scope beyond beginner French to include Japanese and six stages in both courses. The first release adds 50 compact, original draft lessons per language. Each topic has ten entries with readings, translated examples, a four-turn dialogue, grammar and a usage tip. The [lesson catalogue](../MULTILINGUAL_CATALOGUE.md) records the additions. The [original course](../COURSE_CATALOGUE.md) keeps its IDs, revisions, sequence and teaching materials.

## Course and progress

The shared bilingual learner appends the two paths to the existing language catalogues. Earlier guided courses, kana lessons and topic drafts keep their identities. The language and romaji preferences remain local. Early Japanese notebook entries with `ja.path.` or `ja.personal.` source IDs predate the language field. Read them as Japanese unless an explicit language is present. Retain the French default for other old notes. Recognize old path exercise keys as practice attempts during storage reads and backup imports. Backups allow up to 1,000 published lessons within the existing 5 MB file limit.

Today retains its existing guided recommendations. In Learn, the suggested new topic follows the latest current-revision activity within the selected language. After completion, continue in difficulty and authored order, wrapping to unfinished lessons. No lesson is locked. The six stages describe the selected material and confer no test score or qualification. Original Japanese lessons retain their earlier task labels.

## Authoring and practice

The [scene format](../../packages/content/src/paths/scene.ts) compiles to the existing validated lesson shape. The two existing activities cover meaning recognition and rebuilding a translated line. The six extra questions use two exact example gaps, one dialogue translation and a three-question vocabulary quiz. Show the six questions under **Practice and review quiz** after sentence building. Both typed and word-bank responses use the shared answer checker. A new topic completes when the learner has studied the vocabulary and solved all eight questions. Other lessons retain their existing completion rules. Each additional attempt has its own event ID and a stable question key within the lesson revision. Incorrect and assisted attempts are retained. The app stores no typed gap answers.

New lessons ship as usable offline drafts. An explicit editor save recalculates questions from changed examples, translations and meanings. The second dialogue line supplies the sentence tokens and stays fixed. Existing published or cached revisions are read without regeneration. Preview remains isolated and publication needs owner action.

The source is original AI-assisted editorial material. French uses broad IPA. Japanese kana record pronunciation, including spoken particles. Web ruby supplies group readings for short kanji expressions, with longer readings on a separate line. Optional romaji is generated locally from kana. Audio and optional conversation use the existing language-aware services. No external media or paid provider is required for the additions.

## Further expansion

Before adding topics compare both the topic outcomes and target forms with the live course. Append new scenes with unique slugs and distinct targets. Treat each existing vocabulary position as a permanent ID within its scene. Never repurpose a saved ID. Changes to released seed payloads require a new revision and the existing prior-fingerprint procedure. Keep dialogue units meaningful, write examples with at least two usable gaps and check that all distractors differ in meaning. Run the catalogue tests, editor checks, desktop and narrow journeys and exported offline suite. Review word senses, register, readings, translations and level estimates with a fluent reviewer before publication.
