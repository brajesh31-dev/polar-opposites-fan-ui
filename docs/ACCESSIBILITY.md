# Keyboard, feedback and accessibility review

Operate native inputs with standard keyboard behavior and read visible state text. Inspect focus after dynamic redraw, labels and disabled controls. Test three viewport widths and reduced motion. Inspect focus, feedback and controls separately; no full WCAG claim. Do not treat decorative color as validation.

## Two Voices Planner

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

**Practice:** Activate first fictional participant’s Bookshop option: zero shared. Activate second fictional participant’s Bookshop option: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

**Accessibility:** Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only.

**Boundary:** Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. Review [source guide](../two-voices-planner/README.md), [fixture](../two-voices-planner/examples/scenario.json) and [actual selector contract](../two-voices-planner/API.md).

## Book Club Ideas

Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

**Practice:** Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

**Accessibility:** Native inputs and dynamic buttons identify row idea and marked status; count supplements display. Rerender can replace focus.

**Boundary:** Invented club list, not actual voting, social feedback or preference profiling. Review [source guide](../book-club-ideas/README.md), [fixture](../book-club-ideas/examples/scenario.json) and [actual selector contract](../book-club-ideas/API.md).

## Friend Invitation

Activity, time and message fields directly compose local text preview with newline. Summary counts message characters; export saves exact preview only, never sends. Default message includes a comfortable opt-out.

**Practice:** Set activity Park walk and time17:30: first line Park walk · 17:30, second retains default invitation with no pressure. Edit body freely; local export is plain text. No recipient or network exists.

**Accessibility:** Native fields, rendered text and character count; no hidden send action. Placeholder invitation remains optional and clear.

**Boundary:** Wholesome fictional draft, no actual external messaging, booking, targeting or social contact. Review [source guide](../friend-invitation/README.md), [fixture](../friend-invitation/examples/scenario.json) and [actual selector contract](../friend-invitation/API.md).

## Stationery Checklist

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

**Practice:** Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

**Accessibility:** Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.

**Boundary:** Fictional local supply list, not actual inventory or tracking personal information. Review [source guide](../stationery-checklist/README.md), [fixture](../stationery-checklist/examples/scenario.json) and [actual selector contract](../stationery-checklist/API.md).

## Library Return Slip

Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days.

**Practice:** Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation.

**Accessibility:** Native date and number inputs and exact textual return date supplement model. Invalid feedback is direct.

**Boundary:** Fictional library arithmetic, not actual loans, penalties or legal deadlines. Review [source guide](../library-return-slip/README.md), [fixture](../library-return-slip/examples/scenario.json) and [actual selector contract](../library-return-slip/API.md).

## Comic Bubble

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

**Practice:** Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

**Accessibility:** Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.

**Boundary:** Harmless invented comic text, not actual speech/audio, messaging or official characters. Review [source guide](../comic-bubble/README.md), [fixture](../comic-bubble/examples/scenario.json) and [actual selector contract](../comic-bubble/API.md).

## Memory Index

Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted.

**Practice:** Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

**Accessibility:** Named Remove buttons identify titles; duplicates may require date context. Native date/text and textual sorted results support keyboard.

**Boundary:** Artificial scrapbook labels only, not collecting personal memory, diary or student information. Review [source guide](../memory-index/README.md), [fixture](../memory-index/examples/scenario.json) and [actual selector contract](../memory-index/API.md).

## Postcard Type

Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original.

**Practice:** Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

**Accessibility:** Native text/range/select and visible specimen provide text feedback. Size and alignment explicit.

**Boundary:** Decorative typography model, not real postcard delivery or font licensing. Review [source guide](../postcard-type/README.md), [fixture](../postcard-type/examples/scenario.json) and [actual selector contract](../postcard-type/API.md).

## Scrapbook Chapter Tabs

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

**Practice:** Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

**Accessibility:** Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.

**Boundary:** Local chapter ordering, not persistent scrapbook account, social data or actual website navigation. Review [source guide](../scrapbook-chapter-tabs/README.md), [fixture](../scrapbook-chapter-tabs/examples/scenario.json) and [actual selector contract](../scrapbook-chapter-tabs/API.md).


## Consumer accessibility for strict archives

Supply labels, native focus affordances, named actions and clear status with compatible DOM; no source illustration or HTML comes with strict archives. Both model approval checkboxes in the held planner remain independently explicit; no actual consent inference. For the four paper studies, verify readable list/column and token labels while the original model drives the adapter, and numeric contrast plus actual text and focus review; ratio alone does not establish conformance. Test source and installed consumer separately at 930, 390 and 320 CSS pixels and reduced motion. No certification is asserted.
