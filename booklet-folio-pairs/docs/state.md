# Booklet Folio Pairs: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

The new pure model assigns front/back pairs to symbolic folded scrapbook booklets using an integer multiple-of-four page count. Each page number appears exactly once.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 3 SHEETS · 12 PAGES.

Choose 12 pages to inspect 3 SHEETS · 12 PAGES.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Exact helper model.js validates integer choice4–32 divisible by4 and returns ordered symbolic page pairs; native options give those discrete counts. It throws on unsupported inputs rather than silently correcting. Every abstract page appears once; no file export, printing, manufacturing or physical binding instructions. Browser UI uses globalThis.PolarModel.pairs in isolated document, not an importable runtime SDK.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#pages` — select ; options 4, 8, 12, 16, 20, 24, 28, 32

### Output targets

- `#sheets` (div)
- `#summary` (p)

Fictional model only, not actual print manufacturing or submission. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
