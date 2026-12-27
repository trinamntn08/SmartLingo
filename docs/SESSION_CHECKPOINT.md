# Session checkpoint

## Request and result

The owner requested a full UI redesign for clients learning French. Implemented on `feat/learner-ui` from clean `2249086`. The commit containing this note is the local checkpoint. See the [plan](plans/0025-learner-interface.md), [design decision](decisions/0021-learner-interface.md) and [asset sources](MEDIA_SOURCES.md). No change to learning storage, lesson content, provider contracts or publication rules. No deployment, push, paid provider or owner database access.

## Review and validation

- Three UI builders handled lessons, practice/review and the editor. A separate read-only reviewer found low-contrast input boundaries. Restored a darker outline across text fields and selects. All four used the exposed gpt-6.1-sol model with high effort for lessons, practice/review and review, medium for the editor. Primary handled shared components, integration and verification.
- Repository checks and TypeScript passed. The tooling suite passed 18 tests and the application suite passed 190. Full desktop and small-screen Chromium run passed 85 with one deliberate duplicate-publication skip. Exported offline suite passed all 8. The local browser runner used installed system Chromium with temporary configs on 8084 and 4102 and the isolated in-memory test API. The offline fixture and its hardcoded URLs used the same port substitution. No tracked server, permissions or assertions were relaxed.
- In the follow-up keyboard pass, disabled sentence tokens retained a stale focus border. Switched to browser focus styling. Moved the quiet button border into the shared stylesheet after two tests caught an inline style taking precedence. All 16 controls and greetings cases then passed, including the new token and navigation checks. Final web build has 131 files, 10,127,291 bytes, prefix `11715ae8a7ab`.
- A 320px browser sweep opened all 25 bundled topic pages and 123 lesson word overviews with no horizontal overflow or page errors. Both fresh-download and offline greetings cases passed again against the final export.
- Reviewed desktop, tablet and phone captures, including loaded and disconnected editor states, notebook editing, practice, settings and credits. The separate comparison gallery uses a clean browser and bundled lesson data. Verification covers Chromium and synthetic or isolated fixtures. Physical devices, Safari, assistive technology, live services and actual listening quality remain unverified.

## Handoff

Ready for owner visual review of the redesigned Today, first lesson, Review and editor. The original Cloud setup notes remain in the base revision. No automatic resume configured. Usage was unavailable throughout this session, with no usage tool exposed.
