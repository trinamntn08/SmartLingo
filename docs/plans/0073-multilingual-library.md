# Six-stage French and Japanese library

## Outcome

Open Learn, filter by language, level or category and finish a topic with saved progress. The [catalogue](../MULTILINGUAL_CATALOGUE.md) describes the 50 lessons in each new path. See the [integration decision](../decisions/0063-multilingual-library.md) for language estimates, authoring, practice and persistence.

## Integration

The original branch started at 2249086 with 123 French lessons. By the merge, main had 185 French and 69 Japanese topic lessons, a bilingual reader, kana, a shared practice engine, guided courses and a newer backup format. Keep those features and append new topic lessons with stable IDs. Preserve the earlier branch’s quiz history, notebook language, reading preference and answer choices. Keep all existing word IDs. Change overlapping examples and give the new neighbor greeting a distinctive name.

## Validation

Compare all earlier topic payloads and guided study days to the main baseline. Verify schema and answer keys for every scene. Try a wrong answer, a typed answer, an assisted answer, a mid-quiz reload, completion, editor changes and offline access. Exercise the reports against the combined language catalogues. See the [work log](../WORK_LOG.md#2026-12-28-merge-the-multilingual-topic-library) for observed results. Language review and publication remain separate.
