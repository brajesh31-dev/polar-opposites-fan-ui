# Festival Timetable: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **2 EVENTS** after the actions below.

1. Click `#add`.
2. Value `#name` with value `Music`.
3. Value `#time` with value `13:00`.
4. Click `#add`.

### Additional manual boundary case

Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
