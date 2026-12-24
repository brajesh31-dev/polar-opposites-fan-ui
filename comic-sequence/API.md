# Comic Sequence: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#check` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#sequence` (div)
- `#status` (p)

## Model and exact expected fixture

Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order.

Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

`#summary` should read CORRECT after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling.

Accessibility: Named Up actions identify cards and disabled boundary; captions text and status make sequence understandable. Rerender may replace focus.
