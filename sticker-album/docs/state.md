# Sticker Album: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Twelve empty cells store selected motif Star, Flower, Smile or erase. Click writes selected value, history snapshots entire album. Undo restores prior board, focus follows clicked cell on stamping.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 STICKERS.

Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#sticker` — select ; options Star, Flower, Smile, Erase
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#album` (div)
- `#status` (p)

Decorative digital scrapbook only, no real images, official logo or personal data. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Twelve decorative sticker cells, every click snapshots including same-value write or Erase empty. Selected motif/Erase sets cell only. Undo restores previous snapshot, disabled empty. No official stickers, exported art or physical production. Generated named buttons include cell and motif/blank, click redraw restores focus. Text count independent icon. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
