# Two Voices Planner: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#choice` — select ; options 
- `#agreeA` — input checkbox; declared attributes {"type": "checkbox"}
- `#agreeB` — input checkbox; declared attributes {"type": "checkbox"}
- `#confirm` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#voices` (div)
- `#overlap` (div)
- `#status` (p)

## Model and exact expected fixture

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

`#summary` should read CONFIRMED · Bookshop after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism.

Accessibility: Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only.
