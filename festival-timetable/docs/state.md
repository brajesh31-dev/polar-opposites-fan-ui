# Festival Timetable: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 EVENTS.

Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"value": "Art display", "maxlength": "40"}
- `#time` — input time; declared attributes {"type": "time", "value": "15:00"}
- `#add` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#events` (div)
- `#status` (p)

Artificial school-day schedule, not actual student data, events or reservations. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Add trims name and requires time; existing exact-case name removed and replacement appended, duplicate exact title becomes update rather than extra event. Distinct titles may share time, no conflict validation. Display sorted by time string, Remove object identity. No actual event scheduling/reservation/reminder. Native labels and named Remove buttons; same-title overwrite differs from adding a new record. Redraw may lose focus. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
