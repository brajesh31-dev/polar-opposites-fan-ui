# Friendly Seat Map: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#rows` — select ; options 2, 3, 4
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#seats` (div)
- `#status` (p)

## Model and exact expected fixture

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

`#summary` should read 8 OPEN after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy.

Accessibility: Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.
