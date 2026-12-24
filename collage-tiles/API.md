# Collage Tiles: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#color` — select ; options Coral, Teal, Orange
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#tiles` (div)
- `#status` (p)

## Model and exact expected fixture

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

`#summary` should read Coral: 1 / Teal: 1 / Orange: 0 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative virtual collage, no actual personal photos or artwork publishing.

Accessibility: Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.
