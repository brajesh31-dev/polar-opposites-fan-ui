# Collage Tiles: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

The expected independent fixture result is Coral: 1 / Teal: 1 / Orange: 0; inspect `#summary` after native events. Model: Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.2.0 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.

**Local export limit:** Decorative virtual collage, no actual personal photos or artwork publishing. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
