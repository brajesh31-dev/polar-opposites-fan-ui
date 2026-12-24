# Library Return Slip: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#start` — input date; declared attributes {"type": "date", "value": "2026-07-10"}
- `#days` — input number; declared attributes {"type": "number", "min": "1", "max": "60", "value": "14"}

- `#summary` (span)
- `#due` (p)
- `#status` (p)

## Model and exact expected fixture

Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days.

Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation.

`#due` should read 2026-08-09 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional library arithmetic, not actual loans, penalties or legal deadlines.

Accessibility: Native date and number inputs and exact textual return date supplement model. Invalid feedback is direct.
