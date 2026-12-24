# Scrapbook Margin: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#x` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "12"}
- `#y` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "18"}

- `#summary` (span)
- `#sheet` (div)
- `#inside` (div)
- `#status` (p)

## Model and exact expected fixture

Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content.

Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available.

`#summary` should read 25 × 30 PX after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Toy page spacing, not actual printing manufacture or production measurements.

Accessibility: Native sliders and numeric text expose geometry; layout remains decorative specimen.
