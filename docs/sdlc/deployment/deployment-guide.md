# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | AWS S3 static hosting + CloudFront | Static Angular 22 build (HTML/JS/CSS) | CDN edge caching; effectively unlimited for a static app at near-zero traffic | dev |
| notes-api | AWS App Runner (container) | Django 5.1 on Python (gunicorn) | Single small instance; min scale, foundation only | dev |
| notes-db | AWS RDS for PostgreSQL | PostgreSQL 16 | Single small instance; foundation only, stores no note data | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_notes_spa["notes-spa<br/>AWS S3 static hosting + CloudFront"]
  n_notes_api["notes-api<br/>AWS App Runner (container)"]
  n_notes_db["notes-db<br/>AWS RDS for PostgreSQL"]
  n_notes_api -->|"PostgreSQL/TLS"| n_notes_db
```
<!-- sdlc:auto:end topology -->
