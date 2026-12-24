# Stationery Match: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — select ; options Coral, Teal, Orange
- `#b` — select ; options Teal, Coral, Orange

- `#summary` (span)
- `#pair` (div)
- `#status` (p)

## Model and exact expected fixture

Two independent selects choose one of three named palette entries each. Display renders both color names/swatches and summary tests exact equality. No preference ranking or inference exists.

Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent.

`#summary` should read SAME SHADE after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Digital color comparison without value judgment, real relationships or communication.

Accessibility: Native labeled selects and named swatches and text same/different state preserve each choice independently.
