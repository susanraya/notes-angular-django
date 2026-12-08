<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because AWS (approved) hosts the static Angular app on S3 + CloudFront at near-zero cost and provides App Runner and RDS for the idle backend foundation.

## Consequences

For a pure static app the backend/DB nodes are optional overhead, but they are kept minimal (dev-sized) so the free product stays cheap to run.
<!-- sdlc:auto:end adr -->