<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- None (client-side only)

## Decision Outcome

Chosen option: PostgreSQL 16, because PostgreSQL 16 (approved) fills the database slot. By deliberate design it holds no note data — notes live in the browser's IndexedDB — so it is present only to keep the foundation ready.

## Consequences

An unused database adds a little hosting cost for zero note storage, accepted because it satisfies the approved stack and future-proofs the foundation.
<!-- sdlc:auto:end adr -->