# AgroSave Modernization Backlog

Status: proposed; implementation status must be updated only after evidence is produced.

| ID | Priority | Work item | Acceptance evidence |
|---|---|---|---|
| MOD-001 | P0 | Farmer command centre and quick actions | Responsive tested flows for dashboard, harvest, loss and inspection capture |
| MOD-002 | P0 | Farm, organisation, crop and produce-lot domain model | Migrations, API schemas, tenant isolation tests |
| MOD-003 | P0 | Offline-first PWA foundation | Installability, local draft persistence, retry queue and sync status tests |
| MOD-004 | P0 | Weather provenance and freshness | Observation/forecast distinction, provider timestamps, stale-data warnings |
| MOD-005 | P0 | Loss-event recording and baseline | Quantity, unit, cause, quality and value; estimated/measured distinction |
| MOD-006 | P0 | CI and secure development gates | Pull request workflow runs tests, lint, type checks and dependency checks |
| MOD-007 | P1 | QR produce-lot traceability | QR resolves authorised lot timeline and audit events |
| MOD-008 | P1 | Drying and storage workflows | Batch, moisture, temperature, humidity and inspection records with provenance |
| MOD-009 | P1 | AgroSave Professor grounded AI | Cited retrieval, uncertainty, safety tests and human escalation |
| MOD-010 | P1 | AgroSave Academy | Courses, lessons, quizzes, progress and accessible mobile experience |
| MOD-011 | P1 | Cooperative and extension workflows | Role-based membership, shared facilities and consent controls |
| MOD-012 | P1 | Shona/Ndebele learning and voice | Human-reviewed language content, speech fallback and usability tests |
| MOD-013 | P1 | Open API and farmer data portability | Versioned OpenAPI, CSV export and access audit |
| MOD-014 | P2 | Geospatial and satellite layers | Source/resolution metadata and locally validated interpretation |
| MOD-015 | P2 | IoT edge integrations | Authenticated device registry, buffered ingestion and sensor health monitoring |
| MOD-016 | P2 | Predictive analytics | Representative labelled dataset, independent validation and model card |
| MOD-017 | P2 | Partner finance/insurance integrations | Approved partner, consent, compliance and security review |

## Implementation rule

Work in small pull requests. Do not mark a task done until code, tests, documentation and preview evidence exist. Never commit secrets or real farmer data. Do not deploy production or alter shared infrastructure as part of this backlog without explicit approval.
