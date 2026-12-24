# Sticker Album: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **1 STICKERS** after the actions below.

1. Named `Sticker cell 1 blank`.

### Additional manual boundary case

Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif.

Twelve empty cells store selected motif Star, Flower, Smile or erase. Click writes selected value, history snapshots entire album. Undo restores prior board, focus follows clicked cell on stamping.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native buttons name cell and current motif, focus follows update, count and disabled undo provide clear state. Glyph appearance is secondary.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
