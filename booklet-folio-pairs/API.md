# Booklet Folio Pairs: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pages` — select ; options 4, 8, 12, 16, 20, 24, 28, 32

- `#sheets` (div)
- `#summary` (p)

## Model and exact expected fixture

The new pure model assigns front/back pairs to symbolic folded scrapbook booklets using an integer multiple-of-four page count. Each page number appears exactly once.

Choose 12 pages to inspect 3 SHEETS · 12 PAGES.

`#summary` should read 3 SHEETS · 12 PAGES after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional model only, not actual print manufacturing or submission.

Accessibility: Native select exposes only valid discrete counts. Read actual sheet headings and front/back labels, not illustration.


## Original helper load boundary

Load the exact local [model.js](model.js) first as a classic script in an isolated browser document, then the existing UI script. The helper exposes only its own pure model methods through globalThis.PolarModel in a browser; the same global key is reused by other controls with different APIs, so use separate documents. Existing declarations describe native selectors only, not the helper or UI runtime exports. Exact helper model.js validates integer choice4–32 divisible by4 and returns ordered symbolic page pairs; native options give those discrete counts. It throws on unsupported inputs rather than silently correcting. Every abstract page appears once; no file export, printing, manufacturing or physical binding instructions. Browser UI uses globalThis.PolarModel.pairs in isolated document, not an importable runtime SDK.
