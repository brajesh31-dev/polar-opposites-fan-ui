# Festival Timetable: working usage tutorial

Add fictional school festival events and display them chronologically; remove or update event times.

Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.
2. Value `#name` with value `Music`.
3. Value `#time` with value `13:00`.
4. Click `#add`.

Expected `#summary` = **2 EVENTS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Artificial school-day schedule, not actual student data, events or reservations.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
