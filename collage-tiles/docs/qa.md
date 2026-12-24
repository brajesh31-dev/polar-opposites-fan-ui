# Collage Tiles: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **Coral: 1 / Teal: 1 / Orange: 0** after the actions below.

1. Named `Tile 1 blank`.
2. Value `#color` with value `Teal`.
3. Named `Tile 2 blank`.

### Additional manual boundary case

Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
