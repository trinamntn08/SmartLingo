# Redesign the bilingual study interface

## Outcome and ownership

An adult learner can start or resume, hear and save a phrase alongside its translation, and find it in the correct notebook. An editor can distinguish the language, dirty draft, saved preview and explicit publication. Preserve content, routes and persistent records. Follow the [implementation brief](../WHOLE_APP_UI_REDESIGN_PROMPT.md) and [brand direction](../decisions/0060-logo-green-theme.md).

The primary owns shared tokens, controls, integrated verification and delivery. Three UI builders own navigation and discovery, study and practice, and utilities and workshop respectively. Review the combined result independently. No new visual assets are needed for instruction.

## Walkthrough and coverage

The starting build was 91f53198cb5b. Chromium at 390 × 844 and 1440 × 1000 used disposable first-use contexts. From language choice, start French, advance from dialogue, save bonjour, leave, continue at the saved vocabulary step, open Review. Then open Japanese Today, start the first guided dialogue, browse Hiragana, open its first row and enter the workshop through Profile. Retain the populated pre-change fixture for comparison after rebuilding.

| Surface and action | Baseline observation and design intent |
| --- | --- |
| Language chooser and language menu | Both choices have separate text and photos. The desktop introduction competes with the choices. Give the images equal space and keep labels outside them. |
| Desktop header, compact navigation and skip links | Current destination is visible. Preserve shortcut focus, Back/Forward, deep links, compact Android reading controls and language-specific entries. |
| Today and study options | The actual lesson title is smaller than the Today heading. Give the recommendation priority and keep alternatives within reach. |
| Learn directory, course picker and unit outline | Course links, topic search and side rail can compete at intermediate widths. Make a directory of real choices with current location, filters and return focus. |
| Topic lessons, word lists and Slang | Use the same row hierarchy for scanning results. Keep situation filters, register, examples and reversible saving. |
| Guided and topic readers, supplementary practice | On phones English follows the whole dialogue. Pair each turn and translation, keep Japanese readings close and leave direct step links exposed. |
| Vocabulary, grammar, picture/meaning match and sentence building | Preserve directly visible explanations. Keep phrase, audio, meaning and save control together. Distinguish correction, hint and successful recall. |
| Listening, media library, scripted speaking, optional conversation | Retain stop and question position across the library, partner/model roles and an explicit provider/recording action. |
| Hiragana, Katakana, recognition and typed words | Study cards separate target and sound. Keep independent hit areas, row state and editable composition before submission. |
| Review and notebook, personal words, note editing and recall | On a phone the queue follows the whole saved list. Offer a direct route to practice and a separate search and edit area. Preserve language-scoped records. |
| Report, topics and history | Many untouched topics have equal weight with actual study. Lead with recorded study, allow exploration and distinguish assisted practice. |
| Profile, voice settings, offline readiness, backup/restore and credits | Nested cards repeat borders. Group existing capabilities by task, with clear outcomes and recoverable errors. |
| Workshop search, revision selection, draft, preview and publication | Process tiles delay phone access to editing. Distinguish the saved version, dirty fields and approval. Use disposable publication data. |
| Loading, missing links, failed storage, missing audio and optional services | Retain existing recovery actions and feedback. Keep text and ordinary study usable without providers. |

## Baseline reconciliation

Current source includes the brief at 222bbd11938530a3e118dc45845c8f7e9bf1d27d, skills at d8cc5f4, French content at cc8f7edb66f90c9561f1f10f7b53e11491440dab, reader cleanup at a579cf8b302e344d2ff1fe847a8cb9410b23ba04, green theme at da34b6e34ef1f6162eaf209b96b2d483ba1296cc and shared courses at a70d5e8ed90ec7a21c64335469589c13bb3b8962. The [browser preview integration](0064-local-browser-preview.md) traces the adapted catalogue, kana, sidebar and notebook from 072f5e626ec1c46baee568c2dfb455e1994df67e. Original redesign 563fdaa01b8d56cc4c0baf971b9f2664b26212f8 and bilingual content 47eebafdf5050cad95549ffe49204d94fc053c39 are adapted at af5c4ff9b2503ad05e89fd7c0e0c15a5e994af99. Slang 1068589290305171539f327c5e7e043e6b992444 is adapted at 5b82a24e1649f6701c647bfe84ed97606d216189. Hosted c88bc4127c6ab857d0d3b2bc85c65e366b4412fe is a separate deployment. No pending whole-app implementation was found among the 117 heads.

## Verification

Run the repository and TypeScript checks, unit, browser, offline and Android contract suites. Inspect 360, 390, 768 and 1440 px, breakpoint transitions, keyboard focus, 200% zoom, IME handling, saved data, explicit publication and failure paths. Rebuild from reconciled main and compare served bytes with the export at port 8082. Record limitations for hardware and assistive technology separately.

## Paused checkpoint

Owner requested a pause at 23:46 CET on 3 December. The task branch checkpoint saves work in progress. Repository checks, TypeScript and whitespace checks passed. Full unit and browser suites, offline and Android contracts, visual comparisons, independent review and delivery remain pending.

| Area | Work saved | Resume here |
| --- | --- | --- |
| Shared patterns | Control geometry, hover and focus states, reading width, model feedback styling and paper treatment | Inspect touch targets, contrast and focus visibility at each breakpoint and under zoom. |
| Choice and Today | Updated language-photo layout, Today masthead and course recommendation | Walk Start and Continue and check actual saved-step wording. Finish navigation, options, catalogue, topic and Slang layouts. |
| Reader | French and Japanese dialogue now pairs each target line with its reading where available, translation and replay. Reader heading, step focus, vocabulary and study layouts have changed. | Existing split-transcript selectors and column assertions still expect the old layout. Update the walkthrough and relevant browser tests to check each turn, language and replay behavior. Finish lesson practice, listening, speaking and kana, including IME and audio cleanup. |
| Review and utilities | Notebook and recall layout, studied-topic report, Profile groups, audio preferences, backup and offline section styling | Verify empty, populated and filtered notebooks, editing, reload, language isolation, report details, unavailable services and recovery. |
| Workshop | Phone and desktop baseline captured against the in-memory curriculum API | Implement selection, draft, preview and publication layout. Test failures and publish only to the fixture. |

The primary checkout holds the branch. All pre-change images, two disposable populated browser fixtures and the walkthrough script are in the ignored local directory `.tmp/study-redesign/`. The contact sheets are `before-390.jpg` and `before-1440.jpg`. For future comparisons the script uses port 3072 for the in-memory API and the original build uses `dialogue-english-transcript`; the saved source uses `bilingual-dialogue` and `dialogue-turn`. Preserve these baseline files until after comparison. At the pause, the normal owner preview remained on the pre-redesign export.

## Resumed implementation on 4 December

Merged current main's advisory/status records while retaining the saved redesign. Three UI builders used exposed `gpt-6.1-sol` at High effort for disjoint discovery, practice and workshop/utility ownership. Independent read-only review uses exposed `gpt-6-astra` at High, following the repository routing preferences. The primary owns controls, reader, tests and integration. Account usage unavailable.

| Surface | Implemented and inspected |
| --- | --- |
| Choice and Today | Equal language photography, separate labels, practical recommendation and one Start/Continue action. Existing platform-specific starting points retained. |
| Shared reader | Each turn groups role, target, reading when available, English and replay; shared study list groups word, meaning, example and reversible save. Visible step heading and direct six-step navigation preserve focus and exact resume. |
| Learn, topics and courses | Ordered divider rows, current unit/lesson cues, wrapped search/section controls and 44-unit topic targets. Filters and scroll survive a lesson return. Slang keeps its register/usage context, categories and offline capture. |
| Kana and practice | Independent character, reading and speaker targets; wrapping sound groups; clear recognition/recall, listening prompt/transcript/answer and speaking-role hierarchy. Optional conversation/recording stays separately identified. |
| Review and utilities | Saved-word search/edit and recall remain distinct, recorded study leads Report, and Profile groups audio, downloads/backups, curriculum and credits. Empty, long-list and failure states retain recovery controls. |
| Workshop | Search/language/selection context, saved revision and unsaved state, grouped draft fields, saved-revision preview and explicit review/publication. Native web checkbox supports Space and whole-row activation. Both existing language paths retained. |

Initial checks passed repository/TypeScript, 51 tooling and 330 application tests, plus 22 focused reader browser cases. Both original populated fixtures kept every store record byte-for-byte across load/resize, resumed vocabulary and retained the saved word. Disposable browser audits covered discovery, kana/listening/speaking and workshop/utilities at 360, 390, 768 and 1440 px, including 320 px Slang and keyboard topic focus return. Chromium Japanese composition and commit-before-check behavior passed; physical IME/device checks remain distinct.

The broad web run passed 207 cases and intentionally skipped two duplicate publication writers; 25 cases loaded the prior copy/layout/focus expectations or encountered live reload during editing. After correcting those expectations and stabilizing source, all 25 passed in the rerun. Two new Japanese composition cases passed separately: 234 distinct active web cases are covered across the runs. All ten exported Android contracts passed. Independent review found only a malformed resume separator, now corrected and verified; independent TypeScript passed. A stable-source editor-return check and publication rerun retained the expanded Curriculum tools panel.

Seven screens passed 200% CSS reflow with reduced motion and no document/content overflow. Actual native browser zoom remains unverified: the Windows helper twice returned a Chrome window ownership mismatch. Physical-device/IME and screen-reader behavior are also unverified. These limits are distinct from the tested Chromium composition events and CDP composition sequence.

Offline verification passed 34 cases initially; the two desktop/phone cases referencing the photo's former location passed after scoping that assertion to main. All 36 offline cases are covered across those runs. Final export `19f752f6c2a347fe0dfeaddbbe1f9a8e184164f926ef48c7304be52b117fc74f` contains 823 files and 22,533,084 bytes; every served asset on port 8082 matched its hash and size. Fresh disposable contexts at 390 and 1440 px walked language choice, French start/save/exact resume/review, Slang, Japanese dialogue/kana and the workshop. The workshop used only the isolated in-memory test API. Before/after review evidence is retained locally under `.worktrees/study-redesign-review/`; transient verification files and test processes are retired at delivery. The primary export/server remain in use for owner review.
