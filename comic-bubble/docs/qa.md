# Comic Bubble: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **11 CHARS** after the actions below.

1. Value `#text` with value `Hello there`.
2. Value `#shape` with value `Square`.

### Additional manual boundary case

Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
