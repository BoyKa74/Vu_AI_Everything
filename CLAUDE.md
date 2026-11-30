# CLAUDE.md

This repository uses [`AGENTS.md`](AGENTS.md) as its canonical project memory and operating guide.

Read `AGENTS.md` before changing the catalog, the taxonomy, the UI or the contribution workflow. In particular:

- The site is static HTML/CSS/JS with no build step.
- `assets/data.js` is the single source of truth.
- Every item needs both Vietnamese and English descriptions.
- Resources are many-to-many with specialties; never duplicate a resource.
- Run `python3 scripts/validate_catalog.py` after data changes.
- Keep the dark editorial visual language, the light theme, the star CTA and the PR-review protection.
