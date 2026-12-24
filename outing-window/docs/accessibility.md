# Outing Window: keyboard and feedback review

Native time controls plus exact shared duration and each window length support nonvisual understanding. Invalid text is explicit.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

### Control inventory

- `#a` — input time; declared attributes {"type": "time", "value": "15:00"}
- `#b` — input time; declared attributes {"type": "time", "value": "16:30"}
- `#c` — input time; declared attributes {"type": "time", "value": "16:00"}
- `#d` — input time; declared attributes {"type": "time", "value": "17:00"}

### Output feedback

The fixture expects 0 min shared at `#overlap`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
