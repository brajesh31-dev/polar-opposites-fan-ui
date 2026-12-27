# Library Return Slip: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#due` and value 2026-08-09.

Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#start` — input date; declared attributes {"type": "date", "value": "2026-07-10"}
- `#days` — input number; declared attributes {"type": "number", "min": "1", "max": "60", "value": "14"}

### Output targets

- `#summary` (span)
- `#due` (p)
- `#status` (p)

Fictional library arithmetic, not actual loans, penalties or legal deadlines. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

UTC midnight start + integer 1–60 days; blank date/invalid days shows Check date and days, no persistent loan record. Fictional date math only, not actual library due notice, reminder or booking. Native date/number inputs and textual due/invalid output, no automatic scheduling. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
