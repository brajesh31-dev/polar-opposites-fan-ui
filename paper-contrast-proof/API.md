# Paper Contrast Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}
- `#paper` — input color; declared attributes {"type": "color", "value": "#fff5e1"}
- `#swap` — button ; declared attributes {}

- `#sample` (div)
- `#summary` (p)
- `#detail` (p)

## Model and exact expected fixture

Encoded digital RGB colors convert to relative luminance; the symmetric contrast ratio compares two values and updates the same actual sample.

Set ink black and paper white, then inspect 21.00:1 CONTRAST.

`#summary` should read 21.00:1 CONTRAST after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Digital graphics only, no material formulation or actual certification.

Accessibility: Labeled native color controls and the written ratio remain visible independent of color. A ratio alone is not an accessibility conformance claim.
