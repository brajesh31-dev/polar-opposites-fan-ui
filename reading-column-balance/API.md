# Reading Column Balance: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#count` — input range; declared attributes {"type": "range", "min": "0", "max": "24", "value": "10"}
- `#columns` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "3"}

- `#columns-view` (div)
- `#summary` (p)

## Model and exact expected fixture

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

`#summary` should read 4 · 4 · 4 CARDS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Invented library-club stationery only, no actual reading records or personal details.

Accessibility: Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.
