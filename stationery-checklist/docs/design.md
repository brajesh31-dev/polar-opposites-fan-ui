# Stationery Checklist: design and responsive state

The fictional school scrapbook uses warm ivory paper, coral accents, turquoise and charcoal ink. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#263f46`
- `--jade`: `#c55361`
- `--paper`: `#fff5e1`
- `--cream`: `#fffdf4`
- `--red`: `#c55361`
- `--gold`: `#f1a34c`

### Local model and visual caveat

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep historical neutral distribution separate from fan-inspired source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
