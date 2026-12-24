# Friendly Seat Map: keyboard and feedback review

Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

### Control inventory

- `#rows` — select ; options 2, 3, 4
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 8 OPEN at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
