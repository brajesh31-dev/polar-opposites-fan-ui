# Stationery Checklist: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#item` — input ; declared attributes {"value": "Notebook", "maxlength": "40"}
- `#add` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#list` (div)
- `#progress` (progress)
- `#status` (p)

## Model and exact expected fixture

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

`#summary` should read 1/4 READY after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local supply list, not actual inventory or tracking personal information.

Accessibility: Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.
