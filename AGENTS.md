# Agent Guide

Copier template for new workspace repositories.

## Project map

- `copier.yml`: field contract, defaults, validation
- `template/`: scaffold rendered into generated projects

## Project boundaries

- Template conditionals belong in Jinja; never post-process generated projects to correct template output.
