# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core note lifecycle: a single user with no login can create, view, edit and delete plain-text notes directly in the browser.

Notes are plain text only -- no rich formatting, images, attachments or voice input (stated fact). All note content lives on this one device only, per the storage epic's client-side-only constraint.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Notes list and search: the list shows every note ordered most-recently-edited first, each with a preview and last-edited time, and search filters by matching text.

List ordering, preview and last-edited time are stated as an assumption in the epic. Expected scale is one person's notes -- hundreds to low thousands at most, within browser storage limits (also stated as an assumption).

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

The product's defining constraints: local-only storage, no accounts, no backup, no sync -- all surfaced explicitly as assumptions.

Notes are stored client-side only in the browser on one device (IndexedDB/localStorage); no server-side storage, no cross-device sync (out of scope), and no backup, export or import. There is no login or authentication of any kind; privacy relies on the device being personal. These are the user's accepted trade-offs for maximum simplicity.

**Related:** US-008, US-009, US-010

### EPIC-004 · approved · source: planning:EPIC-004

The app is delivered as a free, responsive browser-based web app usable on phone and desktop, with no native app and no cost.

Delivery as a responsive browser app on phone and desktop is stated as an assumption, as is the no-payment/no-subscription/no-billing model.

**Related:** US-011, US-012
<!-- sdlc:auto:end narrative -->
