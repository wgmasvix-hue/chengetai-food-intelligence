# ChengetAi Zim — Production Architecture and Readiness Standard

## Status

This document defines the production target. It does not claim the current repository already contains a runnable application or that any service is deployed.

## Recommended system shape

Start as a modular monolith with clean domain boundaries. Split services only when measured scale, isolation or operational needs justify it.

- Web/PWA: Next.js + TypeScript.
- API: FastAPI + Python with typed request/response schemas and OpenAPI.
- Persistence: PostgreSQL; PostGIS only when spatial query requirements are implemented.
- Background work: durable queue and worker for notifications, imports, report generation and sensor ingestion.
- File storage: private S3-compatible object storage with signed, short-lived access; malware scanning for uploaded documents.
- Intelligence: versioned rules/knowledge package separated from LLM generation.
- Search: PostgreSQL full-text first; add vector retrieval only with source-level ACL enforcement and evaluation.
- Observability: structured logs, metrics, traces, error reporting and health/readiness endpoints.
- Deployment: preview/staging first, production after explicit approval and release checklist.

## Domain boundaries

1. Identity, sessions, roles and organisation membership.
2. Farms, facilities, fields and optional geospatial references.
3. Crop cycles, commodities and reference catalogues.
4. Harvest events, produce lots and lot lineage.
5. Drying batches and measurements.
6. Storage facilities, inspections and stock movements.
7. Cold-chain assets and temperature events.
8. Inventory, shelf life, loss and spoilage events.
9. Suppliers, buyers, listings, offers, orders and fulfilment.
10. Scientific sources, parameters, rules and review history.
11. Learning content and learner progress.
12. Notifications, consent, audit and data-subject requests.

## Core data integrity

- Use UUID/ULID identifiers; never expose sequential database IDs as public identifiers.
- Use tenant/organisation scoping on every business record and enforce it server-side.
- Use database constraints for required relationships, non-negative quantities where valid, enumerations and unique business keys.
- Store quantities as numeric/decimal with explicit unit; never use binary floating point for measured or financial values.
- Store money as integer minor units plus ISO currency code; preserve quote currency and transaction currency.
- Store timestamps in UTC; retain source timezone/local business date where relevant.
- Use append-only event records for stock movement, measurement history and audit-sensitive actions.
- Model corrections as new events or audited revisions; do not erase historical evidence.
- All sync-capable writes need idempotency keys.
- Add optimistic concurrency/version checks for offline conflict resolution.
- Preserve source, collector, device/sensor, method, timestamp, location precision and quality flags on observations.

## Security and privacy

- Use managed secrets; never commit credentials, tokens, private farmer data or production exports.
- Password hashing with a modern password-hashing algorithm; secure session cookies, CSRF protection where cookie auth is used, rate limiting and brute-force controls.
- MFA for privileged administrators; step-up authentication for high-risk actions.
- RBAC plus organisation/farm-level authorisation; default deny.
- Tenant-isolation tests for every API resource and background job.
- Encrypt transport and storage; protect backups and object storage.
- Signed upload/download URLs with short expiry and ownership checks.
- Audit authentication, role changes, data exports, consent changes, data corrections and administrative access.
- Data minimisation, purpose limitation, retention/deletion policy and data-subject request workflow.
- Complete Zimbabwe legal review for Cyber and Data Protection Act and S.I. 155 of 2024 licensing/DPO obligations before processing real farmer personal data. Cross-border hosting/transfer must be reviewed before enabling it.
- No production data in developer laptops, test fixtures or preview environments.

## Scientific integrity and AI governance

Every parameter and rule must contain:
- Stable identifier and semantic version.
- Commodity, variety/context and applicability.
- Value, unit, valid range and conditions (if known).
- Source title, publisher, URL/DOI, page/section and publication date.
- Evidence quality, review status, reviewer and review date.
- Effective date and superseded date.

Risk result must retain rule version, input snapshot, assumptions, missing inputs, output, explanation, timestamp and source links. AI must never silently alter rule thresholds or measurements. Human review is required for high-impact or uncertain advice.

## Provider integrations

Use adapters with timeouts, retries, circuit breakers, rate limits, source attribution and contract tests:
- Weather: official Meteorological Services Department and/or licensed provider; confirm data access and redistribution terms.
- Market prices: ZMX/AMA/other authorised sources; confirm permission, methodology, timestamp, unit, grade and location.
- Payments: authorised payment provider only; do not store card or mobile-money PIN credentials.
- Messaging: authorised SMS/WhatsApp provider; opt-in, unsubscribe and delivery audit.
- Mapping/geocoding: provider with approved Zimbabwe coverage and permitted offline caching.
- IoT: authenticated device identity, signed payloads, replay protection, calibration metadata and telemetry validation.

No adapter should be represented as live until credentials, terms, data quality and monitoring are verified.

## Reliability and operations

- Separate development, preview/staging and production environments.
- Database migrations are reviewed, forward-only and tested against a representative database.
- Automated tests: unit, API integration, migration, tenant isolation, offline sync, permission and end-to-end critical workflows.
- CI: lint, formatting, type checks, tests, dependency/security scanning and build.
- Backups: encrypted, automated, monitored; define RPO/RTO and perform restore drills.
- Logs: redact personal data, tokens, precise coordinates and sensitive payloads.
- Health checks: liveness, readiness, database and queue dependencies.
- Rate limiting, request-size limits, upload scanning, WAF/reverse-proxy protections and alerting.
- Document incident response, vulnerability reporting, key rotation and rollback.
- No production deployment, DNS changes, paid provider activation or destructive database operation without explicit approval.

## Release gates

A release is production-ready only when:
1. Critical user journeys pass automated and manual tests.
2. Tenant isolation and authorisation tests pass.
3. Migrations and rollback/forward recovery are tested.
4. Security review and dependency scanning are clean or have approved exceptions.
5. Backup restore is demonstrated.
6. Provider data licensing and source attribution are verified.
7. Privacy notices, consent, retention and data-subject processes are approved.
8. Monitoring, alerting, support ownership and incident runbooks exist.
9. Performance is tested on low-end mobile devices and constrained networks.
10. Named product owner approves release.

## Initial non-functional targets (to validate in pilot)

- PWA shell and core screens usable on a low-end Android device.
- Text-first core pages target < 200 KB compressed initial application payload where feasible, excluding optional assets.
- Core read APIs p95 < 800 ms under agreed pilot load; write APIs p95 < 1.2 s, excluding external providers.
- Offline capture survives app restart and safely syncs when connectivity returns.
- No cross-tenant data exposure in automated security tests.
- Target service availability and recovery objectives to be set after hosting, support and pilot requirements are agreed; do not publish an SLA prematurely.
