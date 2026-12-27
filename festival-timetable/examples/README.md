# Festival Timetable: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#add`.
2. Value `#name` with value `Music`.
3. Value `#time` with value `13:00`.
4. Click `#add`.

Expected: 2 EVENTS at `#summary`. Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard. Artificial school-day schedule, not actual student data, events or reservations. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Historical neutral staged example remains separate; new strict v0.2.0 deliberately excludes HTML and examples. Run this fixture from authorized source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
