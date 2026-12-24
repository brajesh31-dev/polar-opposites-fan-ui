# Friendly Seat Map: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

The expected independent fixture result is 8 OPEN; inspect `#summary` after native events. Model: Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

**Local export limit:** Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
