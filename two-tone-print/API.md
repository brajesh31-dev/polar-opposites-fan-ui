# Two Tone Print: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input color; declared attributes {"type": "color", "value": "#ee988e"}
- `#b` — input color; declared attributes {"type": "color", "value": "#7fc7bc"}
- `#angle` — input range; declared attributes {"type": "range", "min": "0", "max": "360", "value": "90"}

- `#summary` (span)
- `#swatch` (div)
- `#code` (p)
- `#status` (p)

## Model and exact expected fixture

Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering.

Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently.

`#code` should read linear-gradient(180deg, #112233, #7fc7bc) after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Original digital gradient demo, not actual ink mixing, color certification or production.

Accessibility: Text exact CSS and native sliders/pickers provide nonvisual parameters; preview itself is decorative.
