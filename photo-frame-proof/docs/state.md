# Photo Frame Proof: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

A decorative frame specimen uses CSS border width input and selected color. Summary prints exact width in pixels; changing border does not modify underlying fixed geometric picture.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 15 PX BORDER.

Set border fifteen for 15 PX BORDER and CSS width 15px. Change color independently and width again. Compare narrow viewport actual layout without extrapolating print scale.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Requested width CSS pixels and color compose a solid border shorthand on existing decorative frame. Changing color leaves width summary constant; actual bitmap is not modified. Any existing original illustration is from excluded host markup, not a new image supplied by exact runtime. No actual photo processing, frame manufacturing, physical dimensions or download.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#width` — input range; declared attributes {"type": "range", "min": "2", "max": "20", "value": "8"}
- `#color` — input color; declared attributes {"type": "color", "value": "#c55361"}

### Output targets

- `#summary` (span)
- `#frame` (div)
- `#status` (p)

Local geometric picture-frame proof only, not actual construction, framing material or personal photograph edits. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
