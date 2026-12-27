# Task: Redesign the SmartLingo interface

Status: completed
Owner: primary agent

## Outcome
A new or returning learner can choose a lesson directly on Today, switch topics, see translations, practise, review saved words and find settings without losing context. All pages, including the workshop, should be readable with keyboard or touch at 320px through desktop widths. Keep lesson data, progress, provider consent, backup and publication behaviour intact.

## Relevant context
See PROJECT_PLAN.md sections 8–9, AGENTS.md, the supplied visual references and the existing learner and offline browser suites. The request covers the whole running interface.

## Steps and ownership
1. Inspect baseline screens and capture representative before states.
2. Primary owns shared theme, controls, navigation, Today, Explore, Profile and settings, plus integration, manifests, tests and docs. Two UI builders own lesson and vocabulary views, and practice/review/notebook views respectively. A third handles the curriculum editor.
3. Integrate and inspect at desktop, tablet and phone sizes. Use separate read-only review and address findings.

## Validation
Run repository checks, application and browser journeys including the exported offline build. Use local fixtures only. Compare captures and verify keyboard focus, navigation, storage and error states.

## Progress and decisions
Keep warm cream, sunlight yellow, dark ink and green. Prioritise the current lesson and real learner data over marketing copy. Keep the desktop topic rail and compact horizontal topic picker.

## Handoff
The 390px opening screen now shows the lesson, its outcome and action above the bottom navigation. Keyboard shortcuts, progression after completing greetings, recognition review and local data flows have browser coverage. Settings and practice sections stay mounted during jumps. The editor keeps its preview and publication safeguards. See [the checkpoint](../SESSION_CHECKPOINT.md) for checks, environment details and limitations.
