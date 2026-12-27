# Stationery Checklist: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/4 READY.

Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#item` — input ; declared attributes {"value": "Notebook", "maxlength": "40"}
- `#add` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#list` (div)
- `#progress` (progress)
- `#status` (p)

Fictional local supply list, not actual inventory or tracking personal information. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Initial three items incomplete; Add trimmed title, duplicates permitted, fields retained. Checkbox toggles record and updates progress/summary without reconstructing list on toggle. Reset clears completion flags but retains added items. No purchase, inventory or actual school records. Generated labelled checkboxes keep focus on ordinary toggles because update only changes meter/text; Add/Reset redraw. Duplicate text requires row context. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
