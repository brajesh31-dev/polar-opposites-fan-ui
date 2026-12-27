# Friendly Seat Map: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

The expected independent fixture result is 8 OPEN; inspect `#summary` after native events. Model: Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

**Local export limit:** Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Additional native edge diagnosis

Rows selector gives 3×rows slots; toggles boolean held/open local sample. Shrinking truncates array, expanding creates new empty slots, so removed holds are lost. Reset clears all while row selection preserved. No actual seating, booking, access or school roster. Generated named buttons expose held/open + aria-pressed, click redraw restores focus. Resize redraw no explicit focus restore. [Independent fixture](../tests/fixtures/edge-state.json). Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
