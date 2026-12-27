# Study Session Mix: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Three subjects each hold selected minutes; model cap ninety. Sum determines remaining 90−total or over total−90. Each progress bar has same max ninety; no automatic redistribution.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 30 MIN OVER.

Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#b` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#c` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "15"}

### Output targets

- `#summary` (span)
- `#sessions` (div)
- `#status` (p)

Local numerical exercise only, not personalized study advice or school record. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Three independent 0–90 sliders with step15; sum compared to fixed 90-minute fictional model budget, 0 MIN LEFT at exactly 90. All values may sum above budget; no automatic rebalance. Progress each max90 and per-category text. No real study plan, medical advice or scheduling. Native labels/text and progress values; summary remaining vs over is explicit. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
