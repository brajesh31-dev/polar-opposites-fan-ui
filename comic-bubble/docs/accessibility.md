# Comic Bubble: keyboard and feedback review

Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

### Control inventory

- `#text` — textarea ; declared attributes {"maxlength": "100"}
- `#shape` — select ; options Rounded, Square
- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}

### Output feedback

The fixture expects 11 CHARS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Text area, shape select and native color input persist while preview updates. Read raw count and text; chosen ink may reduce contrast so review manually.

Static review is not proof of current browser or assistive-technology behavior.