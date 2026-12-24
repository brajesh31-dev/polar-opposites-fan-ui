# Book Club Ideas: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#idea` — input ; declared attributes {"value": "Read a comic", "maxlength": "50"}
- `#add` — button ; declared attributes {}

- `#summary` (span)
- `#ideas` (div)
- `#status` (p)

## Model and exact expected fixture

Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

`#summary` should read 1/1 LIKED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Invented club list, not actual voting, social feedback or preference profiling.

Accessibility: Native inputs and dynamic buttons identify row idea and marked status; count supplements display. Rerender can replace focus.
