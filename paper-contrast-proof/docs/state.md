# Paper Contrast Proof: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Encoded digital RGB colors convert to relative luminance; the symmetric contrast ratio compares two values and updates the same actual sample.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 21.00:1 CONTRAST.

Set ink black and paper white, then inspect 21.00:1 CONTRAST.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Exact helper model.js validates six-digit encoded RGB, converts channels to relative luminance, computes symmetric contrast ratio; display rounds two decimals, no pass/fail classification. Swapping colors leaves numeric ratio unchanged but specimen colors and detail reverse. Equal colors give1.00:1. Model is digital sample only, no physical pigment or accessibility certification. No export.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}
- `#paper` — input color; declared attributes {"type": "color", "value": "#fff5e1"}
- `#swap` — button ; declared attributes {}

### Output targets

- `#sample` (div)
- `#summary` (p)
- `#detail` (p)

Digital graphics only, no material formulation or actual certification. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
