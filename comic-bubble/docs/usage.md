# Comic Bubble: working usage tutorial

Compose an original fictional comic speech bubble, change rounded or square shape and ink.

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#text` with value `Hello there`.
2. Value `#shape` with value `Square`.

Expected `#summary` = **11 CHARS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Harmless invented comic text, not actual speech/audio, messaging or official characters.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
