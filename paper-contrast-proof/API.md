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


## Original helper load boundary

Load the exact local [model.js](model.js) first as a classic script in an isolated browser document, then the existing UI script. The helper exposes only its own pure model methods through globalThis.PolarModel in a browser; the same global key is reused by other controls with different APIs, so use separate documents. Existing declarations describe native selectors only, not the helper or UI runtime exports. Exact helper model.js validates six-digit encoded RGB, converts channels to relative luminance, computes symmetric contrast ratio; display rounds two decimals, no pass/fail classification. Swapping colors leaves numeric ratio unchanged but specimen colors and detail reverse. Equal colors give1.00:1. Model is digital sample only, no physical pigment or accessibility certification. No export.
