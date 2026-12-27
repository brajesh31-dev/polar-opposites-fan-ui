# Supply Points: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Quantities Paper/Stickers integers 0–20, budget integer0–100. Mock cost 3 per Paper plus2 per Sticker; summary compares against chosen budget. Invalid quantity displays Check quantities and leaves prior summary projection.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 6 OVER.

Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "4"}
- `#b` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "3"}
- `#budget` — input number; declared attributes {"type": "number", "min": "0", "max": "100", "value": "30"}

### Output targets

- `#summary` (span)
- `#items` (div)
- `#total` (p)
- `#status` (p)

Synthetic mock points only, no actual finance, shopping or payments. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Integer paper/sticker counts0–20 and mock budget0–100; blank coerces 0, no explicit blank rejection. Invalid total text Check quantities returns before updating item cards/summary, leaving prior valid outputs stale. Valid arithmetic 3×paper+2×stickers compared to budget. Fictional points, not prices, finances or purchase. Read total validity before secondary summary, and native number labels. Do not assume invalid input clears old cards. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
