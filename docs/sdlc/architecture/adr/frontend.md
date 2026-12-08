<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular for Frontend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular
- React
- Vue

## Decision Outcome

Chosen option: Angular, because Angular 22 (approved) builds the responsive SPA that owns the entire note experience — list, editor, search and IndexedDB persistence — with built-in routing, forms and reactive state, no backend round-trips.

## Consequences

A full framework is heavier than needed for a tiny app, but it ships as a cacheable static bundle on CloudFront, so runtime cost and load are negligible.
<!-- sdlc:auto:end adr -->