# Two Tone Print: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#code` → **linear-gradient(180deg, #112233, #7fc7bc)** after the actions below.

1. Value `#angle` with value `180`.
2. Value `#a` with value `#112233`.

### Additional manual boundary case

Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently.

Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Text exact CSS and native sliders/pickers provide nonvisual parameters; preview itself is decorative.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
