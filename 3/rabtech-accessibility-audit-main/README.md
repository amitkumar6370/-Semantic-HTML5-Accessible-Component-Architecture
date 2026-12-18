# RabTech Accessibility Audit

Repository for the Accessibility Baseline & Repository Architecture Audit.

## Project structure
- `client/` — frontend application and UI assets
- `server/` — backend/API code (if required by the project)
- `docs/` — audit notes, methodology, and architecture documentation
- `reports/` — Lighthouse and accessibility audit outputs
- `tests/` — manual and automated test notes

## Current audit scope
Target website: https://www.w3.org/

A Lighthouse accessibility report shared for this audit showed an accessibility score of 95 and one confirmed automated issue: an image element without an `alt` attribute. Manual checks should only be marked as failed when reproducible evidence is recorded.

## How to use
Upload this folder's contents to the GitHub repository. Keep the folder names as shown. Add your actual Lighthouse report/screenshots to `reports/` when available.
