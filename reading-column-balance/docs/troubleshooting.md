# Reading Column Balance: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

The expected independent fixture result is 4 · 4 · 4 CARDS; inspect `#summary` after native events. Model: A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.2.0 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.

**Local export limit:** Invented library-club stationery only, no actual reading records or personal details. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
