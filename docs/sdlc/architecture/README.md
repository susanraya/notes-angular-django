# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### COMP-SPA · approved · source: architecture:spa

Notes Web App is the Angular 22 single-page application that owns the entire note experience: list, editor/viewer, search box and responsive layout for phone and desktop.

Handles all note create/view/edit/delete/search logic directly in the browser and persists notes to IndexedDB. Makes no network calls for note data and requires no login.

### COMP-LOCAL-STORE · approved · source: architecture:local_store

Browser Local Store is the on-device IndexedDB persistence layer (accessed via Dexie.js) holding all note records.

Survives app reload in the same browser on the same device. By design there is no server copy, no backup, no export/import, and no sync across devices.

**Related:** COMP-SPA

### COMP-API · approved · source: architecture:api

Backend Foundation is an approved Django 5.1 service kept to satisfy the approved technology stack, not to serve notes.

By design it stores no note data and exposes no note endpoints; it exposes only a health/readiness endpoint so the hosting can be verified. Retained to leave room for a possible future server-backed need.

### COMP-DB · approved · source: architecture:db

Relational Database is an approved PostgreSQL 16 instance included only to fill the database slot in the approved stack.

Holds no note data, per the product owner's deliberate client-side-only decision. Present so the foundation is ready for potential future use, not because notes require it.

### PATH-CREATE-NOTE · approved · source: architecture:critical_path:create

Creating a plain-text note writes a new record to IndexedDB with timestamps and surfaces it at the top of the most-recently-edited list.

User types plain text and saves. A new note record is written to IndexedDB with created_at/updated_at timestamps and appears at the top of the most-recently-edited list. Empty save is handled without error; only plain text is retained (no rich formatting).

**Related:** COMP-SPA, COMP-LOCAL-STORE, ENT-NOTE

### PATH-EDIT-NOTE · approved · source: architecture:critical_path:edit

Editing a saved note updates its text and last-edited time and reorders it to the top of the list.

User opens a saved note, changes the text, and saves. The updated text and a new updated_at timestamp are persisted in IndexedDB, and the note moves to the top of the most-recently-edited list.

**Related:** COMP-SPA, COMP-LOCAL-STORE, ENT-NOTE

### PATH-SEARCH-NOTES · approved · source: architecture:critical_path:search

Searching filters the notes list by matching text while preserving most-recently-edited-first order.

User types a search term; the list filters to notes whose text matches, keeping most-recently-edited-first order. Clearing the term restores the full list. A search with no matches shows a no-results state.

**Related:** COMP-SPA, COMP-LOCAL-STORE, ENT-NOTE

### PATH-DELETE-NOTE · approved · source: architecture:critical_path:delete

Deleting a note requires confirmation and then permanently removes it from IndexedDB with no recovery path.

User initiates delete on a note; the app asks for confirmation; on confirmation the record is removed from IndexedDB so it is no longer retrievable. There is no backup or recovery mechanism.

**Related:** COMP-SPA, COMP-LOCAL-STORE, ENT-NOTE

### ENT-NOTE · approved · source: architecture:entities:note

The note entity is the sole data model in the system, stored entirely client-side.

Fields: id, text, created_at, updated_at. Stored only in browser IndexedDB; no corresponding server-side table is populated despite the PostgreSQL foundation being present.

**Related:** COMP-LOCAL-STORE

### EP-HEALTHZ · approved · source: architecture:endpoints:GET /healthz

GET /healthz is the only backend endpoint, used solely to verify the backend deployment is up.

Health/readiness check for the backend foundation so the deployment is verifiable. Returns no note data and has no relation to note functionality.

**Related:** COMP-API

### DEPLOY-SPA · approved · source: architecture:deployment_nodes:notes-spa

The Angular SPA is deployed as a static build to AWS S3 with CloudFront in front of it.

Node notes-spa: AWS S3 static hosting + CloudFront, serving the static Angular 22 build (HTML/JS/CSS). No server-side note processing occurs on this node.

**Related:** COMP-SPA

### DEPLOY-API · approved · source: architecture:deployment_nodes:notes-api

The Django backend foundation runs as a containerized service on AWS App Runner.

Node notes-api: AWS App Runner (container) running Django 5.1 on Python via gunicorn. Exists only to host the /healthz endpoint and satisfy the approved stack.

**Related:** COMP-API

### DEPLOY-DB · approved · source: architecture:deployment_nodes:notes-db

The PostgreSQL database foundation runs on AWS RDS, unused by note functionality.

Node notes-db: AWS RDS for PostgreSQL, running PostgreSQL 16. Present to complete the approved stack foundation; holds no note data.

**Related:** COMP-DB

### TECH-FRONTEND · approved · source: architecture:technology_decisions:Frontend

Angular 22 was chosen as the frontend framework over React and Vue.

Angular 22 (approved) builds the responsive SPA that owns the entire note experience -- list, editor, search and IndexedDB persistence -- using its built-in routing, forms and reactive state, with no backend round-trips. Alternatives considered: React, Vue.

**Related:** COMP-SPA

### TECH-BACKEND · approved · source: architecture:technology_decisions:Backend

Django 5.1 was chosen as the backend foundation over having no backend or using FastAPI.

Django 5.1 (approved) provides the backend foundation and a health endpoint. By the product owner's client-side-only decision it stores no note data and exposes no note API. Alternatives considered: No backend, FastAPI.

**Related:** COMP-API

### TECH-DATABASE · approved · source: architecture:technology_decisions:Database

PostgreSQL 16 was chosen to fill the database slot, with no client-side-only alternative considered viable to skip entirely.

PostgreSQL 16 (approved) fills the database slot. By deliberate design it holds no note data -- notes live in the browser's IndexedDB -- so it is present only to keep the foundation ready. Alternative considered: None (client-side only).

**Related:** COMP-DB

### TECH-CLOUD · approved · source: architecture:technology_decisions:Cloud

AWS was chosen as the cloud provider over Azure and GCP.

AWS (approved) hosts the static Angular app on S3 + CloudFront at near-zero cost and provides App Runner and RDS for the idle backend foundation. Alternatives considered: Azure, GCP.

**Related:** DEPLOY-SPA, DEPLOY-API, DEPLOY-DB
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Notes Web App (Angular SPA) | Angular 22 | Renders the notes list, note editor/viewer, search box and responsive layout for phone and desktop. Handles all note create/view/edit/delete/search logic in the browser and persists notes to IndexedDB. No login, no network calls for note data. | local_store |
| local_store | Browser Local Store (IndexedDB) | Browser IndexedDB (accessed via Dexie.js) | Client-side, on-device persistence for all note records. Survives app reload in the same browser on the same device. No server copy, no backup, no export/import, no sync across devices. | — |
| api | Backend Foundation (Django) | Django 5.1 | Approved backend foundation. By design it stores no note data and exposes no note endpoints; only a health/readiness endpoint so the hosting is verifiable. Kept to satisfy the approved stack and leave room for a future server-backed need. | db |
| db | Relational Database (foundation only) | PostgreSQL 16 | Approved database, included to satisfy the stack slot. Holds no note data by the product owner's deliberate client-side-only decision. Present so the foundation is ready. | — |

```mermaid
graph TD
  c_spa["Notes Web App (Angular SPA)"]
  c_local_store["Browser Local Store (IndexedDB)"]
  c_api["Backend Foundation (Django)"]
  c_db["Relational Database (foundation only)"]
  c_spa --> c_local_store
  c_api --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create a plain-text note

User types plain text and saves. A new note record is written to IndexedDB with created/updated timestamps and appears at the top of the most-recently-edited list. Empty save is handled without error; only plain text is retained.

- **Components:** spa, local_store
- **Modules:** note-editor.component, notes.service, note.repository (Dexie)
- **Key functions:** createNote(text), sanitizeToPlainText(input), save(), listNotes(sortByUpdatedDesc)

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant S as NotesService
  participant R as NoteRepository(Dexie)
  U->>E: Type plain text and tap Save
  E->>S: createNote(text)
  S->>S: sanitizeToPlainText(text)
  S->>R: add note with createdAt/updatedAt
  R-->>S: new note id
  S-->>E: saved note
  E-->>U: Note shown at top of list
```

### Edit a note and reorder list

User opens a saved note, changes text and saves. The updated text and a new last-edited time are persisted, and the note moves to the top of the most-recently-edited list.

- **Components:** spa, local_store
- **Modules:** note-editor.component, notes.service, note.repository (Dexie), notes-list.component
- **Key functions:** openNote(id), updateNote(id, text), touchUpdatedAt(id), refreshList()

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant S as NotesService
  participant R as NoteRepository(Dexie)
  participant L as NotesList
  U->>E: Edit text and Save
  E->>S: updateNote(id, text)
  S->>R: put note with updatedAt = now
  R-->>S: ok
  S->>L: refreshList()
  L-->>U: Edited note now at top with new time
```

### Search notes by text

User types a search term. The list filters to notes whose text matches, keeping most-recently-edited-first order. Clearing the term restores the full list; no match shows a no-results state.

- **Components:** spa, local_store
- **Modules:** search-box.component, notes.service, note.repository (Dexie), notes-list.component
- **Key functions:** search(term), filterByText(notes, term), clearSearch(), renderEmptyOrResults()

```mermaid
sequenceDiagram
  participant U as User
  participant SB as SearchBox
  participant S as NotesService
  participant R as NoteRepository(Dexie)
  participant L as NotesList
  U->>SB: Enter search term
  SB->>S: search(term)
  S->>R: read all notes
  R-->>S: notes
  S->>S: filterByText and keep updatedAt desc
  S->>L: render results or no-results state
  L-->>U: Filtered list shown
```

### Delete a note with confirmation

User deletes a note. The app confirms the action, then removes the record from IndexedDB so it is no longer retrievable (no backup/recovery).

- **Components:** spa, local_store
- **Modules:** notes-list.component, confirm-dialog.component, notes.service, note.repository (Dexie)
- **Key functions:** requestDelete(id), confirm(), deleteNote(id), refreshList()

```mermaid
sequenceDiagram
  participant U as User
  participant L as NotesList
  participant D as ConfirmDialog
  participant S as NotesService
  participant R as NoteRepository(Dexie)
  U->>L: Tap delete
  L->>D: Ask to confirm
  U->>D: Confirm
  D->>S: deleteNote(id)
  S->>R: delete note by id
  R-->>S: ok
  S->>L: refreshList()
  L-->>U: Note removed from list
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | AWS S3 static hosting + CloudFront | Static Angular 22 build (HTML/JS/CSS) | CDN edge caching; effectively unlimited for a static app at near-zero traffic | dev |
| notes-api | AWS App Runner (container) | Django 5.1 on Python (gunicorn) | Single small instance; min scale, foundation only | dev |
| notes-db | AWS RDS for PostgreSQL | PostgreSQL 16 | Single small instance; foundation only, stores no note data | dev |

| Source | Target | Protocol |
|---|---|---|
| notes-api | notes-db | PostgreSQL/TLS |

```mermaid
graph LR
  n_notes_spa["notes-spa<br/>AWS S3 static hosting + CloudFront"]
  n_notes_api["notes-api<br/>AWS App Runner (container)"]
  n_notes_db["notes-db<br/>AWS RDS for PostgreSQL"]
  n_notes_api -->|"PostgreSQL/TLS"| n_notes_db
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular | [ADR-0001](adr/frontend.md) |
| Backend | Django 5.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
