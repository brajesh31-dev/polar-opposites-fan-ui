# Festival Timetable: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"value": "Art display", "maxlength": "40"}
- `#time` — input time; declared attributes {"type": "time", "value": "15:00"}
- `#add` — button ; declared attributes {}

- `#summary` (span)
- `#events` (div)
- `#status` (p)

## Model and exact expected fixture

Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

`#summary` should read 2 EVENTS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Artificial school-day schedule, not actual student data, events or reservations.

Accessibility: Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard.
