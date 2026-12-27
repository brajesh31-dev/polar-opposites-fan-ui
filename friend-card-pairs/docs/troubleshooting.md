# Friend Card Pairs: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

The expected independent fixture result is 1/4 MATCHED; inspect `#summary` after native events. Model: Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.2.0 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.

**Local export limit:** Deterministic local puzzle only, no money, gambling, real relationship inference or profiling. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
