# Snack Split: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Integer model piece count divided by friend count yields floor quotient and remainder. Every sample place has same quotient; leftovers stay outside, and no diet, preference or consumption model is included.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#remainder` and value 3 left over.

Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#pieces` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "17"}
- `#friends` — input range; declared attributes {"type": "range", "min": "2", "max": "8", "value": "4"}

### Output targets

- `#summary` (span)
- `#portions` (div)
- `#remainder` (p)
- `#status` (p)

Pure fictional arithmetic, not real food, dietary or nutritional advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Native pieces 0–40 and friends2–8; whole quotient floor, remainder modulo. Cards one per fictional place, not actual servings, dietary guidance, food preparation or distribution. Zero valid. Text count and remainder supplement repeated cards; native range prevents invalid denominator in supported markup. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
