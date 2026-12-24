# Snack Split: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pieces` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "17"}
- `#friends` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "4"}

- `#summary` (span)
- `#portions` (div)
- `#remainder` (p)
- `#status` (p)

## Model and exact expected fixture

Integer model piece count divided by friend count yields floor quotient and remainder. Every sample place has same quotient; leftovers stay outside, and no diet, preference or consumption model is included.

Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change.

`#remainder` should read 3 left over after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Pure fictional arithmetic, not real food, dietary or nutritional advice.

Accessibility: Native number/range inputs and per-place numeric text communicate actual arithmetic beyond decorative portions.
