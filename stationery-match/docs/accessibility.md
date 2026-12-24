# Stationery Match: keyboard and feedback review

Native labeled selects and named swatches and text same/different state preserve each choice independently.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent.

### Control inventory

- `#a` — select ; options Coral, Teal, Orange
- `#b` — select ; options Teal, Coral, Orange

### Output feedback

The fixture expects SAME SHADE at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
