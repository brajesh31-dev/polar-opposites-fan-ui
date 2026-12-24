# Stationery Match: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent.

The expected independent fixture result is SAME SHADE; inspect `#summary` after native events. Model: Two independent selects choose one of three named palette entries each. Display renders both color names/swatches and summary tests exact equality. No preference ranking or inference exists.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labeled selects and named swatches and text same/different state preserve each choice independently.

**Local export limit:** Digital color comparison without value judgment, real relationships or communication. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
