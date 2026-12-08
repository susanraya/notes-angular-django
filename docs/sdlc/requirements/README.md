# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-001 · approved · source: requirements:technology-stack

Technology stack approved by the product owner (requirements v1): Django backend, AWS hosting, PostgreSQL database, Angular frontend.

- Backend: Django 5.1.
- Cloud: AWS -- chosen as the reliable, low-cost place to serve a single responsive web page at effectively zero traffic; AWS was the only cloud option offered.
- Database: PostgreSQL 16 -- included only to satisfy the architecture slot; by product design notes are never stored centrally, they live only in the browser's IndexedDB, so this database holds no note data.
- Frontend: Angular 22.
Design must use exactly this stack, no substitutions.

### REQ-002 · approved · source: requirements:scope

Defines what is in and out of scope for this lightweight-delivery project.

In scope: create a plain-text note; view a note's full text; edit an existing note; delete a note; notes list ordered most-recently-edited first; note preview and last-edited time in the list; text search across all notes; responsive browser layout for phone and desktop; notes stored in the browser on one device with no server storage or sync; no login or accounts (privacy relies on a personal device); no backup, export or import (clearing the browser loses all notes); free product with no payments or billing.
Out of scope: syncing notes across multiple devices -- explicitly not to be designed or built.

### REQ-003 · approved · source: requirements:functional:writing-notes

Feature group covering the core note lifecycle: create, view, edit and delete a plain-text note.

- Create a plain-text note: user creates a new note, types plain text and saves it with no setup or login; saving an empty note either keeps it empty or declines without losing the user's place; only plain text is kept -- no rich formatting, images, attachments or voice input.
- View a note's full text: opens a selected note and shows its full plain-text content along with its last-edited time.
- Edit an existing note: user changes the text of a saved note and saves it again; the updated text is stored, last-edited time is set to now, and the note moves to the top of the most-recently-edited list.
- Delete a note: user deletes an unwanted note, removing it from the list so it can no longer be retrieved; the app confirms or clearly signals the deletion so a note is not lost by accident.

### REQ-004 · approved · source: requirements:functional:notes-list-and-search

Feature group covering the notes list, previews and search.

- Most-recently-edited notes list: shows all saved notes in a single list ordered most-recently-edited first; an empty state invites the user to create their first note when there are none.
- Preview and last-edited time: each note in the list shows a short preview of its text and its last-edited time; long text is truncated in the preview, with full text available by opening the note.
- Search notes by text: user types a search term to filter the list to matching notes, keeping most-recently-edited-first order; a clear no-results state is shown when nothing matches; clearing the term shows the full list again.

### REQ-005 · approved · source: requirements:functional:storage-and-access

Feature group covering local-only storage and the no-login, no-backup trade-offs.

- Local browser storage only: notes are saved client-side in the browser on one device; reopening the app in the same browser on the same device shows previously saved notes; notes do not appear on a different device or browser because they are not synced.
- No login or accounts: app usable immediately with no login, account creation or authentication step.
- No backup, export or import: no such feature is offered, keeping the product maximally simple; the user knowingly accepts that clearing the browser or losing the device loses all notes.

### REQ-006 · approved · source: requirements:functional:app-delivery

Feature group covering how the app is delivered and its cost model.

- Responsive browser layout: delivered only as a browser-based web app that adapts its layout to desktop and phone screens, keeping all core actions usable; no native mobile or desktop app is provided.
- Free to use: creating, editing, viewing, deleting and searching notes are all available with no payment, subscription or billing requested at any point.

### REQ-007 · approved · source: requirements:NFR-001

Privacy requirement: notes never leave the device.

Notes are stored only in the user's own browser on their device; no note content is ever sent to or stored on a server.

### REQ-008 · approved · source: requirements:NFR-002

Accepted privacy risk: no login means anyone with device access can read all notes.

The app has no login, account or authentication of any kind, so anyone who can open this browser on this device can read all the notes. Privacy relies on the device being personal. This trade-off was accepted for maximum simplicity.

### REQ-009 · approved · source: requirements:NFR-003

Accepted availability risk: no backup means data loss is permanent.

There is no backup, export or import. Clearing the browser's data, or losing or resetting the device, permanently loses all notes with no way to recover them. This trade-off was accepted for maximum simplicity.

### REQ-010 · approved · source: requirements:NFR-004

Scalability requirement: the app must stay usable for one person's full note collection.

The notes list must load and remain usable for one person's collection on the order of hundreds to low thousands of notes, within the browser's local storage limits. Target: hundreds to low thousands of notes.

### REQ-011 · approved · source: requirements:NFR-005

Compatibility requirement: responsive layout for both phone and desktop browsers.

The app's layout adapts responsively so the notes list, note view and search are laid out and usable in a browser on both larger desktop screens and smaller phone screens.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-08

**Capabilities in scope:** Create a plain-text note, View a note's full text, Edit an existing note, Delete a note, Notes list ordered most-recently-edited first, Note preview and last-edited time in the list, Text search across all notes, Responsive browser layout for phone and desktop, Notes stored in the browser on one device, with no server storage or sync, No login or accounts; privacy relies on a personal device, No backup, export or import; clearing the browser loses all notes, Free product with no payments or billing

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Django | — |
| cloud | AWS | The app is a responsive web page that anyone visits in their browser, so it just needs a reliable place on the internet to be served from. AWS is the only cloud option offered and is more than capable of hosting a single static web app at effectively zero traffic, keeping your free product cheap to run. |
| database | PostgreSQL | You deliberately chose to keep every note inside the browser on one device, with no server copy, so in practice this product stores nothing in a central database — the notes live in the browser's own storage (IndexedDB). PostgreSQL is the only database option offered and is included so the foundation is ready, but by your own design decision it holds no note data. I'm naming it only to satisfy the slot, not because your notes need it. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Create and manage plain-text notes

The core note lifecycle: a single user, with no login, can create, view, edit and delete plain-text notes directly in the browser. Notes are plain text only — no rich formatting, images, attachments or voice input (fact). All note content lives on this one device only; see the storage epic for the client-side-only constraint.

### US-001: Create a plain-text note

**Priority:** critical

> As a person using the notes app, I want to create a new plain-text note and save it, so that I can capture a thought without any setup or login.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the notes app with no note open | I choose to create a new note, type plain text and save it | the note is stored and appears in my notes list |
| AC-002 | I am creating a new note | I save it with no text entered | the app either keeps it as an empty note or declines to save without losing my place, and does not error out |
| AC-003 | I am typing a note | I enter formatting such as bold, images or attachments | only plain text is retained; no rich formatting, images, attachments or voice input are supported |

### US-002: View a note's full text

**Priority:** critical

> As a person using the notes app, I want to open a note and read its full text, so that I can see everything I wrote, not just the preview.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have one or more saved notes | I select a note from the list | the note's full plain-text content is displayed along with its last-edited time |

### US-003: Edit an existing note

**Priority:** critical

> As a person using the notes app, I want to change the text of a note I already saved, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have a saved note open | I change its text and save | the updated text is stored and shown when I view the note again |
| AC-006 | I edit and save a note | the edit is saved | the note's last-edited time updates to the current time and it moves to the top of the most-recently-edited list |

### US-004: Delete a note

**Priority:** high

> As a person using the notes app, I want to delete a note I no longer want, so that my list stays relevant to me.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | I have a saved note | I delete it | the note is removed from the list and is no longer retrievable, since there is no backup, export or import |
| AC-008 | I choose to delete a note | the delete action is triggered | the app confirms or clearly signals the deletion so I do not lose a note by accident |

## EPIC-002: Browse and search notes

The notes list and search. The list shows every note ordered most-recently-edited first, each with a text preview and its last-edited time (assumption). Search filters the list to notes whose text matches the query. Expected scale is one person's notes — hundreds to low thousands at most, within browser storage limits (assumption).

### US-005: See all notes in a most-recently-edited-first list

**Priority:** critical

> As a person using the notes app, I want to see all my notes in a list ordered with the most recently edited first, so that my latest work is easiest to find.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I have several saved notes edited at different times | I open the notes list | notes are shown ordered most-recently-edited first |
| AC-010 | I have no saved notes | I open the notes list | an empty state is shown that invites me to create my first note |
| AC-011 | I have on the order of hundreds to low thousands of notes | I open the list | the list loads and remains usable within browser storage limits |

### US-006: See a preview and last-edited time for each note

**Priority:** high

> As a person using the notes app, I want each note in the list to show a text preview and its last-edited time, so that I can recognise a note without opening it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am viewing the notes list | I look at a note entry | it shows a preview of the note's text and the time it was last edited |
| AC-013 | a note's text is longer than the preview area | it appears in the list | the preview is truncated and the full text is available by opening the note |

### US-007: Search notes by text

**Priority:** high

> As a person using the notes app, I want to search across all my notes by text, so that I can quickly find a note among many.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I have multiple saved notes | I enter a search term | the list is filtered to notes whose text matches the term, keeping the most-recently-edited-first order |
| AC-015 | I have an active search | no note text matches the term | a clear no-results state is shown |
| AC-016 | I have an active search | I clear the search term | the full notes list is shown again |

## EPIC-003: Local-only storage with no accounts, backup or sync

The product's defining constraints, surfaced explicitly as assumptions. Notes are stored client-side only in the browser on one device (IndexedDB/localStorage); there is no server-side storage, no sync across devices (out of scope), and no backup, export or import. There is no login or authentication of any kind; privacy relies on the device being personal. These are the user's accepted trade-offs for maximum simplicity.

### US-008: Store notes in the browser on one device only

**Priority:** critical

> As a person using the notes app, I want my notes stored locally in my browser on this device, so that nothing is sent to a server and I keep full control on my own device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I create or edit notes | the notes are saved | they are stored client-side in the browser (e.g. IndexedDB/localStorage) with no data sent to or stored on a server |
| AC-018 | I have saved notes on this device and browser | I reopen the app in the same browser on the same device | my previously saved notes are still present |
| AC-019 | I use a different device or a different browser | I open the app there | my notes do not appear, because notes do not sync across devices |

### US-009: Use the app with no login or account

**Priority:** high

> As a person using the notes app, I want to use the app immediately without any login, account or authentication, so that there is zero setup and maximum simplicity.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I open the app for the first time | the app loads | I can create and read notes with no login, account creation or authentication step |
| AC-021 | anyone has access to this browser on this device | they open the app | they can see all the notes, because there is no authentication and privacy relies on the device being personal |

### US-010: Accept that clearing the browser or losing the device loses all notes

**Priority:** medium

> As a person using the notes app, I want to understand there is no backup, export or import, so that I knowingly accept that clearing the browser or losing the device loses all notes in exchange for simplicity.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I am using the app | I look for a backup, export or import feature | none is offered, consistent with the decision to keep the product maximally simple |
| AC-023 | I clear my browser data or lose or reset the device | I reopen the app | the notes stored only in that browser are gone with no way to recover them |

## EPIC-004: Free, responsive browser delivery

The app is delivered as a responsive browser-based web app usable on phone and desktop (assumption); there is no native mobile or desktop app. The product is free with no payments, subscription or billing (assumption).

### US-011: Use the app responsively on phone and desktop browsers

**Priority:** high

> As a person using the notes app, I want the app to work and read well in my browser on both phone and desktop, so that I can use my notes on whatever device's browser I have to hand.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I open the app in a desktop browser | the app loads | the list, note view and search are laid out and usable for a larger screen |
| AC-025 | I open the app in a phone browser | the app loads | the layout adapts to the smaller screen and all core actions remain usable |
| AC-026 | I am using the app | I look for a native mobile or desktop app to install | none is provided, as the product is delivered only as a browser-based web app |

### US-012: Use the app free of charge

**Priority:** medium

> As a person using the notes app, I want to use the app with no cost, so that I can keep notes without any payment or subscription.

| ID | Given | When | Then |
|---|---|---|---|
| AC-027 | I use any feature of the app | I create, edit, view, delete or search notes | no payment, subscription or billing is requested at any point |
<!-- sdlc:auto:end epics -->
