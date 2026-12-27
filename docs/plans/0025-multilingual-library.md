# Task: six-stage French and Japanese library

Implemented by the primary agent and curriculum authors.

## Outcome
Choose a course, discover an appropriate topic, study it and finish practice offline. Keep the 123 French drafts intact and add at least 50 original ten-entry lessons per course with reusable practice, reading support, review and progress.

## Relevant context
See PROJECT_PLAN sections 4–7, CONTENT_GUIDE, ARCHITECTURE and the owner's expanded scope. Difficulty is an estimate. Publication stays explicit.

## Steps and ownership
Primary owns the shared scene and lesson contracts, integration, discovery, study, tests and documentation. Curriculum authors own separate source modules for French and two Japanese bands. Independent review covered learning, content, persistence and responsive layout.

## Validation
Check counts, duplicates, readings, exercise construction, progress and compatibility. Run repository, application, browser and offline checks, covering narrow and desktop screens.

## Progress and decisions
Started from clean 2249086. No Japanese course at baseline. Reuse lesson IDs and revision-scoped events, add stable new IDs.

## Handoff
The [catalogue](../MULTILINGUAL_CATALOGUE.md) covers 50 new topics per language. The [decision](../decisions/0021-multilingual-library.md) describes the two scales, identifiers, exercise generation and storage. Comparison against the original Git tree confirmed complete payload and order preservation for 123 French lessons. All 100 additions were completed in a clean browser on the 320px production export, with 100 saved sessions after reload. Offline tests include a cold launch with advanced material in both languages.

Review caught and resolved stale derived keys after editing, kana spelling support, a small-screen header overflow and an old-revision resume regression. See the [checkpoint](../SESSION_CHECKPOINT.md) for combined suite results and remaining device and editorial review.
