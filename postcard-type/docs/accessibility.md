# Postcard Type: keyboard and feedback review

Native text/range/select and visible specimen provide text feedback. Size and alignment explicit.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

### Control inventory

- `#text` — input ; declared attributes {"maxlength": "80", "value": "Hello, friend!"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "36", "value": "22"}
- `#align` — select ; options left, center, right

### Output feedback

The fixture expects 30 PX · CENTER at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Native text, size and alignment controls stay in document, summary indicates chosen CSS styling. Inspect wrap/zoom and visible focus; no conformance claim.

Static review is not proof of current browser or assistive-technology behavior.