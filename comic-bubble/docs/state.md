# Comic Bubble: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 11 CHARS.

Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

The counter is JavaScript string length (UTF-16 code units), not displayed grapheme clusters or words. The textarea content is copied verbatim through textContent, including blank or literal angle brackets. Shape controls radius only (Rounded 25px, Square 0); color changes CSS foreground only. No actual speech, message delivery, media or export.

The separate [native edge fixture](../tests/fixtures/edge-state.json) records extra source-derived expectations; browser execution remains separate.

### Input targets

- `#text` — textarea ; declared attributes {"maxlength": "100"}
- `#shape` — select ; options Rounded, Square
- `#ink` — input color; declared attributes {"type": "color", "value": "#263f46"}

### Output targets

- `#summary` (span)
- `#bubble` (div)
- `#status` (p)

Harmless invented comic text, not actual speech/audio, messaging or official characters. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
