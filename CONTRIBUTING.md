# Contributing to AgroSave

## Workflow

1. Create an issue describing the problem or feature.
2. Create a focused branch from the default branch: `feat/<short-name>`, `fix/<short-name>` or `docs/<short-name>`.
3. Keep changes small and testable.
4. Add or update tests and documentation.
5. Open a pull request with scope, implementation notes, test evidence, risks and migration impact.
6. Obtain review before merging.

## Required checks

As application code is introduced, pull requests must pass relevant formatting, lint, type, unit, integration and security checks.

## Data and secrets

- Never commit credentials, tokens, private keys, production database dumps or personal farmer records.
- Use synthetic data in tests and examples.
- Do not put secrets in logs, screenshots or issue descriptions.
- Report suspected security issues privately to the repository owner rather than publishing exploit details.

## Scientific content

Every scientific parameter or recommendation must have a traceable source, units, applicability and review status. Clearly label assumptions and unresolved research questions. Do not manufacture citations or thresholds.

## Scope

Keep contributions within ChengetAI AgroSave. Avoid unrelated applications and infrastructure changes.
