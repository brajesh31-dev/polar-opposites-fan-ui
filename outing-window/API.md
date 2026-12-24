# Outing Window: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input time; declared attributes {"type": "time", "value": "15:00"}
- `#b` — input time; declared attributes {"type": "time", "value": "16:30"}
- `#c` — input time; declared attributes {"type": "time", "value": "16:00"}
- `#d` — input time; declared attributes {"type": "time", "value": "17:00"}

- `#summary` (span)
- `#overlap` (p)
- `#windows` (div)
- `#status` (p)

## Model and exact expected fixture

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

`#overlap` should read 0 min shared after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional after-school scheduling math only, not a real meeting or coordination service.

Accessibility: Native time controls plus exact shared duration and each window length support nonvisual understanding. Invalid text is explicit.
