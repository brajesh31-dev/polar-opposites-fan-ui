# Reading Column Balance: design and responsive state

The fictional school scrapbook uses warm ivory paper, coral accents, turquoise and charcoal ink. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#263f46`
- `--moss`: `#498f8a`
- `--paper`: `#fff5e1`
- `--wood`: `#c69a78`
- `--blue`: `#367e94`
- `--rust`: `#c55361`

### Local model and visual caveat

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
