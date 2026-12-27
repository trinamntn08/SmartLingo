---
name: ui-ux-pro-max
description: Search UI and accessibility guidance for SmartLingo learner and workshop screens, find React Native patterns, or compare a proposed design system with the approved visual direction.
---

# UI UX Pro Max

Start with the task the learner or editor needs to complete. For example, can someone replay a Japanese sentence using a keyboard and return to the same point in the lesson? Search for that interaction first, then look up implementation guidance for the surface.

From the repository root, use Python 3.10 or later. These examples read the local catalogs and write results to the terminal.

```sh
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "keyboard focus" --domain ux
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "accessibility label touch target" --stack react-native
python -B .agents/skills/ui-ux-pro-max/scripts/search.py "language learning education" --design-system -p SmartLingo
```

Use `--help` for the supported domains, stacks and output formats. For print-friendly tokens use `--design-system --tokens css` or `--tokens dtcg`. The latter exports structured JSON. Design-system generation produces a proposal. Use its interaction and layout guidance where it supports the task. SmartLingo's approved logo green, gold accents, DM Sans headings, Inter body, Japanese fallback and teaching feedback govern the result. See `docs/decisions/0059-teaching-poster-visual-reference.md`, `docs/decisions/0060-logo-green-theme.md` and `apps/learner/src/ui/designTokens.ts`. Route new pictures through [sll-create-visuals](../sll-create-visuals/SKILL.md).

For a learner change, verify the specific action with French accents and Japanese readings at the relevant screen sizes. Check keyboard or touch activation, focus, and whether feedback makes sense with colour removed. Use the [cross-platform reference](references/quick-reference.md) or [mobile interaction checklist](references/pro-rules.md) for a closer review. Follow [sll-deliver-feature](../sll-deliver-feature/SKILL.md) when implementing the change.

The search tool and reference catalogs come from [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831). See the [license](LICENSE).
