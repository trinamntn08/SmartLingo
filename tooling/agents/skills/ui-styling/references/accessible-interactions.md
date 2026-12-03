# Accessible interactions

This SmartLingo adaptation draws on the upstream skill's keyboard, focus, accessible name and form guidance. Check the rendered element on the affected platform.

| Interaction | What to try | What should happen |
| --- | --- | --- |
| Action button | Find it by its accessible name. Press Enter or Space, then repeat by touch. | One activation per press. The action and focus indicator remain visible. Icon-only controls have a meaningful English name. |
| Expandable section | Toggle from the keyboard, then follow the tab order. | The control exposes expanded or collapsed state. Hidden content leaves the tab order. |
| Dialog | Open from the trigger, navigate forward and backward, dismiss with the visible control and test Escape on web. | Focus enters the dialog, stays inside while modal, then returns to the trigger where it still exists. |
| Text field | Find the field by label. Submit an invalid value, correct it and resubmit. | The field keeps its name when filled. The message identifies the field and explains how to fix the error. |
| Audio or async action | Start it, repeat the input while pending and return focus afterward. | The busy control reports its state. Success and failure have useful text and an available next action. |
| Meaning conveyed by colour | Read the view without relying on the colour cue. Increase text size. | Words and symbols communicate the selection or outcome. Labels and focus outlines remain visible. |

For a web screen, inspect the accessibility tree as well as the visible result. Screen reader announcements require a screen reader check to verify.

Adapted from [upstream accessibility patterns](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/eceaaca451febd5d6928f7edde90809ad20d7831/.claude/skills/ui-styling/references/shadcn-accessibility.md).
