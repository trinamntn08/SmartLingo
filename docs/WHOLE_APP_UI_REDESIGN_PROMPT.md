# Rework the whole SmartLingo interface

Implement a cohesive UI redesign across SmartLingo’s French and Japanese learner, the shared Android learner surfaces and the local curriculum workshop. The audience is an English-speaking adult learning to handle a real situation. Design for the moment they open the app on a phone, find where they left off, hear a phrase, try it and understand what to do next. On desktop, give them a comfortable place to read, browse and edit. Deliver working screens in the existing app and a verified local preview.

## Start with the running product

Follow the root `AGENTS.md` workflow. Start from the verified current bilingual source. Read `docs/STATUS.md`, the visual direction in `PROJECT_PLAN.md`, and the two design decisions numbered 0059 and 0060. Trace destinations from `apps/learner/src/app/LearnerApp.tsx`, navigation from `apps/learner/src/dashboard/LearnerNavigation.tsx`, and the workshop from `apps/learner/src/editor/CurriculumEditor.tsx`. Current route definitions and visible controls determine the inventory.

Walk one first-use journey and one returning journey before editing. Include French guided study, Japanese kana and the workshop. Capture comparable phone and desktop views with disposable local data. Record each reachable surface, its primary action and one observed problem or reason to keep its current layout. Include overlays, panels, error states and routes reachable only through a lesson or Profile. Use that inventory to track redesign coverage through delivery.

## Use the repository design skills

Read and apply `$ui-ux-pro-max`, `$design-system` and `$ui-styling`. Use `$brand` for voice and identity, `$sll-create-visuals` for any new imagery and `$sll-deliver-feature` for implementation. Consult the local catalog about an observed interaction, then look up its React Native implementation. For example, run these from the repository root.

```sh
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "navigation back preserves state" --domain ux
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "keyboard focus return modal" --domain ux
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "Japanese IME composition enter" --domain ux
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "accessibility label touch target" --stack react-native
```

Translate relevant findings into observable behavior. After closing a course picker, keyboard focus returns to its trigger. After confirming a Japanese input-method candidate with Enter, the text remains available to edit and the learner can explicitly submit it. For any broader design-system query, select recommendations that support the approved SmartLingo identity and adult study workflow.

## Visual direction

Use the teaching poster’s reading order as the organizing idea. A small context label tells the learner where a phrase belongs. The target phrase is the strongest element. Its reading, translation and explanation sit close enough to read as one unit. A short action row gives the learner access to listening, saving or practice. Make this hierarchy recognizable in French and Japanese, from a single vocabulary row to a full lesson.

- Use the original green-and-gold book mark at its existing proportions. Use logo green `#145448` for primary actions, dark ink `#193A31` for reading, warm paper `#FCFAF5` for the canvas and gold `#F2C45C` sparingly for emphasis. Use pale green for selection. Give success and retry distinct wording and symbols.
- Use bundled DM Sans for headings, Inter for body and controls, and the existing Japanese fallback. Set reading widths by the text. Leave room above and below Japanese readings and allow long French phrases and English controls to wrap. Keep the poster’s faint dots in open margins and dense text on quiet surfaces.
- Give each screen one clear starting point. Use a list for finding a lesson, a generous reading column for studying it, and aligned rows for comparing progress. Use dividers, type and spacing before adding another card. Give each heading, badge, photograph and line of copy a job. Keep interface copy in English.
- Reuse approved homepage photography and contextual lesson media where they identify a language, scene or teaching target. Preserve useful crops on phones and reserve image dimensions while loading. Follow `docs/MEDIA_SOURCES.md` and the existing icon system for new work. Keep ordinary study assets available offline.

## What each part of the app must let someone do

| Surface | Design and acceptance intent |
| --- | --- |
| Language chooser and navigation | Give French and Japanese equal prominence. Keep each label readable independently of the photo. Show the selected language and destination. Keep the desktop shell, compact navigation, Today options and topic rail from competing for the same space. Preserve skip links, deep links, Back, Forward and the existing platform-specific destinations. |
| Today | Put the recommended lesson or exact resume point first, with its practical outcome and one Start or Continue action. Use the remaining space for relevant alternatives. A new learner can find the platform-appropriate Japanese starting point. A returning learner reaches the saved step in one action. |
| Learn, Courses, topics and French Slang | Let a learner choose structured study or browse by topic. Design course and unit outlines for scanning many real lessons, including completed, current and available ones. Keep topic search, filters, vocabulary, skills and French Slang reachable through their existing routes. Returning from a lesson restores the prior selection and scroll position. |
| Shared lesson reader and vocabulary | Put the situation and bilingual dialogue first. Give the active step most of the available space and keep direct step navigation discoverable. Put replay beside the line it speaks. Group word, reading, meaning, example, translation and save action. Show study explanations directly. Preserve recall reveals and hints during practice. Keep the retired “Today’s Can-dos” panel out of the reader. |
| Practice, listening and speaking | Give matching, sentence building, listening, guided speaking and role selection a clear prompt, response area and feedback. Preserve French phrase reconstruction and Japanese meaning selection. Expose play, replay, stop, transcript and retry where supported. Leaving a player stops its audio. Returning from the media library restores the question. Keep optional conversation and recording actions clearly distinct from ordinary playback and scripted practice. |
| Japanese writing | Keep Hiragana and Katakana reachable from Learn. Give each character, reading and audio control enough room for independent activation. Support study, recognition and typed recall, including existing reading and pronunciation options. Test a long row, a voiced character and real Japanese composition. |
| Review and notebook | Make finding a saved expression, adding or editing a personal word, and starting due review easy to distinguish. Show the active language, saved state and rating choices. Design both an empty notebook and a long filtered list. Verify a saved word survives reload and appears in the correct language. |
| Report | Lead with what the learner actually studied, then expose topic detail and history on demand. Make metric labels understandable without their icons or colours. Preserve the difference between lesson completion, supported practice and independent recall. Use only measures the app records. |
| Profile and utilities | Group language, audio, available voice settings, offline readiness, backups, workshop entry and credits by task. Give backup and restore clear labels, file outcomes and recovery messages. Verify the controls and explanatory copy against the capabilities of local web and bundled Android. |
| Local curriculum workshop | Make lesson search, selected language, draft fields, saved revision, preview and publication visually distinct. On desktop use the space for selection and editing. On a phone preserve a clear sequence between them. Show unsaved changes, validation failures and the revision being previewed wherever the existing editor supports those states. Exercise publication with isolated test data. |

## Implement in a sequence that exposes problems early

1. Establish shared type, spacing, colour, contrast, widths, focus treatment and control states in `apps/learner/src/ui/designTokens.ts`, `theme.ts` and the existing shared controls. Keep feature-specific layout in the feature that owns it. Reuse existing route, audio, persistence and curriculum contracts.
2. Carry one French journey from Today through a lesson, replay, save and Review. Exercise the same shared components with a Japanese lesson containing readings. Use both journeys to refine the shell and reader before applying the patterns to the remaining screens.
3. Finish the full inventory, including secondary routes and the editor. For each interactive component inspect applicable default, selected, focused, pressed, busy, disabled, empty, error and offline states. Show a recovery action when the user can take one.
4. Preserve stable lesson and content IDs, course positions, notebooks, revision history, backups, learning events and local storage. Verify a populated fixture created before the redesign. Navigation or resizing alone must never record a completion, submit an answer or start recording. Use local fixtures for optional provider paths.

## Verify the result

- Inspect representative layouts at 360, 390, 768 and 1440 CSS pixels and at 200% browser zoom. Check the actual breakpoint transitions as well. A learner must be able to read a complete phrase, reach the primary action, and operate the last row above phone navigation with the keyboard open. Check text contrast, visible focus, reduced motion, meaningful control names, touch targets of at least the project’s 44-unit minimum and a logical screen-reader order.
- Exercise keyboard-only navigation, modal dismissal and focus return, browser Back and Forward, copied lesson links, refresh and offline reopening of a downloaded nested route. Test an incorrect answer, a hint and a correct retry. Inspect a disabled audio source and an unavailable optional service. Explain what the learner can still do.
- Use `docs/TESTING.md` and the existing Playwright suites. Run `npm run check`, `npm test`, `npm run build:web`, `npm run test:e2e`, `npm run test:offline` and `git diff --check`. Exercise the shared compact Android layout using the documented Android contract check. Distinguish browser, emulator and physical-device observations in the handoff.
- Compare before and after at the same viewport and lesson state. Show representative evidence for language choice, Today, the reader in each language, kana, Review and the workshop. For each, say what became easier to find, read or operate. Record any unverified device or assistive-technology checks explicitly.
- Finish the repository’s reviewed branch and main delivery. Rebuild the shared local preview at `http://localhost:8082`, verify the served build against the export and walk the two study journeys there. Report the preview, verified revisions, checks and remaining limitations. Deployment, APK distribution and live curriculum publication follow their own owner-authorized workflows.
