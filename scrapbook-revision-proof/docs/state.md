# Scrapbook Revision Proof: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A longest-common-word-subsequence model emits ordered added, removed and kept tokens under local artificial text only.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 0 ADDED · 0 REMOVED · 4 KEPT.

Replace revised heading with the original Paper club reading day to inspect 0 ADDED · 0 REMOVED · 4 KEPT.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Exact helper model.js tokenizes trimmed whitespace, compares tokens literally (case and punctuation sensitive), computes longest common subsequence. On a tie it prefers removing the next before-token over adding next after-token. Word repeats remain distinct positions; whitespace-only gives empty list. No semantic grammar, protected excerpt comparison, publishing, personal notes or export. Helper classic script precedes UI.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#before` — textarea ; declared attributes {"maxlength": "120"}
- `#after` — textarea ; declared attributes {"maxlength": "120"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#diff` (div)
- `#summary` (p)

Fictional headings only, no personal notes, official dialogue, copyrighted lyrics or remote processing. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
