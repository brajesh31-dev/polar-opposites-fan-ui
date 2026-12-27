# You and I Are Polar Opposites Fan UI — Two Voices School Scrapbook

![Original unofficial illustrated school scrapbook cover](art/diary-cover.webp)

**29 independently implemented local controls · 30 original generated fan-inspired illustrations · static local software with no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/polar-opposites-fan-ui/) · [Source repository](https://github.com/brajesh31-dev/polar-opposites-fan-ui) · [Anime Trending December 20 2026 reference](https://www.animetrending.com/charts/top-anime/2026-12-20)

This unofficial collection is framed as a peaceful school scrapbook: an illustrated wholesome school scrapbook, fictional independent preferences, stationery colors, club records, printed-card geometry and quiet puzzles. The coral, teal, warm ivory and charcoal palette evokes hand-made comic scrapbook stationery without reproducing official frames, logos or dialogue. The original generated illustrations are scene context, not substitutes for interaction. Each component runs independently as native HTML, CSS and JavaScript. The project contains no combat, hazardous instruction, real navigation or real service actions.

The underlying anime property and character names remain with their rights holders. The MIT license covers the original software only, not fan-inspired illustration or underlying IP. Neither this repository nor its package names implies affiliation or endorsement.

## Contents

- [Explore the school scrapbook](#explore-the-school-scrapbook)
- [Run locally and integrate](#run-locally-and-integrate)
- [Component catalog](#component-catalog)
- [Native worked recipes](#native-worked-recipes)
- [Strict package inventory](docs/PACKAGES.md)
- [Architecture and verification](#architecture-and-verification)
- [Accessibility and design](#accessibility-and-design)
- [Security and release boundaries](#security-and-release-boundaries)
- [Developer documentation](#developer-documentation)

## Explore the school scrapbook

![Original illustrated shared-choices scene](two-voices-planner/assets/two-voices-planner.webp)

Begin with **Two Voices Planner**, a local fictional learning exercise about independent preferences. Activate first fictional participant’s Bookshop option and see zero shared ideas. Independently activate Tani prefers Bookshop and see one shared idea. Choose Bookshop; the program enables Confirm only after two explicit separate native approvals. Changing either preference or selected idea clears approvals, and undo returns the prior working state. This does not represent any real person's permission, does not send messages and makes no relationship inference. Compare Outing Window for exact interval intersection, Stationery Match for same/different colors without judging tastes, and Comic Sequence for ordinary ordered cards. The illustrated school scrapbook is wholesome, fully clothed and artificial.

Four categories group independent interactions. The gallery supports native category buttons, search text, counts and a same-origin embedded preview. Select a card's Try chapter action to load its real standalone page, or open the standalone link in a separate browser. Every page can be used independently. No cross-component record store or account is required.

Original illustrations frame the live model but never act as input validation. The source is intended for learning local state, native form behavior, selection, arithmetic, constraint handling, SVG geometry, and explicit local export. Numerical examples are fictional model units or decorative arithmetic, not actual travel, nutrition, safety, engineering or financial instructions.

## Run locally and integrate

Clone the public repository or download its source archive. To use executable embedding examples, run a local static server restricted to loopback:

```sh
git clone https://github.com/brajesh31-dev/polar-opposites-fan-ui.git
cd polar-opposites-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and select a chapter. Standalone component HTML can also be opened from disk. Fixture-backed examples need same-origin HTTP to load the local scenario JSON. Press Run sample when Ready appears; it applies native events into the actual component iframe and checks the specified live model. Reload panel before repeating. Each independent component provides a local operating guide, state contract, keyboard review, integration directions, design token inventory, QA check, API selector documentation and troubleshooting case.

The original illustrated manifests remain private. The historical [v0.1.0 release](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/tag/v0.1.0) contains 32 explicit assets, including archives and integrity inventories; historical neutral HTML/SVG distribution remains preserved and is not the new edition.

Verified GitHub **strict v0.2.0** uses exact eligible original JavaScript/CSS (including separate original model.js for four paper studies) and existing reviewed generic type-only declarations, approved code-focused documents, license and necessary metadata. No HTML, original fan images, neutral replacement artwork, examples, new declarations, media or audio. Exactly 28 eligible controls plus umbrella, 29 identities × three authorized destination/scope forms = 87 independently verified offline archive variants. At the baseline, owner package searches returned no existing package names; historical release assets do not establish registry publication. Two Voices Planner remains fully available in the source gallery but is held from new packaging for fixed WebP in CSS and named runtime data. The illustration and source files stay unchanged; never modify runtime merely to force inclusion.

For an actual verified local strict archive, use a separate consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Strict packages require compatible labeled markup in an isolated document; they do not ship source pages or illustrations. For four paper studies, load original model.js before the corresponding DOM adapter and isolate each document because they use the same browser model global. [Installation](docs/INSTALLATION.md), [package editions](docs/PACKAGES.md) and [release process](docs/RELEASE.md) describe verification and naming. Personal and organization npm forms remain offline preparation only; no public npm staging; 29 new GitHub versions are verified.

## Component catalog

Each entry below links the illustration, actual standalone implementation, source-specific state/accessibility guide and executable example. Expected fixture outcomes come from the actual source and existing browser assertions; static checks alone do not establish browser passing status.

### Shared choices

#### Two Voices Planner

<img src="two-voices-planner/assets/two-voices-planner.webp" width="225" alt="Original unofficial Two Voices Planner school scrapbook scene">

Two fictional participants independently opt into outing ideas. Compare overlap, confirm only shared choices with both explicit approvals and undo. Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent. Activate first fictional participant’s Bookshop option: zero shared. Activate second fictional participant’s Bookshop option: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals. Expected representative result: **CONFIRMED · Bookshop**. Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism.

[Standalone](two-voices-planner/index.html) · [Complete guide](two-voices-planner/README.md) · [Example](two-voices-planner/examples/index.html) · [API](two-voices-planner/API.md)

Strict v0.2.0: source-only hold (historic v0.1.0 release preserved).

#### Outing Window

<img src="outing-window/assets/outing-window.webp" width="225" alt="Original unofficial Outing Window school scrapbook scene">

Compare two fictional after-school availability windows and show exact shared time. Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows. Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid. Expected representative result: **0 min shared**. Fictional after-school scheduling math only, not a real meeting or coordination service.

[Standalone](outing-window/index.html) · [Complete guide](outing-window/README.md) · [Example](outing-window/examples/index.html) · [API](outing-window/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-outing-window@0.2.0` (public GitHub Packages preview verified).

#### Stationery Match

<img src="stationery-match/assets/stationery-match.webp" width="225" alt="Original unofficial Stationery Match school scrapbook scene">

Compare independently selected paper colors and display the combined pair without judging preferences. Two independent selects choose one of three named palette entries each. Display renders both color names/swatches and summary tests exact equality. No preference ranking or inference exists. Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent. Expected representative result: **SAME SHADE**. Digital color comparison without value judgment, real relationships or communication.

[Standalone](stationery-match/index.html) · [Complete guide](stationery-match/README.md) · [Example](stationery-match/examples/index.html) · [API](stationery-match/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-stationery-match@0.2.0` (public GitHub Packages preview verified).

#### Book Club Ideas

<img src="book-club-ideas/assets/book-club-ideas.webp" width="225" alt="Original unofficial Book Club Ideas school scrapbook scene">

Create a local list of fictional book-club ideas with optional approval toggles and deletion. Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas. Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing. Expected representative result: **1/1 LIKED**. Invented club list, not actual voting, social feedback or preference profiling.

[Standalone](book-club-ideas/index.html) · [Complete guide](book-club-ideas/README.md) · [Example](book-club-ideas/examples/index.html) · [API](book-club-ideas/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-book-club-ideas@0.2.0` (public GitHub Packages preview verified).

#### Snack Split

<img src="snack-split/assets/snack-split.webp" width="225" alt="Original unofficial Snack Split school scrapbook scene">

Calculate equal fictional snack portions for a group plus remaining pieces; no dietary advice. Integer model piece count divided by friend count yields floor quotient and remainder. Every sample place has same quotient; leftovers stay outside, and no diet, preference or consumption model is included. Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change. Expected representative result: **3 left over**. Pure fictional arithmetic, not real food, dietary or nutritional advice.

[Standalone](snack-split/index.html) · [Complete guide](snack-split/README.md) · [Example](snack-split/examples/index.html) · [API](snack-split/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-snack-split@0.2.0` (public GitHub Packages preview verified).

#### Talk Topic Deck

<img src="talk-topic-deck/assets/talk-topic-deck.webp" width="225" alt="Original unofficial Talk Topic Deck school scrapbook scene">

Choose, skip or bookmark low-pressure fictional conversation prompts; no preference inference. Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests. Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index. Expected representative result: **2 BOOKMARKS**. Low-pressure fictional prompts only, not real advice on persuading, contacting or profiling a person.

[Standalone](talk-topic-deck/index.html) · [Complete guide](talk-topic-deck/README.md) · [Example](talk-topic-deck/examples/index.html) · [API](talk-topic-deck/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-talk-topic-deck@0.2.0` (public GitHub Packages preview verified).

#### Friend Invitation

<img src="friend-invitation/assets/friend-invitation.webp" width="225" alt="Original unofficial Friend Invitation school scrapbook scene">

Draft a fictional friendly invitation, choose activity and time, and export text locally without sending. Activity, time and message fields directly compose local text preview with newline. Summary counts message characters; export saves exact preview only, never sends. Default message includes a comfortable opt-out. Set activity Park walk and time17:30: first line Park walk · 17:30, second retains default invitation with no pressure. Edit body freely; local export is plain text. No recipient or network exists. Expected representative result: **Park walk · 17:30
Would you like to join? No worries if not.**. Wholesome fictional draft, no actual external messaging, booking, targeting or social contact.

[Standalone](friend-invitation/index.html) · [Complete guide](friend-invitation/README.md) · [Example](friend-invitation/examples/index.html) · [API](friend-invitation/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-friend-invitation@0.2.0` (public GitHub Packages preview verified).

### School day

#### Festival Timetable

<img src="festival-timetable/assets/festival-timetable.webp" width="225" alt="Original unofficial Festival Timetable school scrapbook scene">

Add fictional school festival events and display them chronologically; remove or update event times. Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition. Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count. Expected representative result: **2 EVENTS**. Artificial school-day schedule, not actual student data, events or reservations.

[Standalone](festival-timetable/index.html) · [Complete guide](festival-timetable/README.md) · [Example](festival-timetable/examples/index.html) · [API](festival-timetable/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-festival-timetable@0.2.0` (public GitHub Packages preview verified).

#### Study Session Mix

<img src="study-session-mix/assets/study-session-mix.webp" width="225" alt="Original unofficial Study Session Mix school scrapbook scene">

Allocate sample study-session minutes across three subjects and show remaining or excess time. Three subjects each hold selected minutes; model cap ninety. Sum determines remaining 90−total or over total−90. Each progress bar has same max ninety; no automatic redistribution. Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining. Expected representative result: **30 MIN OVER**. Local numerical exercise only, not personalized study advice or school record.

[Standalone](study-session-mix/index.html) · [Complete guide](study-session-mix/README.md) · [Example](study-session-mix/examples/index.html) · [API](study-session-mix/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-study-session-mix@0.2.0` (public GitHub Packages preview verified).

#### Stationery Checklist

<img src="stationery-checklist/assets/stationery-checklist.webp" width="225" alt="Original unofficial Stationery Checklist school scrapbook scene">

Tick, add and clear sample school stationery checklist entries, with live completion progress. Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items. Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress. Expected representative result: **1/4 READY**. Fictional local supply list, not actual inventory or tracking personal information.

[Standalone](stationery-checklist/index.html) · [Complete guide](stationery-checklist/README.md) · [Example](stationery-checklist/examples/index.html) · [API](stationery-checklist/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-stationery-checklist@0.2.0` (public GitHub Packages preview verified).

#### Supply Points

<img src="supply-points/assets/supply-points.webp" width="225" alt="Original unofficial Supply Points school scrapbook scene">

Calculate fictional shared craft supply points with quantity limits and a budget comparison. Quantities Paper/Stickers integers 0–20, budget integer0–100. Mock cost 3 per Paper plus2 per Sticker; summary compares against chosen budget. Invalid quantity displays Check quantities and leaves prior summary projection. Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic. Expected representative result: **6 OVER**. Synthetic mock points only, no actual finance, shopping or payments.

[Standalone](supply-points/index.html) · [Complete guide](supply-points/README.md) · [Example](supply-points/examples/index.html) · [API](supply-points/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-supply-points@0.2.0` (public GitHub Packages preview verified).

#### Friendly Seat Map

<img src="friendly-seat-map/assets/friendly-seat-map.webp" width="225" alt="Original unofficial Friendly Seat Map school scrapbook scene">

Toggle fictional event seat availability without collecting names or personal data. Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button. Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail. Expected representative result: **8 OPEN**. Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy.

[Standalone](friendly-seat-map/index.html) · [Complete guide](friendly-seat-map/README.md) · [Example](friendly-seat-map/examples/index.html) · [API](friendly-seat-map/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-friendly-seat-map@0.2.0` (public GitHub Packages preview verified).

#### Library Return Slip

<img src="library-return-slip/assets/library-return-slip.webp" width="225" alt="Original unofficial Library Return Slip school scrapbook scene">

Calculate a fictional library return date from a selected starting date and sample duration. Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days. Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation. Expected representative result: **2026-08-09**. Fictional library arithmetic, not actual loans, penalties or legal deadlines.

[Standalone](library-return-slip/index.html) · [Complete guide](library-return-slip/README.md) · [Example](library-return-slip/examples/index.html) · [API](library-return-slip/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-library-return-slip@0.2.0` (public GitHub Packages preview verified).

### Comic scrapbook

#### Sticker Album

<img src="sticker-album/assets/sticker-album.webp" width="225" alt="Original unofficial Sticker Album school scrapbook scene">

Stamp decorative comic stickers onto album cells, erase or undo. Twelve empty cells store selected motif Star, Flower, Smile or erase. Click writes selected value, history snapshots entire album. Undo restores prior board, focus follows clicked cell on stamping. Activate Sticker cell1 blank with default sticker for one sticker. Select Erase and same cell for zero; Undo restores sticker, second Undo restores blank. Different cell supports independent motif. Expected representative result: **1 STICKERS**. Decorative digital scrapbook only, no real images, official logo or personal data.

[Standalone](sticker-album/index.html) · [Complete guide](sticker-album/README.md) · [Example](sticker-album/examples/index.html) · [API](sticker-album/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-sticker-album@0.2.0` (public GitHub Packages preview verified).

#### Scrapbook Margin

<img src="scrapbook-margin/assets/scrapbook-margin.webp" width="225" alt="Original unofficial Scrapbook Margin school scrapbook scene">

Preview actual printed scrapbook page margins with adjustable horizontal and vertical padding. Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content. Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available. Expected representative result: **25 × 30 PX**. Toy page spacing, not actual printing manufacture or production measurements.

[Standalone](scrapbook-margin/index.html) · [Complete guide](scrapbook-margin/README.md) · [Example](scrapbook-margin/examples/index.html) · [API](scrapbook-margin/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-scrapbook-margin@0.2.0` (public GitHub Packages preview verified).

#### Comic Bubble

<img src="comic-bubble/assets/comic-bubble.webp" width="225" alt="Original unofficial Comic Bubble school scrapbook scene">

Compose an original fictional comic speech bubble, change rounded or square shape and ink. Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text. Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners. Expected representative result: **11 CHARS**. Harmless invented comic text, not actual speech/audio, messaging or official characters.

[Standalone](comic-bubble/index.html) · [Complete guide](comic-bubble/README.md) · [Example](comic-bubble/examples/index.html) · [API](comic-bubble/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-comic-bubble@0.2.0` (public GitHub Packages preview verified).

#### Collage Tiles

<img src="collage-tiles/assets/collage-tiles.webp" width="225" alt="Original unofficial Collage Tiles school scrapbook scene">

Arrange colorful comic collage tiles on a small grid, count colors and clear. Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell. Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts. Expected representative result: **Coral: 1 / Teal: 1 / Orange: 0**. Decorative virtual collage, no actual personal photos or artwork publishing.

[Standalone](collage-tiles/index.html) · [Complete guide](collage-tiles/README.md) · [Example](collage-tiles/examples/index.html) · [API](collage-tiles/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-collage-tiles@0.2.0` (public GitHub Packages preview verified).

#### Photo Frame Proof

<img src="photo-frame-proof/assets/photo-frame-proof.webp" width="225" alt="Original unofficial Photo Frame Proof school scrapbook scene">

Preview a fictional geometric scrapbook photo frame with adjustable border width and frame color. A decorative frame specimen uses CSS border width input and selected color. Summary prints exact width in pixels; changing border does not modify underlying fixed geometric picture. Set border fifteen for 15 PX BORDER and CSS width 15px. Change color independently and width again. Compare narrow viewport actual layout without extrapolating print scale. Expected representative result: **15 PX BORDER**. Local geometric picture-frame proof only, not actual construction, framing material or personal photograph edits.

[Standalone](photo-frame-proof/index.html) · [Complete guide](photo-frame-proof/README.md) · [Example](photo-frame-proof/examples/index.html) · [API](photo-frame-proof/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-photo-frame-proof@0.2.0` (public GitHub Packages preview verified).

#### Memory Index

<img src="memory-index/assets/memory-index.webp" width="225" alt="Original unofficial Memory Index school scrapbook scene">

Add fictional scrapbook memories with dates, sort chronologically, and remove entries. Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted. Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear. Expected representative result: **2 MEMORIES**. Artificial scrapbook labels only, not collecting personal memory, diary or student information.

[Standalone](memory-index/index.html) · [Complete guide](memory-index/README.md) · [Example](memory-index/examples/index.html) · [API](memory-index/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-memory-index@0.2.0` (public GitHub Packages preview verified).

### Play & print

#### Friend Card Pairs

<img src="friend-card-pairs/assets/friend-card-pairs.webp" width="225" alt="Original unofficial Friend Card Pairs school scrapbook scene">

Match four pairs of abstract comic sticker motifs in a keyboard-operable memory puzzle. Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card. Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection. Expected representative result: **1/4 MATCHED**. Deterministic local puzzle only, no money, gambling, real relationship inference or profiling.

[Standalone](friend-card-pairs/index.html) · [Complete guide](friend-card-pairs/README.md) · [Example](friend-card-pairs/examples/index.html) · [API](friend-card-pairs/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-friend-card-pairs@0.2.0` (public GitHub Packages preview verified).

#### Comic Sequence

<img src="comic-sequence/assets/comic-sequence.webp" width="225" alt="Original unofficial Comic Sequence school scrapbook scene">

Reorder four harmless sample comic caption cards and check sequence. Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order. Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict. Expected representative result: **CORRECT**. Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling.

[Standalone](comic-sequence/index.html) · [Complete guide](comic-sequence/README.md) · [Example](comic-sequence/examples/index.html) · [API](comic-sequence/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-comic-sequence@0.2.0` (public GitHub Packages preview verified).

#### Postcard Type

<img src="postcard-type/assets/postcard-type.webp" width="225" alt="Original unofficial Postcard Type school scrapbook scene">

Compose sample postcard typography and adjust size, alignment and sample text. Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original. Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently. Expected representative result: **30 PX · CENTER**. Decorative typography model, not real postcard delivery or font licensing.

[Standalone](postcard-type/index.html) · [Complete guide](postcard-type/README.md) · [Example](postcard-type/examples/index.html) · [API](postcard-type/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-postcard-type@0.2.0` (public GitHub Packages preview verified).

#### Two Tone Print

<img src="two-tone-print/assets/two-tone-print.webp" width="225" alt="Original unofficial Two Tone Print school scrapbook scene">

Create a decorative comic print gradient with adjustable colors and angle; view the generated CSS text. Two native color inputs and angle compose CSS linear-gradient(angledeg, first, second) as actual displayed CSS text and applied swatch background. Values are digital sRGB choices; no interpolation claims beyond browser rendering. Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc). Change either color or angle independently. Expected representative result: **linear-gradient(180deg, #112233, #7fc7bc)**. Original digital gradient demo, not actual ink mixing, color certification or production.

[Standalone](two-tone-print/index.html) · [Complete guide](two-tone-print/README.md) · [Example](two-tone-print/examples/index.html) · [API](two-tone-print/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-two-tone-print@0.2.0` (public GitHub Packages preview verified).

#### Club Badge Maker

<img src="club-badge-maker/assets/club-badge-maker.webp" width="225" alt="Original unofficial Club Badge Maker school scrapbook scene">

Design a fictional club badge using sample initials, abstract geometry and a color. Three fixed circle, square, diamond SVG shapes set fill from native selected color. Input initials uppercase and project as text; summary combines motif and label. No export control in original. Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen. Expected representative result: **DIAMOND · ART**. Generic fictional school-club badge, not authentic logo, credential or affiliation.

[Standalone](club-badge-maker/index.html) · [Complete guide](club-badge-maker/README.md) · [Example](club-badge-maker/examples/index.html) · [API](club-badge-maker/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-club-badge-maker@0.2.0` (public GitHub Packages preview verified).

#### Scrapbook Chapter Tabs

<img src="scrapbook-chapter-tabs/assets/scrapbook-chapter-tabs.webp" width="225" alt="Original unofficial Scrapbook Chapter Tabs school scrapbook scene">

Manage ordered local chapter tabs with adding, active selection and individual removal. Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record. Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters. Expected representative result: **Festival**. Local chapter ordering, not persistent scrapbook account, social data or actual website navigation.

[Standalone](scrapbook-chapter-tabs/index.html) · [Complete guide](scrapbook-chapter-tabs/README.md) · [Example](scrapbook-chapter-tabs/examples/index.html) · [API](scrapbook-chapter-tabs/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-scrapbook-chapter-tabs@0.2.0` (public GitHub Packages preview verified).

### Newly added paper studies

Four original paper-and-library studies extend the previous twenty-five controls, whose premium baseline is now verified live, without changing their original runtime or artwork. The earlier 29-control expansion recorded an SVG MIME correction and model entries in its Pages artifact. The original generated art, source and recorded historical verification remain preserved. New strict archive/browser/hosted verification is distinct from any earlier evidence.

#### Booklet Folio Pairs

<img src="booklet-folio-pairs/assets/booklet-folio-pairs.webp" width="225" alt="Original wholesome paper study illustration">

Calculate symbolic folded scrapbook booklet page pairs for chosen multiples of four. The new pure model assigns front/back pairs to symbolic folded scrapbook booklets using an integer multiple-of-four page count. Each page number appears exactly once. Choose 12 pages to inspect 3 SHEETS · 12 PAGES. Expected: **3 SHEETS · 12 PAGES**. Native select exposes only valid discrete counts. Read actual sheet headings and front/back labels, not illustration. Fictional model only, not actual print manufacturing or submission.

[Standalone](booklet-folio-pairs/index.html) · [Complete guide](booklet-folio-pairs/README.md) · [Example](booklet-folio-pairs/examples/index.html) · [API](booklet-folio-pairs/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-booklet-folio-pairs@0.2.0` (public GitHub Packages preview verified).

#### Reading Column Balance

<img src="reading-column-balance/assets/reading-column-balance.webp" width="225" alt="Original wholesome paper study illustration">

Allocate numbered fictional reading-card slips across one to four columns, preserving each identity and balancing counts. A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once. Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS. Expected: **4 · 4 · 4 CARDS**. Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths. Invented library-club stationery only, no actual reading records or personal details.

[Standalone](reading-column-balance/index.html) · [Complete guide](reading-column-balance/README.md) · [Example](reading-column-balance/examples/index.html) · [API](reading-column-balance/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-reading-column-balance@0.2.0` (public GitHub Packages preview verified).

#### Scrapbook Revision Proof

<img src="scrapbook-revision-proof/assets/scrapbook-revision-proof.webp" width="225" alt="Original wholesome paper study illustration">

Compare two fictional school scrapbooking headings by a longest common word subsequence and show added, removed and kept words. A longest-common-word-subsequence model emits ordered added, removed and kept tokens under local artificial text only. Replace revised heading with the original Paper club reading day to inspect 0 ADDED · 0 REMOVED · 4 KEPT. Expected: **0 ADDED · 0 REMOVED · 4 KEPT**. Native textareas are labeled; token category appears as written text, not just style. Fictional headings only, no personal notes, official dialogue, copyrighted lyrics or remote processing.

[Standalone](scrapbook-revision-proof/index.html) · [Complete guide](scrapbook-revision-proof/README.md) · [Example](scrapbook-revision-proof/examples/index.html) · [API](scrapbook-revision-proof/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-scrapbook-revision-proof@0.2.0` (public GitHub Packages preview verified).

#### Paper Contrast Proof

<img src="paper-contrast-proof/assets/paper-contrast-proof.webp" width="225" alt="Original wholesome paper study illustration">

Compare encoded digital ink and paper RGB colors with numeric relative-luminance contrast and a text sample. Encoded digital RGB colors convert to relative luminance; the symmetric contrast ratio compares two values and updates the same actual sample. Set ink black and paper white, then inspect 21.00:1 CONTRAST. Expected: **21.00:1 CONTRAST**. Labeled native color controls and the written ratio remain visible independent of color. A ratio alone is not an accessibility conformance claim. Digital graphics only, no material formulation or actual certification.

[Standalone](paper-contrast-proof/index.html) · [Complete guide](paper-contrast-proof/README.md) · [Example](paper-contrast-proof/examples/index.html) · [API](paper-contrast-proof/API.md)

Verified strict GitHub version: `@brajesh31-dev/polaropposites-paper-contrast-proof@0.2.0` (public GitHub Packages preview verified).

## Native worked recipes

These 29 synthetic source-grounded cases describe expected behaviors from existing fixture JSON and implementation, not newly observed browser passes. No outputs are sent, booked or downloaded here; all inputs are fictional.

| Control | Try | Expected | Edge and integration |
|---|---|---|---|
| [Two Voices Planner](two-voices-planner/index.html) | Choose Bookshop in both independent preference sets, select shared idea and explicitly check both model approvals, then Confirm | CONFIRMED · Bookshop | Two independent toggle arrays; one overlap alone does not enable Confirm. Changing either preference or selected choice clears both checks. Undo restores an earlier model, never real permission. Held fixed CSS WebP and named JS. |
| [Outing Window](outing-window/index.html) | Move second start to 17:00 | 0 min shared | Adjacent equal endpoints have zero shared duration; reversed end/start invalid. No real event coordination or booking. |
| [Stationery Match](stationery-match/index.html) | Select Coral for second color | SAME SHADE | Compare equality of the two selected values, not a similarity ranking or participant preference inference. |
| [Book Club Ideas](book-club-ideas/index.html) | Add default Read a comic, mark Like and read 1/1 LIKED | 1/1 LIKED | Duplicate titles permitted; remove by row index, not matching label. Blank trimmed labels ignored. Focus may be replaced by redraw. |
| [Snack Split](snack-split/index.html) | Enter 23 pieces and five friends for four each and three left | 3 left over | Integer quotient and remainder only; fictional arithmetic, not actual food portions or dietary guidance. |
| [Talk Topic Deck](talk-topic-deck/index.html) | Save, Next, Save | 2 BOOKMARKS | Save idempotently by prompt index; Clear empties bookmarks and leaves current prompt. Four Next actions cycle back. |
| [Friend Invitation](friend-invitation/index.html) | Set activity Park walk and time 17:30 | Park walk · 17:30 / Would you like to join? No worries if not. | Text-only preview joins activity and time plus message. No actual file export, delivery or booking needed; never send. |
| [Festival Timetable](festival-timetable/index.html) | Add initial event, then add synthetic Paper club at 13:00 | 2 EVENTS | Adding same exact title updates its time; chronological projection and removal preserve local state. Music, if present in historical fixtures, is only a text label; no sound. |
| [Study Session Mix](study-session-mix/index.html) | Set Math slider to 75 | 30 MIN OVER | Over-cap values remain valid and report OVER, not rejected or automatically redistributed. Fictional arithmetic, not personalized advice. |
| [Stationery Checklist](stationery-checklist/index.html) | Check Pencil, add default fourth item: 1/4 READY | 1/4 READY | Reset clears completion but retains added labels. Add redraws checkbox list; native Space toggles. |
| [Supply Points](supply-points/index.html) | Set paper quantity to ten | 6 OVER | Paper points (3 per unit) and sticker points (2 per unit) fictional; invalid inputs must not claim calculated totals. |
| [Friendly Seat Map](friendly-seat-map/index.html) | Hold Seat 1 then select three rows | 8 OPEN | Native seat button toggles held/open; shrinking discards tail beyond new capacity. No actual reservations or people. |
| [Library Return Slip](library-return-slip/index.html) | Set loan duration to 30 days on initial synthetic date | 2026-08-09 | Date arithmetic uses UTC midnight and validates integer 1–60 days. Synthetic record only, not legal deadlines or actual library data. |
| [Sticker Album](sticker-album/index.html) | Activate Sticker cell1 blank with default sticker for one sticker | 1 STICKERS | Painting and erasing are separate operations; Undo restores prior cell snapshot, no personal images. |
| [Scrapbook Margin](scrapbook-margin/index.html) | Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px | 25 × 30 PX | Independent horizontal/vertical padding values map to CSS; verify wrapping and overflow separately. |
| [Comic Bubble](comic-bubble/index.html) | Type Hello there (eleven chars) and choose Square | 11 CHARS | Text uses safe textContent and JavaScript string units, not Unicode grapheme count. Color/shape independent. |
| [Collage Tiles](collage-tiles/index.html) | Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank | Coral: 1 / Teal: 1 / Orange: 0 | Color always overwrites cell, not a toggle; recount all colors, Clear empties grid and focus follows cell. |
| [Photo Frame Proof](photo-frame-proof/index.html) | Set border fifteen for 15 PX BORDER and CSS width 15px | 15 PX BORDER | CSS border width and color independent; px is digital preview, not physical print scale. |
| [Memory Index](memory-index/index.html) | Add initial sample, then Book club at 2026-07-01 | 2 MEMORIES | Display date sort and remove exact object; duplicate titles allowed. Synthetic record only, no actual private diary. |
| [Friend Card Pairs](friend-card-pairs/index.html) | Reveal Card1 and Card6 to match stars, one of four | 1/4 MATCHED | Matched/revealed cards disabled; mismatch requires Hide. Reset restores zero matched; no gambling. |
| [Comic Sequence](comic-sequence/index.html) | Move Hello up once and Read up once, then Check | CORRECT | Up-only neighbor movement, first item disabled. Check explicitly recomputes verdict; Reset clears. |
| [Postcard Type](postcard-type/index.html) | Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size | 30 PX · CENTER | Separate font size and alignment, visible text specimen; no actual postcard delivery. |
| [Two Tone Print](two-tone-print/index.html) | Set angle180, first #112233, leaving second #7fc7bc: generated CSS linear-gradient(180deg, #112233, #7fc7bc) | linear-gradient(180deg, #112233, #7fc7bc) | Rotation and both RGB values independent; CSS gradient text, not physical print instructions. |
| [Club Badge Maker](club-badge-maker/index.html) | Select Diamond and type ART | DIAMOND · ART | Decorative SVG polygon, letters and fill. No credential, trademark imitation or actual export. |
| [Scrapbook Chapter Tabs](scrapbook-chapter-tabs/index.html) | Add default Festival to create fourth chapter and active Festival | Festival | Unique trimmed chapter labels, remove active and clamp index. Empty model reports No chapters; no web navigation. |
| [Booklet Folio Pairs](booklet-folio-pairs/index.html) | Choose 12 pages to inspect 3 SHEETS · 12 PAGES. | 3 SHEETS · 12 PAGES | Model accepts multiples of four from 4–32, unique symbolic page numbers. Load original model.js before adapter; no print manufacturing. |
| [Reading Column Balance](reading-column-balance/index.html) | Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS. | 4 · 4 · 4 CARDS | Quotient/remainder distributes identities by column; counts differ by at most one. Load original model.js first; no actual reading records. |
| [Scrapbook Revision Proof](scrapbook-revision-proof/index.html) | Replace revised heading with the original Paper club reading day to inspect 0 ADDED · 0 REMOVED · 4 KEPT. | 0 ADDED · 0 REMOVED · 4 KEPT | Word-level longest common subsequence, counts added/removed/kept and text labels. Load original model.js first; no personal/copyrighted text. |
| [Paper Contrast Proof](paper-contrast-proof/index.html) | Set ink black and paper white, then inspect 21.00:1 CONTRAST. | 21.00:1 CONTRAST | Encoded RGB conversion, symmetric numeric relative-luminance ratio. Load original model.js first; ratio alone not accessibility certification. |

## Architecture and verification

Each component folder retains the original standalone HTML, stylesheet, script and illustration bytes. The script uses a local closure and the companion DOM, so the component itself is not a global framework API. The machine-readable catalog lists entrypoints, assets, packages, scenarios and tests. The new independent contracts capture source-declared control attributes and output selectors. New example fixtures specify concrete actions and exact expected text. Original browser tests and original runtime code remain unchanged.

For integration, retain relative paths and use a separate iframe:

```html
<iframe src="two-voices-planner/index.html" title="Two Voices Planner demonstration"></iframe>
```

```mermaid
flowchart TD
  G[Gallery search and category] --> F[Independent iframe]
  F --> D[Native labels and inputs]
  D --> M[Local model and validation]
  M --> R[Text, CSS and SVG projection]
  M --> H[History where present]
  C[Consumer supplied markup] --> D
  P[Four paper study model.js] --> M
```

The gallery adjusts its actual preview height. An embedded instance is independent of other component documents. Do not inject multiple standalone scripts into one host DOM, because the IDs in each panel are intentionally local.

Verification commands are designed for the locked development runtime:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm test
npm run test:docs
npm run test:security
npm run test:browser
npm run test:examples
npm run test:pack
# Historical neutral archive stage is separate; see docs/PACKAGES.md
```

The expanded browser suite is configured to verify 29 controls and gallery at 930, 390 and 320 CSS pixels. The independent example suite is configured to check each of 29 real iframes at all three widths, including reduced motion. Static contracts and local package installation exercise file integrity, not runtime browser behavior. Historical neutral edition verification remains separate. Strict v0.2.0 source, isolated installed archive runtime and exact Pages artifact need their own evidence; new hosted browser, advisory and GitHub publication results are recorded in the verified inventory. If the locked browser cannot install or start, record this as a blocker; do not assume static assertions prove behavior or report browser tests as passed.

## Accessibility and design

Use native labels and visible focus rings. Textual status, counts, validation and disabled states must agree with the model; an illustration or color alone is not sufficient. At narrow widths inspect actual scroll width and image decode, including reduced-motion preference. Dynamic row or grid redraw can replace focused nodes; review those cases independently. The per-panel accessibility guides describe actual native controls, not a universal conformance claim. Native button names, numeric summaries and disabled states provide reviewable cues. Review actual native keyboard settings, text and disabled states separately; no full accessibility certification is asserted.

## Security and release boundaries

All production components are dependency-free and local. They do not send data externally, make payments, open real locks, create real navigation information or perform actual event booking. Some provide explicit offline JSON or decorative SVG downloads. Never enter private data. Preserve the software-only license and strict no-art/HTML archive boundary.

The development-only browser runtime is integrity-locked; an advisory audit must be run against current data before release. The pre-release hosted advisory audit passed. Retain automated security alerts, legitimate security update proposals and private vulnerability reporting wherever available. The repository preference for a maintained main history is not a reason to weaken protections. The scheduled read-only audit complements, not replaces, real security remediation.

Historical Pages evidence remains separate from source and strict installed/archive/browser verification. Release and GitHub Packages workflows require explicit manual confirmation and separate authorized publication. No package release is implied by local verification; visibility and billing are separate account-level facts. Package distribution must not include fan raster art. Official anime IP remains excluded.

## Developer documentation

- [Design handbook](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Theme customization](docs/THEME.md)
- [Architecture](docs/ARCHITECTURE.md) · [Examples](docs/EXAMPLES.md) · [Archive tutorial](docs/TUTORIAL_ARCHIVE.md) · [Geometry models](docs/TUTORIAL_GEOMETRY.md)
- [Install and packages](docs/INSTALLATION.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security](SECURITY.md) · [Dependency policy](docs/DEPENDENCIES.md)
- [Release](docs/RELEASE.md) · [Maintenance](docs/MAINTAINERS.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md)

## Verified strict v0.2.0 distribution

The [verified inventory](docs/STAGING-INVENTORY.md) records 29 new public GitHub Package versions and named prereleases, 87 exact release attachments, and 58 public npm variants prepared offline only. Historic v0.1.0 release and 32 explicit assets preserved; no historical registry package versions were visible at baseline. All 59 canonical Pages routes, sitemap and robots.txt returned HTTP 200.

    npm install @brajesh31-dev/polar-opposites-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts

## Verified public release-file download

[Umbrella v0.2.0 archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/v0.2.0/brajesh31-dev-polar-opposites-fan-ui-0.2.0.tgz) · [Booklet Folio Pairs v0.2.0 archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/booklet-folio-pairs-v0.2.0/brajesh31-dev-polaropposites-booklet-folio-pairs-0.2.0.tgz). Both actual signed-out downloads matched recorded SHA-256 and independently installed in clean offline consumers with scripts disabled. Booklet Folio Pairs includes the exact original model.js and separate UI adapter; load the model first. GitHub Packages registry authentication is separate from public release files. Use the exact versioned preview release link, not the Latest shortcut. Public npm staging remains deferred.
