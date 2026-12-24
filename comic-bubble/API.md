# Comic Bubble: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#text` — textarea ; declared attributes {"maxlength": "100"}
- `#shape` — select ; options Rounded, Square
- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}

- `#summary` (span)
- `#bubble` (div)
- `#status` (p)

## Model and exact expected fixture

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

`#summary` should read 11 CHARS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Harmless invented comic text, not actual speech/audio, messaging or official characters.

Accessibility: Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.
