# Two Voices Planner: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Named `Suzuki prefers Bookshop`.
2. Named `Tani prefers Bookshop`.
3. Value `#choice` with value `Bookshop`.
4. Click `#agreeA`.
5. Click `#agreeB`.
6. Click `#confirm`.

Expected: CONFIRMED · Bookshop at `#summary`. Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only. Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Historical neutral staged example remains separate; new strict v0.2.0 deliberately excludes HTML and examples. Run this fixture from authorized source. Held source-only in strict v0.2.0: fixed named franchise runtime and CSS portrait WebP coupling. Historical v0.1.0 artifacts and source remain preserved; no new package coordinate or public npm submission.
