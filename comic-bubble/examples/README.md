# Comic Bubble: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#text` with value `Hello there`.
2. Value `#shape` with value `Square`.

Expected: 11 CHARS at `#summary`. Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices. Harmless invented comic text, not actual speech/audio, messaging or official characters. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
