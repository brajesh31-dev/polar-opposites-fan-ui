# Collage Tiles: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value Coral: 1 / Teal: 1 / Orange: 0.

Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Each click paints the selected category into the indexed cell, replacing its previous value; choosing a new category alone does not repaint. Repainting same category is idempotent. Summary counts each nonblank color; sum can be less than12. Clear empties all and preserves selected color. No per-cell erase, undo or physical collage fabrication.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#color` — select ; options Coral, Teal, Orange
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#tiles` (div)
- `#status` (p)

Decorative virtual collage, no actual personal photos or artwork publishing. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
