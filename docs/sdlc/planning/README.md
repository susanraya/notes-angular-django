# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Covers the core note lifecycle: creating, viewing, editing and deleting plain-text notes with no login, directly in the browser.

Goal: a single user, with no login, can create, view, edit and delete plain-text notes directly in the browser. Notes are plain text only -- no rich formatting, images, attachments or voice input. All note content lives on this one device only (see EPIC-003 for the storage constraint). Stories: US-001, US-002, US-003, US-004.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Covers the notes list and search: most-recently-edited-first ordering, previews with last-edited times, and text search filtering.

Goal: the list shows every note ordered most-recently-edited first, each with a text preview and its last-edited time (assumption). Search filters the list to notes whose text matches the query. Expected scale is one person's notes -- hundreds to low thousands at most, within browser storage limits (assumption). Stories: US-005, US-006, US-007.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Covers the product's defining constraints: local-only client-side storage, no accounts/login, and no backup, export, import or sync.

Goal: notes are stored client-side only in the browser on one device (IndexedDB/localStorage); there is no server-side storage, no sync across devices (out of scope), and no backup, export or import. There is no login or authentication of any kind; privacy relies on the device being personal. These are accepted trade-offs for maximum simplicity. Stories: US-008, US-009, US-010.

**Related:** US-008, US-009, US-010

### EPIC-004 · approved · source: planning:EPIC-004

Covers delivery as a free, responsive browser-based web app usable on phone and desktop, with no native app and no payments.

Goal: the app is delivered as a responsive browser-based web app usable on phone and desktop (assumption); there is no native mobile or desktop app. The product is free with no payments, subscription or billing (assumption). Stories: US-011, US-012.

**Related:** US-011, US-012

### SPRINT-1 · approved · source: planning:Sprint 1

First sprint of plan v1: stands up the local storage foundation and core note creation/viewing capability.

Goal: Stand up local storage foundation and core note creation/viewing. Capacity: 20 points. Plan version: 1. The input does not specify which backlog items are assigned to this sprint.

### SPRINT-2 · approved · source: planning:Sprint 2

Second sprint of plan v1: completes the note lifecycle (edit/delete) plus list, preview and search.

Goal: Complete note lifecycle (edit/delete), list, preview and search. Capacity: 20 points. Plan version: 1. The input does not specify which backlog items are assigned to this sprint.

### SPRINT-3 · approved · source: planning:Sprint 3

Third sprint of plan v1: polishes the responsive layout across phone and desktop.

Goal: Responsive layout polish across phone and desktop. Capacity: 20 points. Plan version: 1. The input does not specify which backlog items are assigned to this sprint.
<!-- sdlc:auto:end narrative -->
