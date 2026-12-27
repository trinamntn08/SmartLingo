# Session checkpoint

Owner requested a working expansion of at least 50 new topics per language with six stages, discovery and progress. Implemented on `feat/multilingual-topic-library` from clean `2249086`. The commit containing this note is the local checkpoint. The [catalogue](MULTILINGUAL_CATALOGUE.md) and [decision](decisions/0021-multilingual-library.md) describe the material, boundaries and future authoring process.

The local preview now contains 223 lessons. Each course adds 50 topics, 50 lessons, 500 vocabulary entries and 400 graded questions including 150 quiz questions. The existing session and notebook review history remain intact. No owner database access, provider calls, learner migration, remote push or curriculum publication.

## Checks and review

- `npm run check` passed. `npm test` passed with 18 tooling and 196 application tests. Final Playwright run passed 87 desktop and narrow browser cases with one intentional duplicate publication skip.

- Full comparison against the archived starting commit found all 123 original French lessons and their order unchanged. The historical audit command passed with its 120 original lessons and 223 runtime lessons.
- Initial Chromium results exposed narrow header overflow and a resume regression when the editor published a revised lesson. Both were fixed. Read-only review also identified stale quiz answers after changing study text and Japanese kana spelling variants. Draft saves refresh dependent practice, and kana acceptance preserves written particles.
- Exported build prefix `3137f35b9f5d`, 126 files and 9,950,710 bytes. All 10 exported offline cases passed. A separate 320px scripted sweep opened all 100 additions and verified ten cards per bank. Another sweep solved every question, finished all 100 sessions and verified the profile count after reload. Test data stayed in isolated browser contexts.
- Node 24.22.1 and npm 11.9.0. Playwright used system Chromium and temporary configuration under ignored `.tmp` to avoid reserved Cloud ports. Desktop and narrow checks used 8084 and the isolated in-memory API on 3002. Offline fixtures used 3109 with matching test URLs.
- Session workflow used inherited client model and effort for three bounded content authors (French, introductory Japanese, upper Japanese) and a later independent read-only reviewer. No model override. Account usage tool unavailable. No automatic resume configured.

## Remaining limits

The next editorial step is owner or teacher review of the original draft readings, translation nuance, register, cultural notes, answer variants and level estimates before explicit publication. Physical phones, Safari, native apps, assistive technology and audible voice quality remain unverified. Optional provider features still require separate configuration and remain French-only. No deployment requested.
