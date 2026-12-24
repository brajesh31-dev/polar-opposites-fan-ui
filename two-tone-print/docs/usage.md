# Two Tone Print: working usage tutorial

Create a decorative comic print gradient with adjustable colors and angle; view the generated CSS text.

Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering.

Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#angle` with value `180`.
2. Value `#a` with value `#112233`.

Expected `#code` = **linear-gradient(180deg, #112233, #7fc7bc)**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Original digital gradient demo, not actual ink mixing, color certification or production.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
