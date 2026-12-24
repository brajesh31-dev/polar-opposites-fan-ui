# Collage Tiles: working usage tutorial

Arrange colorful comic collage tiles on a small grid, count colors and clear.

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Tile 1 blank`.
2. Value `#color` with value `Teal`.
3. Named `Tile 2 blank`.

Expected `#summary` = **Coral: 1 / Teal: 1 / Orange: 0**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Decorative virtual collage, no actual personal photos or artwork publishing.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
