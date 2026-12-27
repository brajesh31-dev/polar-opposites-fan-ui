# Festival Timetable: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

The expected independent fixture result is 2 EVENTS; inspect `#summary` after native events. Model: Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard.

**Local export limit:** Artificial school-day schedule, not actual student data, events or reservations. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Additional native edge diagnosis

Add trims name and requires time; existing exact-case name removed and replacement appended, duplicate exact title becomes update rather than extra event. Distinct titles may share time, no conflict validation. Display sorted by time string, Remove object identity. No actual event scheduling/reservation/reminder. Native labels and named Remove buttons; same-title overwrite differs from adding a new record. Redraw may lose focus. [Independent fixture](../tests/fixtures/edge-state.json). Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
