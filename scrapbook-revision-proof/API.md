# Scrapbook Revision Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#before` — textarea ; declared attributes {"maxlength": "120"}
- `#after` — textarea ; declared attributes {"maxlength": "120"}
- `#reset` — button ; declared attributes {}

- `#diff` (div)
- `#summary` (p)

## Model and exact expected fixture

A longest-common-word-subsequence model emits ordered added, removed and kept tokens under local artificial text only.

Replace revised heading with the original Paper club reading day to inspect 0 ADDED · 0 REMOVED · 4 KEPT.

`#summary` should read 0 ADDED · 0 REMOVED · 4 KEPT after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional headings only, no personal notes, official dialogue, copyrighted lyrics or remote processing.

Accessibility: Native textareas are labeled; token category appears as written text, not just style.
