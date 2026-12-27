---
name: ui-styling
description: Implement or review responsive, accessible styling of SmartLingo learner and workshop components. Use for layout, focus, form feedback and controls at phone and desktop sizes.
---

# UI styling

Start with the exact surface, the learner action, and a real example of the longest content it needs to display.

1. Inspect the nearest component, the layout breakpoints and type scale in `apps/learner/src/ui/designTokens.ts`, and the shared styles in `apps/learner/src/ui/theme.ts`. Reuse the control and icon families in `apps/learner/src/ui/controls.tsx` and `apps/learner/src/ui/Icon.tsx`. Follow the [design system](../design-system/SKILL.md) when a shared value needs to change.
2. Lay out the content at a narrow width first. Keep the target phrase, Japanese reading and English meaning adjacent in reading order. Give rows room to wrap and let controls grow vertically when text wraps. Check a narrow phone, a wide screen and browser zoom at 200%. Use available space to choose columns.
3. Apply the existing palette and type. Reserve gold for accents and use text and icons for the meaning of feedback. Keep images local and follow [SmartLingo visual creation](../sll-create-visuals/SKILL.md) for new assets.
4. Test the changed action by keyboard and touch, including a return trip to its trigger if it opens a dialog. Use the [interaction checks](references/accessible-interactions.md) for its role. Record which interactions, languages and sizes you actually tried.

Adapted for SmartLingo from ClaudeKit's [ui-styling skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/ui-styling). The upstream directory includes the [Apache license](LICENSE.txt).
