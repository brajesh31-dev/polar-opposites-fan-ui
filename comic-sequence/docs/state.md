# Comic Sequence: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value CORRECT.

Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Up moves one row by adjacent swap, first-row Up disabled. Check writes CORRECT/TRY AGAIN from exact fixed goal; later moves redraw rows but do not refresh verdict, so previous result may be stale. Reset fixed sample and blank summary. No actual narrative generation or sending/recording.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#check` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#sequence` (div)
- `#status` (p)

Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
