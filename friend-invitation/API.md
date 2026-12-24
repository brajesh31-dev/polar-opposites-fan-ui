# Friend Invitation: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#activity` — input ; declared attributes {"maxlength": "40", "value": "Bookshop visit"}
- `#time` — input time; declared attributes {"type": "time", "value": "16:00"}
- `#message` — textarea ; declared attributes {"maxlength": "150"}
- `#export` — button ; declared attributes {}

- `#summary` (span)
- `#invite` (div)
- `#status` (p)

## Model and exact expected fixture

Activity, time and message fields directly compose local text preview with newline. Summary counts message characters; export saves exact preview only, never sends. Default message includes a comfortable opt-out.

Set activity Park walk and time17:30: first line Park walk · 17:30, second retains default invitation with no pressure. Edit body freely; local export is plain text. No recipient or network exists.

`#invite` should read Park walk · 17:30
Would you like to join? No worries if not. after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Wholesome fictional draft, no actual external messaging, booking, targeting or social contact.

Accessibility: Native fields, rendered text and character count; no hidden send action. Placeholder invitation remains optional and clear.
