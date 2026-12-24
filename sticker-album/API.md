# Sticker Album: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#sticker` — select ; options Star, Flower, Smile, Erase
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#album` (div)
- `#status` (p)

## Model and exact expected fixture

Twelve empty cells store selected motif Star, Flower, Smile or erase. Click writes selected value, history snapshots entire album. Undo restores prior board, focus follows clicked cell on stamping.

Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif.

`#summary` should read 1 STICKERS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative digital scrapbook only, no real images, official logo or personal data.

Accessibility: Native buttons name cell and current motif, focus follows update, count and disabled undo provide clear state. Glyph appearance is secondary.
