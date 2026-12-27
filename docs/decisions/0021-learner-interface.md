# ADR 0021. Lesson-first home and responsive navigation

## Context

The owner requested a full interface redesign. In the 390px baseline, the brand, two rows of tabs and the topic strip occupied 268px before the first heading. The opening screen separated the lesson title from its action. The catalogue required scrolling through a whole word bank to find a lesson.

## Decision

Today places the learner's current lesson, outcome and primary action in one panel. Session counts, notebook totals and due cards use existing local data. After a saved session, the learner can open the next unfinished lesson in this topic or revisit the completed one. The editor preview stays isolated. This shortcut follows catalogue order and adds no events, placement tests, locks or proficiency claims.

The main destinations move to a bottom bar under 800px. Retain the full list of topic shortcuts in a desktop rail and the horizontal strip on smaller screens. Make whole topic tiles actionable. Keep vocabulary before lessons with a jump to the lesson list. Section shortcuts give keyboard and touch users a direct route through long settings and practice screens while preserving mounted forms.

Keep warm cream, white, yellow and green with shared controls, compact headings and local assets. See [media sources](../MEDIA_SOURCES.md). Device speech, explicit neural generation, consent, backups and curriculum publication retain their separate responsibilities.

## Consequences

The exported web download includes the font, artwork and licence files. Responsive checks in Chromium cover the web beta. Physical devices, Safari, assistive technology and listening quality still need direct review. No storage or server contract changes.
