# Two Tone Print: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#code` and value linear-gradient(180deg, #112233, #7fc7bc).

Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Exact literal linear-gradient(angledeg, colorA, colorB) assigned as CSS background and displayed at #code. Computed style may normalize syntax, so compare text value instead. 360° is native endpoint and visually equivalent to 0° but remains distinct readout string. No real print production, color science, material or export.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#a` — input color; declared attributes {"type": "color", "value": "#ee988e"}
- `#b` — input color; declared attributes {"type": "color", "value": "#7fc7bc"}
- `#angle` — input range; declared attributes {"type": "range", "min": "0", "max": "360", "value": "90"}

### Output targets

- `#summary` (span)
- `#swatch` (div)
- `#code` (p)
- `#status` (p)

Original digital gradient demo, not actual ink mixing, color certification or production. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
