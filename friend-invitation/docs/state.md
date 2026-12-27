# Friend Invitation: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Activity, time and message fields directly compose local text preview with newline. Summary counts message characters; export saves exact preview only, never sends. Default message includes a comfortable opt-out.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#invite` and value Park walk · 17:30
Would you like to join? No worries if not..

Set activity Park walk and time17:30: first line Park walk · 17:30, second retains default invitation with no pressure. Edit body freely; local export is plain text. No recipient or network exists.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#activity` — input ; declared attributes {"maxlength": "40", "value": "Bookshop visit"}
- `#time` — input time; declared attributes {"type": "time", "value": "16:00"}
- `#message` — textarea ; declared attributes {"maxlength": "150"}
- `#export` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#invite` (div)
- `#status` (p)

Wholesome fictional draft, no actual external messaging, booking, targeting or social contact. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Native activity/time/message mirrored literally as activity · time newline message. Summary JS string length of message only (including spaces/code units), not all preview text. Empty fields allowed, no validation/readiness or actually sending. Export explicit local invitation.txt handler exists but fixture never invokes it. No real invitation, booking, delivery or contacts. Keep readable labels and preview; length summary is not consent or readiness. Export control means local draft only, not communication. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
