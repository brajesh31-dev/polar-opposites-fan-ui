# Talk Topic Deck: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#next` — button ; declared attributes {}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#prompt` (div)
- `#saved` (div)
- `#status` (p)

## Model and exact expected fixture

Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests.

Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

`#summary` should read 2 BOOKMARKS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Low-pressure fictional prompts only, not real advice on persuading, contacting or profiling a person.

Accessibility: Text prompt and bookmark list/count readable with keyboard-native Next, Save and Clear. No selection required to skip.
