# Friendly Seat Map: design and responsive state

The fictional school scrapbook uses warm ivory paper, coral accents, turquoise and charcoal ink. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#263f46`
- `--jade`: `#25817f`
- `--paper`: `#fff5e1`
- `--cream`: `#fffdf4`
- `--red`: `#c55361`
- `--gold`: `#f1a34c`

### Local model and visual caveat

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep historical neutral distribution separate from fan-inspired source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
