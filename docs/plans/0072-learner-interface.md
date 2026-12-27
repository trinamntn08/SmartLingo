# Integrating the learner interface

## Outcome

Make the next learning action easy to find, keep progress and review within reach, and preserve the bilingual learner and workshop. See the [integration decision](../decisions/0062-learner-interface.md) and [work log](../WORK_LOG.md#2026-12-28-integrate-the-learner-redesign-with-the-bilingual-app).

## Source and ownership

The French-only redesign at `a3124db` was verified against its original base with 208 tooling and application tests, 85 browser cases, one intentional skip, eight offline cases and a 320px sweep of 25 topics and 123 lesson overviews. Those totals apply only to that checkpoint.

Integration keeps the current language chooser, guided lesson and kana paths, accessible navigation, topic filters, settings disclosures and bilingual workshop. The old stock photo credits page and generator stay retired. The main branch already includes the replacement imagery, media records, typography, offline export and navigation controls. The primary agent owns Today, topic discovery, shared integration and validation. Three UI builders cover lesson study, practice and notebook, and the workshop. An independent reviewer checks the combined change.

## Acceptance checks

- A new learner can start a lesson on Today at narrow widths. A returning learner resumes at the saved step. Featured topic links support keyboard activation and browser Back.
- A saved word produces a review shortcut. A remembered word returns the learner to the notebook shortcut. Language switching scopes counts to the selected language. Unavailable storage must not produce invented totals.
- Completed topic lessons retain sequential navigation. The unfinished shortcut skips completed lessons within the topic while respecting revisions and language.
- Bilingual readings, personal entries, recovery after failed writes, consent and publication safeguards survive the presentation changes.
- Exercise the exported app in Chromium at desktop and phone widths, including offline and Android browser contracts. Physical hardware, live providers and screen reader acceptance are separate checks.

## Verification

The new browser cases in [controls.spec.ts](../../tests/e2e/controls.spec.ts) initially found no Today progress panel or featured links. Both passed on desktop and phone after integration. The [lesson navigation cases](../../apps/learner/tests/lesson-navigation.test.ts) initially lacked the helper and then passed on both fixtures. The [session checkpoint](../SESSION_CHECKPOINT.md) records the current delivery state.
