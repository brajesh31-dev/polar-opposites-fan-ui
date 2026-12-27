# Reading Column Balance: keyboard and feedback review

Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

### Control inventory

- `#count` — input range; declared attributes {"type": "range", "min": "0", "max": "24", "value": "10"}
- `#columns` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "3"}

### Output feedback

The fixture expects 4 · 4 · 4 CARDS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Persistent native ranges and textual per-column counts with numbered slips; verify narrow widths, empty columns still shown. No actual reader records.

Static review is not proof of current browser or assistive-technology behavior.