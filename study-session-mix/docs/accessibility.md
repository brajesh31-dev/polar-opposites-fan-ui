# Study Session Mix: keyboard and feedback review

Native ranges and subject text minutes provide feedback; summary distinguishes over vs left independently of progress bars.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining.

### Control inventory

- `#a` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#b` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#c` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "15"}

### Output feedback

The fixture expects 30 MIN OVER at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
