# Postcard Type: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 30 PX · CENTER.

Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Text mirrors raw value; fontSize in selected CSS px and textAlign selected keyword. Summary reports size/alignment unchanged for empty text, not readiness or legibility. CSS size is not physical print dimension. No actual postcard sent, printed or exported.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#text` — input ; declared attributes {"maxlength": "80", "value": "Hello, friend!"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "36", "value": "22"}
- `#align` — select ; options left, center, right

### Output targets

- `#summary` (span)
- `#postcard` (p)
- `#status` (p)

Decorative typography model, not real postcard delivery or font licensing. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
