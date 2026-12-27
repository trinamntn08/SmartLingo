---
name: design
description: Plan SmartLingo design deliverables across multiple formats or search offline identity and logo references. Use for a coordinated brief, branded collateral, or a task spanning several design skills.
---

# Design

Identify the deliverable, its audience and how it will be used. For a set, establish the common mark, type and colour roles once, then specify the dimensions, copy and purpose of each piece. Use the existing SmartLingo identity unless the owner explicitly requests a change.

| Deliverable | Start here |
| --- | --- |
| Identity, voice and consistency | [Brand](../brand/SKILL.md) |
| Component tokens and states | [Design system](../design-system/SKILL.md) |
| A styled learner or workshop screen | [UI styling](../ui-styling/SKILL.md) and [feature delivery](../sll-deliver-feature/SKILL.md) |
| Interaction, layout or accessibility guidance | [UI/UX Pro Max](../ui-ux-pro-max/SKILL.md) |
| Hero image layout, social cover or banner | [Banner design](../banner-design/SKILL.md) |
| Presentation | [Slides](../slides/SKILL.md) |
| Original photos, illustrations and functional icons | [SmartLingo visuals](../sll-create-visuals/SKILL.md) |

## Search the identity references

Use the bundled Python 3 searches from the repository root. They read local CSV catalogs using the standard library. The identity collection covers deliverables, print and digital materials, industry contexts, and mockup composition. The logo collection covers styles, industries and colour descriptions. Treat results as starting points for the requested brief. The approved mark, fonts and semantic colours take precedence when applying it to SmartLingo.

```sh
python -B -X utf8 .agents/skills/design/scripts/cip/search.py "business card" --domain deliverable --json
python -B -X utf8 .agents/skills/design/scripts/logo/search.py "wordmark" --domain style --json
```

Translate relevant results into a brief for the actual surface. For example, a print poster needs a reading distance and trim size, while a lesson cover needs a teaching purpose and phone crop. Review the final pieces together at their displayed sizes so the learner can recognise their relationship.

Adapted from the pinned [upstream design skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/design).
