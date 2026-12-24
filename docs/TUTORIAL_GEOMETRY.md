# Decorative mathematical and manuscript workshop

Use mathematical curves, relative ratios, native toggles and local puzzles to illustrate state transitions. These are fictional geometry, not actual astronomy, engineering or tactical guidance. Compare model output after each input.

## Supply Points

Quantities Paper/Stickers integers 0–20, budget integer0–100. Mock cost 3 per Paper plus2 per Sticker; summary compares against chosen budget. Invalid quantity displays Check quantities and leaves prior summary projection.

**Practice:** Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic.

**Accessibility:** Native number fields and textual totals, category breakdown and under/over are clear. Invalid feedback explicit; review stale previous summary independently.

**Boundary:** Synthetic mock points only, no actual finance, shopping or payments. Review [source guide](../supply-points/README.md), [fixture](../supply-points/examples/scenario.json) and [actual selector contract](../supply-points/API.md).

## Friendly Seat Map

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

**Practice:** Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

**Accessibility:** Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

**Boundary:** Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy. Review [source guide](../friendly-seat-map/README.md), [fixture](../friendly-seat-map/examples/scenario.json) and [actual selector contract](../friendly-seat-map/API.md).

## Library Return Slip

Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days.

**Practice:** Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation.

**Accessibility:** Native date and number inputs and exact textual return date supplement model. Invalid feedback is direct.

**Boundary:** Fictional library arithmetic, not actual loans, penalties or legal deadlines. Review [source guide](../library-return-slip/README.md), [fixture](../library-return-slip/examples/scenario.json) and [actual selector contract](../library-return-slip/API.md).

## Sticker Album

Twelve empty cells store selected motif Star, Flower, Smile or erase. Click writes selected value, history snapshots entire album. Undo restores prior board, focus follows clicked cell on stamping.

**Practice:** Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif.

**Accessibility:** Native buttons name cell and current motif, focus follows update, count and disabled undo provide clear state. Glyph appearance is secondary.

**Boundary:** Decorative digital scrapbook only, no real images, official logo or personal data. Review [source guide](../sticker-album/README.md), [fixture](../sticker-album/examples/scenario.json) and [actual selector contract](../sticker-album/API.md).

## Scrapbook Margin

Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content.

**Practice:** Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available.

**Accessibility:** Native sliders and numeric text expose geometry; layout remains decorative specimen.

**Boundary:** Toy page spacing, not actual printing manufacture or production measurements. Review [source guide](../scrapbook-margin/README.md), [fixture](../scrapbook-margin/examples/scenario.json) and [actual selector contract](../scrapbook-margin/API.md).

## Comic Bubble

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

**Practice:** Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

**Accessibility:** Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.

**Boundary:** Harmless invented comic text, not actual speech/audio, messaging or official characters. Review [source guide](../comic-bubble/README.md), [fixture](../comic-bubble/examples/scenario.json) and [actual selector contract](../comic-bubble/API.md).

## Collage Tiles

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

**Practice:** Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

**Accessibility:** Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.

**Boundary:** Decorative virtual collage, no actual personal photos or artwork publishing. Review [source guide](../collage-tiles/README.md), [fixture](../collage-tiles/examples/scenario.json) and [actual selector contract](../collage-tiles/API.md).

## Photo Frame Proof

A decorative frame specimen uses CSS border width input and selected color. Summary prints exact width in pixels; changing border does not modify underlying fixed geometric picture.

**Practice:** Set border fifteen for 15 PX BORDER and CSS width 15px. Change color independently and width again. Compare narrow viewport actual layout without extrapolating print scale.

**Accessibility:** Native sliders and color controls with text border width support interaction. No real photo content or external images involved.

**Boundary:** Local geometric picture-frame proof only, not actual construction, framing material or personal photograph edits. Review [source guide](../photo-frame-proof/README.md), [fixture](../photo-frame-proof/examples/scenario.json) and [actual selector contract](../photo-frame-proof/API.md).

## Memory Index

Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted.

**Practice:** Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

**Accessibility:** Named Remove buttons identify titles; duplicates may require date context. Native date/text and textual sorted results support keyboard.

**Boundary:** Artificial scrapbook labels only, not collecting personal memory, diary or student information. Review [source guide](../memory-index/README.md), [fixture](../memory-index/examples/scenario.json) and [actual selector contract](../memory-index/API.md).

## Friend Card Pairs

Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

**Practice:** Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

**Accessibility:** Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.

**Boundary:** Deterministic local puzzle only, no money, gambling, real relationship inference or profiling. Review [source guide](../friend-card-pairs/README.md), [fixture](../friend-card-pairs/examples/scenario.json) and [actual selector contract](../friend-card-pairs/API.md).

## Comic Sequence

Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order.

**Practice:** Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

**Accessibility:** Named Up actions identify cards and disabled boundary; captions text and status make sequence understandable. Rerender may replace focus.

**Boundary:** Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling. Review [source guide](../comic-sequence/README.md), [fixture](../comic-sequence/examples/scenario.json) and [actual selector contract](../comic-sequence/API.md).

## Postcard Type

Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original.

**Practice:** Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

**Accessibility:** Native text/range/select and visible specimen provide text feedback. Size and alignment explicit.

**Boundary:** Decorative typography model, not real postcard delivery or font licensing. Review [source guide](../postcard-type/README.md), [fixture](../postcard-type/examples/scenario.json) and [actual selector contract](../postcard-type/API.md).

## Two Tone Print

Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering.

**Practice:** Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently.

**Accessibility:** Text exact CSS and native sliders/pickers provide nonvisual parameters; preview itself is decorative.

**Boundary:** Original digital gradient demo, not actual ink mixing, color certification or production. Review [source guide](../two-tone-print/README.md), [fixture](../two-tone-print/examples/scenario.json) and [actual selector contract](../two-tone-print/API.md).

## Club Badge Maker

Three fixed circle, square, diamond SVG shapes set fill from native selected color. Input initials uppercase and project as text; summary combines motif and label. No export control in original.

**Practice:** Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen.

**Accessibility:** Native select/color/text and exact summary support review; decoration not a real official identity symbol.

**Boundary:** Generic fictional school-club badge, not authentic logo, credential or affiliation. Review [source guide](../club-badge-maker/README.md), [fixture](../club-badge-maker/examples/scenario.json) and [actual selector contract](../club-badge-maker/API.md).

## Scrapbook Chapter Tabs

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

**Practice:** Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

**Accessibility:** Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.

**Boundary:** Local chapter ordering, not persistent scrapbook account, social data or actual website navigation. Review [source guide](../scrapbook-chapter-tabs/README.md), [fixture](../scrapbook-chapter-tabs/examples/scenario.json) and [actual selector contract](../scrapbook-chapter-tabs/API.md).
