# Scrapbook Chapter Tabs: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"maxlength": "30", "value": "Festival"}
- `#add` — button ; declared attributes {}
- `#remove` — button ; declared attributes {}

- `#summary` (span)
- `#tabs` (div)
- `#active` (div)
- `#status` (p)

## Model and exact expected fixture

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

`#active` should read Festival after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local chapter ordering, not persistent scrapbook account, social data or actual website navigation.

Accessibility: Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.
