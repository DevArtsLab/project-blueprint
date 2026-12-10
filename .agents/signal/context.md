# Project context

- Updated: 2026-12-09
- Repository or folder: DevArtsLab/project-blueprint
- Visibility: public
- Context confidence: verified

## Purpose

Copier template for new DevArts Lab workspace repositories; consumed by the
`devartslab-project-new` skill to scaffold projects.

## Current state

Supports factory variants via `has_media`, `has_worker`, `has_docs` options
(DEV-175). Ships a reusable Python quality scaffold (Ruff lint, import
sorting, formatting, pre-commit) added under DEV-221. Latest work pins the
project-installed Ruff binary in `make check`.

## Technology and architecture

- `copier.yml` is the field contract: names, defaults, validation.
- `template/` holds the rendered project skeleton.
- `project.json` records template metadata for fleet tooling.

## Key locations

- `copier.yml`: input contract.
- `template/`: project skeleton.

## Sources

- https://github.com/DevArtsLab/project-blueprint
- https://linear.app/devartslab/issue/DEV-175
