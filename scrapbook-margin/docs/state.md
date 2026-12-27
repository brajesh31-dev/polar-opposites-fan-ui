# Scrapbook Margin: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 25 × 30 PX.

Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#x` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "12"}
- `#y` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "18"}

### Output targets

- `#summary` (span)
- `#sheet` (div)
- `#inside` (div)
- `#status` (p)

Toy page spacing, not actual printing manufacture or production measurements. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Horizontal/vertical ranges independently set CSS padding shorthand vertical first horizontal second. Summary displays horizontal × vertical in px; zero allowed. No real print dimensions, layout export or manufacturing. Native range labels and numeric text; verify actual CSS side mapping, not relying on decorative spacing alone. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
