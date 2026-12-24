# Collage Tiles: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Tile 1 blank`.
2. Value `#color` with value `Teal`.
3. Named `Tile 2 blank`.

Expected: Coral: 1 / Teal: 1 / Orange: 0 at `#summary`. Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares. Decorative virtual collage, no actual personal photos or artwork publishing. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
