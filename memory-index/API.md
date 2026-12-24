# Memory Index: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"value": "School fair", "maxlength": "40"}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-07-15"}
- `#add` — button ; declared attributes {}

- `#summary` (span)
- `#memories` (div)
- `#status` (p)

## Model and exact expected fixture

Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted.

Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

`#summary` should read 2 MEMORIES after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Artificial scrapbook labels only, not collecting personal memory, diary or student information.

Accessibility: Named Remove buttons identify titles; duplicates may require date context. Native date/text and textual sorted results support keyboard.
