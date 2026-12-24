# Booklet Folio Pairs: design and responsive state

The fictional school scrapbook uses warm ivory paper, coral accents, turquoise and charcoal ink. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#263f46`
- `--moss`: `#498f8a`
- `--paper`: `#fff5e1`
- `--wood`: `#c69a78`
- `--blue`: `#367e94`
- `--rust`: `#c55361`

### Local model and visual caveat

The new pure model assigns front/back pairs to symbolic folded scrapbook booklets using an integer multiple-of-four page count. Each page number appears exactly once.

Native select exposes only valid discrete counts. Read actual sheet headings and front/back labels, not illustration.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
