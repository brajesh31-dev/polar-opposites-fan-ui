# Scrapbook Chapter Tabs: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#active` and value Festival.

Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"maxlength": "30", "value": "Festival"}
- `#add` — button ; declared attributes {}
- `#remove` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#tabs` (div)
- `#active` (div)
- `#status` (p)

Local chapter ordering, not persistent scrapbook account, social data or actual website navigation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
