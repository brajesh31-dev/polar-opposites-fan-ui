# Friend Card Pairs: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#hide` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#pairs` (div)
- `#status` (p)

## Model and exact expected fixture

Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

`#summary` should read 1/4 MATCHED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Deterministic local puzzle only, no money, gambling, real relationship inference or profiling.

Accessibility: Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.
