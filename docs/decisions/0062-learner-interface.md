# ADR 0062. Lesson-first home and responsive navigation

## Context

The original interface checkpoint `a3124db` started on the French-only app at `2249086`. By delivery, main included a bilingual reader, an expanded catalogue, an Android shell and an updated workshop. Replacing the newer shell would remove the language chooser, course progress and the routes used by saved links.

## Decision

Use the bilingual app as the integration base. Today keeps the guided course recommendation, saved step and Japanese writing options. French Today uses the [Paris café illustration](../MEDIA_SOURCES.md#french-today-illustration). The green book logo, local DM Sans and Inter fonts and shared icons remain consistent with the [logo palette](0060-logo-green-theme.md).

Today shows completed lessons, saved words and reviews due for the current language. It links learners with saved words to their due cards or notebook. Existing local review events determine the counts. The first three topics link to the same catalogue used by Learn. Desktop navigation and the mobile bottom bar retain the current destinations, including Report and the French slang library.

Topic study retains sequential links and offers a direct route to a later unfinished lesson when the immediate next one is already complete. The shortcut respects revisions, topic and language. Completion records study activity. No proficiency rating is implied.

The workshop displays the draft, preview and review steps together. Saved revision checks still guard publication. Voice generation, recording consent, device playback and backup rules remain unchanged.

## Consequences

The exported web download includes one additional decorative image. No storage migration, content publication, server change or app release is involved. The original comparison gallery documents the French-only checkpoint. The integrated version uses the bilingual navigation and current curriculum.
