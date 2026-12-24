# Study Session Mix: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#b` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "30"}
- `#c` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "15", "value": "15"}

- `#summary` (span)
- `#sessions` (div)
- `#status` (p)

## Model and exact expected fixture

Three subjects each hold selected minutes; model cap ninety. Sum determines remaining 90−total or over total−90. Each progress bar has same max ninety; no automatic redistribution.

Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining.

`#summary` should read 30 MIN OVER after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local numerical exercise only, not personalized study advice or school record.

Accessibility: Native ranges and subject text minutes provide feedback; summary distinguishes over vs left independently of progress bars.
