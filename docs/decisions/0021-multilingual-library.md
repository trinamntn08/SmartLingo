# 0021. French and Japanese study paths

The owner expanded the scope beyond beginner French to include Japanese and six stages in both courses. The first release adds 50 compact, original draft lessons per language. Each topic has ten entries with readings, translated examples, a four-turn dialogue, grammar and a usage tip. The [lesson catalogue](../MULTILINGUAL_CATALOGUE.md) records the additions. The [original course](../COURSE_CATALOGUE.md) keeps its IDs, revisions, sequence and teaching materials.

## Course and progress

The learner filters the merged catalogue by language. The course and romaji display choices are optional local preferences. A Japanese vocabulary or personal note has a source ID starting with `ja.`. Earlier notebook IDs continue in French. Both courses use the same event, review and backup stores. The publication count guard allows up to 1,000 lessons within the existing 5 MB learner backup limit. The limit still applies to the whole file.

Today follows the most recently studied lesson in the selected course. Completion counts only for the current revision. A new publication can be resumed with a fresh progress record. After completion the next suggestion follows difficulty, then authored order, wrapping to unfinished lessons. The original course order remains available in the topic sidebar. No lesson is locked. The labels describe the material and confer no test score or qualification.

## Authoring and practice

The [scene format](../../packages/content/src/paths/scene.ts) compiles to the existing validated lesson shape. The two existing activities cover meaning recognition and rebuilding a translated line. The six extra questions use two exact example gaps, one dialogue translation and a three-question vocabulary quiz. Only accepted answers advance the saved count. Each additional attempt has its own event ID and a stable question key within the lesson revision. Incorrect and assisted attempts are retained. The app stores no typed gap answers.

New lessons ship as usable offline drafts. An explicit editor save recalculates questions from changed examples, translations and meanings. The second dialogue line supplies the sentence tokens and stays fixed. Existing published or cached revisions are read without regeneration. Preview remains isolated and publication needs owner action.

The source is original AI-assisted editorial material. French uses broad IPA. Japanese kana record pronunciation, including spoken particles. Web ruby supplies group readings for short kanji expressions, with longer readings on a separate line. Optional romaji is generated locally from kana. Japanese listening uses matching device voices only. French neural audio and AI conversation remain separate opt-in French features. No external media or paid provider is required for the additions.

## Further expansion

Before adding topics compare both the topic outcomes and target forms with the live course. Append new scenes with unique slugs and distinct targets. Treat each existing vocabulary position as a permanent ID within its scene. Never repurpose a saved ID. Changes to released seed payloads require a new revision and the existing prior-fingerprint procedure. Keep dialogue units meaningful, write examples with at least two usable gaps and check that all distractors differ in meaning. Run the catalogue tests, editor checks, desktop and narrow journeys and exported offline suite. Review word senses, register, readings, translations and level estimates with a fluent reviewer before publication.
