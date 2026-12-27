# Collage Tiles: keyboard and feedback review

Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

### Control inventory

- `#color` — select ; options Coral, Teal, Orange
- `#clear` — button ; declared attributes {}

### Output feedback

The fixture expects Coral: 1 / Teal: 1 / Orange: 0 at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Generated Tile N color or blank labels; runtime explicitly restores clicked replacement focus after paint. Clear redraws without specific tile focus; normal persistent Clear remains.

Static review is not proof of current browser or assistive-technology behavior.