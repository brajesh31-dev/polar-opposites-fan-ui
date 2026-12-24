# Friendly Seat Map: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 8 OPEN.

Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#rows` — select ; options 2, 3, 4
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#seats` (div)
- `#status` (p)

Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
