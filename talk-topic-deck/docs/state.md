# Talk Topic Deck: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 BOOKMARKS.

Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#next` — button ; declared attributes {}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#prompt` (div)
- `#saved` (div)
- `#status` (p)

Low-pressure fictional prompts only, not real advice on persuading, contacting or profiling a person. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Four fixed benign prompt cards, Next wraps. Bookmark adds current index to Set, repeat no duplicate. Clear empties Set but current prompt unchanged; bookmark rows insertion order. No responses recorded or sent, no personal conversation or audio. Native buttons and prompt/count text; Clear is not reset of current topic. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
