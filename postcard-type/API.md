# Postcard Type: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#text` — input ; declared attributes {"maxlength": "80", "value": "Hello, friend!"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "36", "value": "22"}
- `#align` — select ; options left, center, right

- `#summary` (span)
- `#postcard` (p)
- `#status` (p)

## Model and exact expected fixture

Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original.

Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

`#summary` should read 30 PX · CENTER after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative typography model, not real postcard delivery or font licensing.

Accessibility: Native text/range/select and visible specimen provide text feedback. Size and alignment explicit.
