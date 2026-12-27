# Friendly Seat Map: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Seat 1 open`.
2. Value `#rows` with value `3`.

Expected: 8 OPEN at `#summary`. Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability. Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Historical neutral staged example remains separate; new strict v0.2.0 deliberately excludes HTML and examples. Run this fixture from authorized source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
