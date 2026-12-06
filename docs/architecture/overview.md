# AgroSave Architecture Overview

## Initial architecture

A modular platform with clear boundaries between user experience, API, domain services and persistence.

- **Web:** Next.js + TypeScript.
- **API:** FastAPI + Python.
- **Database:** PostgreSQL; add PostGIS for farm, facility, route and weather-station geospatial queries.
- **Intelligence:** isolated domain package/service for commodity knowledge, transparent rules and risk assessments.
- **Integrations:** provider adapters for weather, sensors, mapping, messaging and payments. No provider is assumed configured until credentials and contracts are verified.

## Suggested repository layout

```
apps/web/
services/api/
services/intelligence/
database/migrations/
database/seeds/
docs/product/
docs/architecture/
docs/research/
docs/operations/
tests/
.github/workflows/
```

## Domain boundaries

- Identity and access
- Farms and organisations
- Commodities and crop cycles
- Harvests and produce lots
- Drying batches and measurements
- Storage facilities and inspections
- Cold-chain assets and temperature events
- Inventory, shelf-life and loss events
- Marketplace listings, orders and fulfilment
- Learning courses, lessons, quizzes and progress
- Scientific sources, parameters and risk rules
- Notifications and audit events

## Core engineering requirements

1. Use migrations for schema evolution; never reset a persistent database as a shortcut.
2. Enforce organisation and farm-level access boundaries on the server.
3. Validate units, timestamps, coordinate reference systems and measurement provenance.
4. Use explicit API schemas and versioned endpoints.
5. Keep provider-specific integrations behind adapters.
6. Make risk outputs explainable: rule identifier, inputs, assumptions, evidence, confidence and timestamp.
7. Keep AI outputs separate from authoritative measurements and rules.
8. Add audit trails for sensitive operations.
9. Store secrets only in managed environment variables or a secrets manager, never in Git.
10. Add health checks, structured logs, metrics and backup/restore procedures before production.

## Delivery environments

- Local development
- Automated CI
- Preview/staging
- Production

Production deployment is a separate approval step. CI must not silently deploy production.
