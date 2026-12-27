# Outing Window: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#overlap` and value 0 min shared.

Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input time; declared attributes {"type": "time", "value": "15:00"}
- `#b` — input time; declared attributes {"type": "time", "value": "16:30"}
- `#c` — input time; declared attributes {"type": "time", "value": "16:00"}
- `#d` — input time; declared attributes {"type": "time", "value": "17:00"}

### Output targets

- `#summary` (span)
- `#overlap` (p)
- `#windows` (div)
- `#status` (p)

Fictional after-school scheduling math only, not a real meeting or coordination service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Four native times same-day; invalid blank or reversed end sets Check time windows before updating duration cards, so old cards can remain stale. Equal endpoints valid zero-duration, touching intervals no overlap. No actual meeting/timezone/calendar or coordination. Read overlap validity before interpreting duration cards; do not treat stale cards as active windows. Native input events trigger model. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
