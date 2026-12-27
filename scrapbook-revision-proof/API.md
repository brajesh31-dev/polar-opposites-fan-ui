# Scrapbook Revision Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#before` — textarea ; declared attributes {"maxlength": "120"}
- `#after` — textarea ; declared attributes {"maxlength": "120"}
- `#reset` — button ; declared attributes {}

- `#diff` (div)
- `#summary` (p)

## Model and exact expected fixture

A longest-common-word-subsequence model emits ordered added, removed and kept tokens under local artificial text only.

Replace revised heading with the original Paper club reading day to inspect 0 ADDED · 0 REMOVED · 4 KEPT.

`#summary` should read 0 ADDED · 0 REMOVED · 4 KEPT after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional headings only, no personal notes, official dialogue, copyrighted lyrics or remote processing.

Accessibility: Native textareas are labeled; token category appears as written text, not just style.


## Original helper load boundary

Load the exact local [model.js](model.js) first as a classic script in an isolated browser document, then the existing UI script. The helper exposes only its own pure model methods through globalThis.PolarModel in a browser; the same global key is reused by other controls with different APIs, so use separate documents. Existing declarations describe native selectors only, not the helper or UI runtime exports. Exact helper model.js tokenizes trimmed whitespace, compares tokens literally (case and punctuation sensitive), computes longest common subsequence. On a tie it prefers removing the next before-token over adding next after-token. Word repeats remain distinct positions; whitespace-only gives empty list. No semantic grammar, protected excerpt comparison, publishing, personal notes or export. Helper classic script precedes UI.
