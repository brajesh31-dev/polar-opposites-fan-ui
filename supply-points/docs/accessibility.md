# Supply Points: keyboard and feedback review

Native number fields and textual totals, category breakdown and under/over are clear. Invalid feedback explicit; review stale previous summary independently.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic.

### Control inventory

- `#a` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "4"}
- `#b` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "3"}
- `#budget` — input number; declared attributes {"type": "number", "min": "0", "max": "100", "value": "30"}

### Output feedback

The fixture expects 6 OVER at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
