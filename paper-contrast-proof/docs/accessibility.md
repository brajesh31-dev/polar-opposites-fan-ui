# Paper Contrast Proof: keyboard and feedback review

Labeled native color controls and the written ratio remain visible independent of color. A ratio alone is not an accessibility conformance claim.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set ink black and paper white, then inspect 21.00:1 CONTRAST.

### Control inventory

- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}
- `#paper` — input color; declared attributes {"type": "color", "value": "#fff5e1"}
- `#swap` — button ; declared attributes {}

### Output feedback

The fixture expects 21.00:1 CONTRAST at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Native ink/paper color inputs and Swap; written ratio/detail independent of chosen text colors. Low-contrast specimen may be visually unreadable; no interface-wide certification.

Static review is not proof of current browser or assistive-technology behavior.