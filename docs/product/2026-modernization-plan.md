# AgroSave Modernization Plan — 2026

## Product direction

Build AgroSave as a farmer-centred, offline-capable post-harvest operating system for Zimbabwe and African value chains. AI is an enabling layer; the product's value is reducing avoidable food loss, improving decisions and creating trustworthy records.

## Experience improvements

### Farmer home
- Personalised action feed: today's tasks, weather risks, harvest events, drying/storage checks and market opportunities.
- One-tap quick capture for harvest, moisture, temperature, spoilage and sales.
- Large touch targets, readable typography, low-data screens and accessible colour contrast.
- Display data freshness and whether a value is measured, forecast, estimated or manually entered.

### Offline-first PWA
- Installable web app with application shell and essential reference content cached.
- Local draft capture for farm activities and measurements.
- Durable sync queue with retry, idempotency keys, timestamps and visible sync status.
- Conflict resolution that preserves both versions for review rather than silently overwriting farmer records.
- Explicit limits: no false promise that live weather, marketplace transactions or AI work offline.

### AgroSave Professor
- Retrieval from reviewed AgroSave knowledge, course material and approved sources.
- Citations, source dates, commodity and location context, confidence/limitations.
- Ask follow-up questions when crop, storage conditions or measurement units are missing.
- Voice input/output as an optional enhancement; provide text fallback.
- Shona and Ndebele content must be reviewed by fluent speakers and subject specialists.
- Escalate food-safety, pesticide, mycotoxin and other high-risk questions to qualified human support or laboratory testing.

### Post-harvest operations
- Track a produce lot with QR code and event timeline.
- Record harvest, handling, drying, storage, inspection, processing, transport and sale.
- Support multiple units with validated conversions and preserve original measurements.
- Record losses by cause, quantity, quality grade and estimated value; distinguish measured loss from estimates.
- Commodity-specific rules only when their evidence, applicability and validation status are documented.

### Climate and field intelligence
- Separate observed weather, provider forecasts, satellite-derived products and model estimates.
- Show source, observation time, issue time, spatial resolution and last successful refresh.
- Alert users to relevant forecast hazards with lead time and uncertainty.
- Add farm boundary and facility mapping; make remote sensing an optional later layer.
- Allow manual rainfall and field observations where connectivity or station coverage is poor.

### Cooperative and enterprise workflows
- Cooperative dashboards for member farms, aggregation, storage and shared equipment.
- Role-based access and consent-based sharing.
- Bulk import/export and printable reports.
- Shared dryer/cold-room booking and equipment utilisation as later commercial modules.

## Data and platform improvements

- Documented, versioned REST API and OpenAPI contract.
- PostgreSQL with PostGIS for spatial entities when required.
- Domain events for lot lifecycle, sensor observations, inspections and marketplace orders.
- Audit log for sensitive actions and data exports.
- Tenant isolation at API and database layers.
- Data export, correction and deletion workflows aligned with applicable law.
- Provider adapters to avoid lock-in.
- Observability: structured logs, metrics, traces, uptime checks and data freshness alerts.
- Backups with restore drills; disaster recovery targets documented before production.

## AI and model governance

- Maintain a registry of model/provider, version, intended use, prompt/configuration, evaluation set and release date.
- Never allow generated answers to overwrite source measurements.
- Evaluate answers against a reviewed Zimbabwe-relevant test set.
- Test hallucination, citation validity, unsafe recommendations, language quality and bias.
- Keep a human-review path for high-impact recommendations.
- Do not build yield, price, disease or loss-prediction claims until sufficient representative local data exists and performance is measured.

## Delivery sequence

### P0 — Trustworthy usable core
1. Responsive farmer command centre and quick-capture flows.
2. Secure farm, organisation, crop, harvest and produce-lot records.
3. Offline drafts and reliable synchronisation.
4. Weather source/freshness transparency.
5. Basic loss-event capture and explainable rule outputs.
6. CI, tests, security checks and operational documentation.

### P1 — Differentiating value
1. QR lot traceability.
2. Drying and storage workflows with sensor-ready ingestion.
3. Cited AgroSave Professor and Academy learning paths.
4. Cooperative dashboards and role-based sharing.
5. Reviewed Shona/Ndebele content and optional voice workflows.
6. Open data exports and partner APIs.

### P2 — Advanced intelligence
1. Satellite and geospatial risk layers.
2. Validated local predictive models.
3. Sensor network integrations and edge gateways.
4. Market price intelligence and logistics optimisation.
5. Partner-led finance, insurance and payment integrations.

## Definition of done

A feature is not complete because a screen exists. It must have working user flows, server-side validation and authorization, persistent data where applicable, tests, accessible mobile UI, loading/empty/error states, documentation, and evidence from a preview environment. Production release remains a separate approval.
