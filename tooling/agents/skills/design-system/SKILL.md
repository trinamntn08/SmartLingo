---
name: design-system
description: Specify SmartLingo design tokens, shared component variants and interaction states. Use when a change spans controls, screens or both language paths.
---

# Design system

Start with one affected component, its callers, and the behavior they share. For a single layout adjustment, use the [UI styling workflow](../ui-styling/SKILL.md).

1. Trace the existing value from `apps/learner/src/ui/designTokens.ts` through `apps/learner/src/ui/theme.ts` to a rendered control. The [upstream token architecture](references/token-architecture.md) explains how raw values, purpose-based names and component styles relate. Its CSS examples illustrate the pattern. SmartLingo stores its shared values in TypeScript.
2. Name the purpose that needs to change. For instance, a keyboard focus ring uses `colors.focusRing` and the widths in `designTokens.focus`. A card's padding can use the existing spacing scale. Add a shared value when multiple callers need the same meaning. Keep feature-specific layout on the owning component.
3. Write down what the user sees, hears and can activate in each applicable state. Use the existing button variants and state props in `apps/learner/src/ui/controls.tsx` as a working example.

| State | Check in the component |
| --- | --- |
| Default and selected | Show the current choice and expose its state through the control. |
| Keyboard focus and pressed | The focus ring stays visible around a selected control. Press feedback ends on release. |
| Disabled or busy | The action cannot fire twice. Communicate the reason or pending work where the learner needs it. |
| Correct or retry | Pair the tint with a symbol and specific feedback. Keep revealed hints distinguishable from learner answers. |

4. Apply the logo green and gold roles from `docs/decisions/0060-logo-green-theme.md` and the typography and feedback rules in `docs/decisions/0059-teaching-poster-visual-reference.md`. Trace any shared change through French, Japanese and the workshop where they consume it. Check the interaction at phone and desktop sizes using the relevant scenarios in `docs/TESTING.md`.

Adapted for SmartLingo from ClaudeKit's [design-system skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/design-system).
