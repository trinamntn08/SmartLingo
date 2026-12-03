---
name: slides
description: Plan and create requested SmartLingo presentations, particularly standalone HTML decks, using an offline catalogue of slide structures, layouts, copy patterns and charts.
---

# Slides

Identify the audience, intended decision or learning outcome, delivery format and available evidence. Follow the requested format. For a PowerPoint or an existing deck, use the available presentation authoring workflow to produce that artifact.

## Look up a slide pattern

From the repository root, search the bundled catalogues with Python 3. The commands read local files and print suggestions.

```sh
python -B -X utf8 .agents/skills/slides/scripts/search-slides.py "workshop" -d strategy
python -B -X utf8 .agents/skills/slides/scripts/search-slides.py "comparison" -d layout
python -B -X utf8 .agents/skills/slides/scripts/search-slides.py "trend" -d chart
python -B -X utf8 .agents/skills/slides/scripts/search-slides.py "benefit" -d copy
```

Add `--json` for structured output. For position-sensitive layout ideas, use `--context --position 2 --total 6`. Treat suggestions as options. Apply the project palette, typography and approved visual sources from `docs/decisions/0060-logo-green-theme.md`, `docs/decisions/0059-teaching-poster-visual-reference.md` and [SmartLingo visual creation](../sll-create-visuals/SKILL.md).

## Build and check the deck

1. Outline one point per slide. A teaching sequence can open with a real situation, model the phrase with a reading and translation, give the learner a turn, and close with feedback. A product walkthrough can introduce a learner goal, show its actual UI, then report an observed outcome. Verify product and curriculum claims against `docs/STATUS.md`.
2. Match each layout to its evidence. Put a short dialogue in reading order. Give comparisons aligned labels, give charts units and sources, and use direct labels or a text summary so the audience can read the takeaway.
3. For standalone HTML, use semantic headings and local assets, wire labelled previous and next controls, and support keyboard navigation. Provide a usable print layout when a printable version is requested. Keep disclosures and draft labels visible on the slides where they matter.
4. Render every slide in the requested format. Inspect projected or full-screen text, accents, kana readings, image crops and clipped content. For HTML, open the delivered file offline and navigate from the first slide to the last and back.

Adapted from ClaudeKit's [slides workflow](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/slides) and its [design-system search and catalogues](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/design-system). The local copy uses a skill-relative catalogue directory and SmartLingo background suggestions.
