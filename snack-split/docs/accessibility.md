# Snack Split: keyboard and feedback review

Native number/range inputs and per-place numeric text communicate actual arithmetic beyond decorative portions.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change.

### Control inventory

- `#pieces` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "17"}
- `#friends` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "4"}

### Output feedback

The fixture expects 3 left over at `#remainder`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
