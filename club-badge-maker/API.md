# Club Badge Maker: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#shape` — select ; options Circle, Square, Diamond
- `#color` — input color; declared attributes {"type": "color", "value": "#25817f"}
- `#text` — input ; declared attributes {"maxlength": "3", "value": "BC"}

- `#summary` (span)
- `#badge` (svg)
- `#status` (p)

## Model and exact expected fixture

Three fixed circle, square, diamond SVG shapes set fill from native selected color. Input initials uppercase and project as text; summary combines motif and label. No export control in original.

Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen.

`#summary` should read DIAMOND · ART after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Generic fictional school-club badge, not authentic logo, credential or affiliation.

Accessibility: Native select/color/text and exact summary support review; decoration not a real official identity symbol.
