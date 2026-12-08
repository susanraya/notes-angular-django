<!-- sdlc:auto:start adr -->
# ADR-0002: Use Django 5.1 for Backend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Django 5.1
- No backend
- FastAPI

## Decision Outcome

Chosen option: Django 5.1, because Django 5.1 (approved) provides the backend foundation and a health endpoint. By the product owner's client-side-only decision it stores no note data and exposes no note API.

## Consequences

The backend is effectively idle for the MVP, which is wasted capacity, but it keeps the approved foundation ready should server-side features ever be added without re-platforming.
<!-- sdlc:auto:end adr -->