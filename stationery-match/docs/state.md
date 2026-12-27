# Stationery Match: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two independent selects choose one of three named palette entries each. Display renders both color names/swatches and summary tests exact equality. No preference ranking or inference exists.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value SAME SHADE.

Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — select ; options Coral, Teal, Orange
- `#b` — select ; options Teal, Coral, Orange

### Output targets

- `#summary` (span)
- `#pair` (div)
- `#status` (p)

Digital color comparison without value judgment, real relationships or communication. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Both native shades map to fixed swatch colors, equality based on selected enum, not perceptual color distance. Matching does not hide either card. No real materials, purchase or export. Native labels and shade names/count text supplement color; use change event for select. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
