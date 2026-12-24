# Reading Column Balance: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 4 · 4 · 4 CARDS.

Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#count` — input range; declared attributes {"type": "range", "min": "0", "max": "24", "value": "10"}
- `#columns` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "3"}

### Output targets

- `#columns-view` (div)
- `#summary` (p)

Invented library-club stationery only, no actual reading records or personal details. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
