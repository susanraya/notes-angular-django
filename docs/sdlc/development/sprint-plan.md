# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up local storage foundation and core note creation/viewing

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a plain-text note | 5 | frontend-agent | US-008 |
| US-002 | Story | View a note's full text | 3 | frontend-agent | US-001 |
| US-008 | Story | Store notes in the browser on one device only | 8 | frontend-agent | — |
| ↳ US-008-T1 | Task | Set up Dexie.js IndexedDB schema for notes | — | frontend-agent | — |
| ↳ US-008-T2 | Task | Implement notes repository service | — | frontend-agent | — |
| ↳ US-008-T3 | Task | Handle storage edge cases | — | frontend-agent | — |
| US-009 | Story | Use the app with no login or account | 1 | frontend-agent | — |
| US-010 | Story | Accept that clearing the browser or losing the device loses all notes | 2 | frontend-agent | — |
| US-012 | Story | Use the app free of charge | 1 | frontend-agent | — |

## Sprint 2: Sprint 2

Complete note lifecycle (edit/delete), list, preview and search

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-003 | Story | Edit an existing note | 3 | frontend-agent | US-001 |
| US-004 | Story | Delete a note | 3 | frontend-agent | US-001 |
| US-005 | Story | See all notes in a most-recently-edited-first list | 5 | frontend-agent | US-008, US-001 |
| US-006 | Story | See a preview and last-edited time for each note | 2 | frontend-agent | US-005 |
| US-007 | Story | Search notes by text | 5 | frontend-agent | US-005 |

## Sprint 3: Sprint 3

Responsive layout polish across phone and desktop

Capacity: 20 points · Committed: 5

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-011 | Story | Use the app responsively on phone and desktop browsers | 5 | frontend-agent | US-005, US-007, US-002 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
