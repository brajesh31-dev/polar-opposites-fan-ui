# Book Club Ideas: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/1 LIKED.

Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#idea` — input ; declared attributes {"value": "Read a comic", "maxlength": "50"}
- `#add` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#ideas` (div)
- `#status` (p)

Invented club list, not actual voting, social feedback or preference profiling. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Trim nonempty name, append incomplete-like record; duplicates allowed (same idea text has separate objects). Like toggles selected record, Remove splices index, no input clearing. Blank does nothing. No actual club vote, external communication or records. Generated Like/Unmark and Remove names can repeat for duplicate text; use row context. Redraw does not explicitly restore focus. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
