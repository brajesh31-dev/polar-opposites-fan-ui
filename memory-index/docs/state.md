# Memory Index: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 MEMORIES.

Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Add trims title, requires nonempty title/date, then appends object; duplicate date/title pairs are allowed and fields stay. Display sorted date ascending copy, equal-date records retain order. Removal compares object identity, and count all. Invalid Add redraws unchanged, no explicit status. Fictional local notes only, no actual personal memories, records or export.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#title` — input ; declared attributes {"value": "School fair", "maxlength": "40"}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-07-15"}
- `#add` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#memories` (div)
- `#status` (p)

Artificial scrapbook labels only, not collecting personal memory, diary or student information. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
