# Festival Timetable: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

The expected independent fixture result is 2 EVENTS; inspect `#summary` after native events. Model: Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard.

**Local export limit:** Artificial school-day schedule, not actual student data, events or reservations. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
