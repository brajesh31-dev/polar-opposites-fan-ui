# Scrapbook Chapter Tabs: design and responsive state

The fictional school scrapbook uses warm ivory paper, coral accents, turquoise and charcoal ink. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#263f46`
- `--jade`: `#c55361`
- `--paper`: `#fff5e1`
- `--cream`: `#fffdf4`
- `--red`: `#c55361`
- `--gold`: `#f1a34c`

### Local model and visual caveat

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
