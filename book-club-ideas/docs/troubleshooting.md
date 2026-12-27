# Book Club Ideas: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

The expected independent fixture result is 1/1 LIKED; inspect `#summary` after native events. Model: Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native inputs and dynamic buttons identify row idea and marked status; count supplements display. Rerender can replace focus.

**Local export limit:** Invented club list, not actual voting, social feedback or preference profiling. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Additional native edge diagnosis

Trim nonempty name, append incomplete-like record; duplicates allowed (same idea text has separate objects). Like toggles selected record, Remove splices index, no input clearing. Blank does nothing. No actual club vote, external communication or records. Generated Like/Unmark and Remove names can repeat for duplicate text; use row context. Redraw does not explicitly restore focus. [Independent fixture](../tests/fixtures/edge-state.json). Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
