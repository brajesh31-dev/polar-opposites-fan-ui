# Sticker Album: keyboard and feedback review

Native buttons name cell and current motif, focus follows update, count and disabled undo provide clear state. Glyph appearance is secondary.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif.

### Control inventory

- `#sticker` — select ; options Star, Flower, Smile, Erase
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects 1 STICKERS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
