# Friendly Seat Map: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Seat 1 open`.
2. Value `#rows` with value `3`.

Expected: 8 OPEN at `#summary`. Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability. Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
