---
name: brand
description: Review SmartLingo brand identity, tone and messaging across product copy and branded materials. Use for brand briefs, voice guidance, or a consistency audit.
---

# Brand

Start with the exact words or artwork that the audience will see. Record the surface, audience and task. For an audit, inspect the existing implementation or rendered material before proposing edits.

1. Establish the visual references. Use the existing book mark and wordmark in `apps/learner/src/ui/BrandHome.tsx`, the shared roles in `apps/learner/src/ui/designTokens.ts`, and the current colour decision in `docs/decisions/0060-logo-green-theme.md`. The teaching hierarchy and type guidance are in `docs/decisions/0059-teaching-poster-visual-reference.md`.
2. Read the message as an English-speaking adult studying French or Japanese. Use the [voice framework](references/voice-framework.md) to choose a tone for this moment. A lesson launch can name the task (“Order coffee”). A retry can explain what to change (“Use *vous* when speaking to the receptionist”). Match progress claims to the action that actually occurred.
3. Check how the mark reads at its smallest displayed size, how the text wraps, and whether the same action has the same label across the surfaces in scope. Use [SmartLingo visuals](../sll-create-visuals/SKILL.md) for image selection and generation.
4. Return findings with the location, observed wording or visual, suggested correction and reason. For a requested brief, give a short voice chart with a trait, a concrete example and the context in which it fits.

Adapted from the pinned [upstream brand skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/brand).
