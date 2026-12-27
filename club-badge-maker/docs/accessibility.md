# Club Badge Maker: keyboard and feedback review

Native select/color/text and exact summary support review; decoration not a real official identity symbol.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen.

### Control inventory

- `#shape` — select ; options Circle, Square, Diamond
- `#color` — input color; declared attributes {"type": "color", "value": "#25817f"}
- `#text` — input ; declared attributes {"maxlength": "3", "value": "BC"}

### Output feedback

The fixture expects DIAMOND · ART at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Native shape/color/text inputs, labeled decorative SVG and summary. Keep text contrast and accessible native labels; no identity or endorsement.

Static review is not proof of current browser or assistive-technology behavior.