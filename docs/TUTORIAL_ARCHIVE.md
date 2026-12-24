# Peaceful school scrapbook workshop

These independent practice exercises demonstrate same-day intervals, fixed capacity, unique names, conserved tokens, toy arithmetic and local records. They are not real event management, transactions or navigation. Reload before repeating a case.

## Two Voices Planner

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

**Practice:** Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

**Accessibility:** Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only.

**Boundary:** Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. Review [source guide](../two-voices-planner/README.md), [fixture](../two-voices-planner/examples/scenario.json) and [actual selector contract](../two-voices-planner/API.md).

## Outing Window

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

**Practice:** Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

**Accessibility:** Native time controls plus exact shared duration and each window length support nonvisual understanding. Invalid text is explicit.

**Boundary:** Fictional after-school scheduling math only, not a real meeting or coordination service. Review [source guide](../outing-window/README.md), [fixture](../outing-window/examples/scenario.json) and [actual selector contract](../outing-window/API.md).

## Stationery Match

Two independent selects choose one of three named palette entries each. Display renders both color names/swatches and summary tests exact equality. No preference ranking or inference exists.

**Practice:** Initial colors differ, TWO SHADES. Choose Coral for second and SAME SHADE appears; select another color again to restore two, while first remains independent.

**Accessibility:** Native labeled selects and named swatches and text same/different state preserve each choice independently.

**Boundary:** Digital color comparison without value judgment, real relationships or communication. Review [source guide](../stationery-match/README.md), [fixture](../stationery-match/examples/scenario.json) and [actual selector contract](../stationery-match/API.md).

## Book Club Ideas

Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

**Practice:** Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

**Accessibility:** Native inputs and dynamic buttons identify row idea and marked status; count supplements display. Rerender can replace focus.

**Boundary:** Invented club list, not actual voting, social feedback or preference profiling. Review [source guide](../book-club-ideas/README.md), [fixture](../book-club-ideas/examples/scenario.json) and [actual selector contract](../book-club-ideas/API.md).

## Snack Split

Integer model piece count divided by friend count yields floor quotient and remainder. Every sample place has same quotient; leftovers stay outside, and no diet, preference or consumption model is included.

**Practice:** Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change.

**Accessibility:** Native number/range inputs and per-place numeric text communicate actual arithmetic beyond decorative portions.

**Boundary:** Pure fictional arithmetic, not real food, dietary or nutritional advice. Review [source guide](../snack-split/README.md), [fixture](../snack-split/examples/scenario.json) and [actual selector contract](../snack-split/API.md).

## Talk Topic Deck

Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests.

**Practice:** Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

**Accessibility:** Text prompt and bookmark list/count readable with keyboard-native Next, Save and Clear. No selection required to skip.

**Boundary:** Low-pressure fictional prompts only, not real advice on persuading, contacting or profiling a person. Review [source guide](../talk-topic-deck/README.md), [fixture](../talk-topic-deck/examples/scenario.json) and [actual selector contract](../talk-topic-deck/API.md).

## Friend Invitation

Activity, time and message fields directly compose local text preview with newline. Summary counts message characters; export saves exact preview only, never sends. Default message includes a comfortable opt-out.

**Practice:** Set activity Park walk and time17:30: first line Park walk · 17:30, second retains default invitation with no pressure. Edit body freely; local export is plain text. No recipient or network exists.

**Accessibility:** Native fields, rendered text and character count; no hidden send action. Placeholder invitation remains optional and clear.

**Boundary:** Wholesome fictional draft, no actual external messaging, booking, targeting or social contact. Review [source guide](../friend-invitation/README.md), [fixture](../friend-invitation/examples/scenario.json) and [actual selector contract](../friend-invitation/API.md).

## Festival Timetable

Local events store trimmed name and time. Adding existing exact name replaces that record with chosen time; display sorts ISO-like time strings ascending. Remove deletes exact record. Blank names/time rejected by no addition.

**Practice:** Add initial event, add Music at 13:00 and it precedes later original activity; count two. Re-add Music at another time to update rather than duplicate. Remove exact event to reduce count.

**Accessibility:** Text time/name and named remove operate independently of visual order. Native time input and text control support keyboard.

**Boundary:** Artificial school-day schedule, not actual student data, events or reservations. Review [source guide](../festival-timetable/README.md), [fixture](../festival-timetable/examples/scenario.json) and [actual selector contract](../festival-timetable/API.md).

## Study Session Mix

Three subjects each hold selected minutes; model cap ninety. Sum determines remaining 90−total or over total−90. Each progress bar has same max ninety; no automatic redistribution.

**Practice:** Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining.

**Accessibility:** Native ranges and subject text minutes provide feedback; summary distinguishes over vs left independently of progress bars.

**Boundary:** Local numerical exercise only, not personalized study advice or school record. Review [source guide](../study-session-mix/README.md), [fixture](../study-session-mix/examples/scenario.json) and [actual selector contract](../study-session-mix/API.md).

## Stationery Checklist

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

**Practice:** Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

**Accessibility:** Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.

**Boundary:** Fictional local supply list, not actual inventory or tracking personal information. Review [source guide](../stationery-checklist/README.md), [fixture](../stationery-checklist/examples/scenario.json) and [actual selector contract](../stationery-checklist/API.md).
