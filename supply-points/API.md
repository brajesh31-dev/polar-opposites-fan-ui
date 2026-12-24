# Supply Points: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "4"}
- `#b` — input number; declared attributes {"type": "number", "min": "0", "max": "20", "value": "3"}
- `#budget` — input number; declared attributes {"type": "number", "min": "0", "max": "100", "value": "30"}

- `#summary` (span)
- `#items` (div)
- `#total` (p)
- `#status` (p)

## Model and exact expected fixture

Quantities Paper/Stickers integers 0–20, budget integer0–100. Mock cost 3 per Paper plus2 per Sticker; summary compares against chosen budget. Invalid quantity displays Check quantities and leaves prior summary projection.

Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic.

`#summary` should read 6 OVER after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Synthetic mock points only, no actual finance, shopping or payments.

Accessibility: Native number fields and textual totals, category breakdown and under/over are clear. Invalid feedback explicit; review stale previous summary independently.
