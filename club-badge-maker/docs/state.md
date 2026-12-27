# Club Badge Maker: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Three fixed circle, square, diamond SVG shapes set fill from native selected color. Input initials uppercase and project as text; summary combines motif and label. No export control in original.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value DIAMOND · ART.

Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Exactly one chosen SVG shape and text. Native uppercase may expand some Unicode despite maxlength3; blank accepted, no trim. Summary shape and text. Decorative fictional badge only, not identity, official emblem, credential or validation. No export.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#shape` — select ; options Circle, Square, Diamond
- `#color` — input color; declared attributes {"type": "color", "value": "#25817f"}
- `#text` — input ; declared attributes {"maxlength": "3", "value": "BC"}

### Output targets

- `#summary` (span)
- `#badge` (svg)
- `#status` (p)

Generic fictional school-club badge, not authentic logo, credential or affiliation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
