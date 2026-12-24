# Photo Frame Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#width` — input range; declared attributes {"type": "range", "min": "2", "max": "20", "value": "8"}
- `#color` — input color; declared attributes {"type": "color", "value": "#c55361"}

- `#summary` (span)
- `#frame` (div)
- `#status` (p)

## Model and exact expected fixture

A decorative frame specimen uses CSS border width input and selected color. Summary prints exact width in pixels; changing border does not modify underlying fixed geometric picture.

Set border fifteen for 15 PX BORDER and CSS width 15px. Change color independently and width again. Compare narrow viewport actual layout without extrapolating print scale.

`#summary` should read 15 PX BORDER after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local geometric picture-frame proof only, not actual construction, framing material or personal photograph edits.

Accessibility: Native sliders and color controls with text border width support interaction. No real photo content or external images involved.
