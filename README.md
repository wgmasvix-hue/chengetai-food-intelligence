# ChengetAi Zim — AgroSave

**Zimbabwe-first post-harvest operations and agricultural intelligence platform.**

ChengetAi Zim helps farmers, cooperatives, aggregators, warehouses, processors, buyers and agricultural institutions improve decisions and coordinate the produce lifecycle:

**Farm → Harvest → Handling → Drying → Storage → Processing → Transport → Marketing.**

## Product principle

**Prevent losses before they happen. Preserve value after harvest.**

The platform is being developed Zimbabwe-first, with a modular architecture that can later support other African markets. Its first product wedge is operational post-harvest management—not a generic chatbot or unverified commodity marketplace.

## Product modules

- **ClimateWatch** — source-attributed weather observations, forecasts and alerts.
- **HarvestGuard** — harvest planning, readiness and crop/lot records.
- **DrySmart** — drying batches, moisture observations and process records.
- **GrainGuard** — grain lots, inspections, stock movements and storage risk flags.
- **ColdChain** — cold-room and transport temperature events.
- **FoodSecure** — inventory, shelf-life, spoilage and loss records.
- **MarketLink** — buyer discovery, produce listings, offers and order coordination.
- **AgroSave Academy** — agricultural and post-harvest learning.
- **AgroSave Professor** — AI learning assistant grounded in reviewed, cited sources.
- **Post-Harvest Intelligence Engine** — transparent, commodity-specific rules.
- **Analytics** — verified operational, food-loss and economic indicators.

## Zimbabwe-first product decisions

- Mobile-first, offline-tolerant and low-bandwidth workflows.
- English first, with Shona and isiNdebele localisation planned.
- Africa/Harare timezone; Zimbabwe provinces and districts through versioned reference data.
- USD and ZWG supported as separate currencies; never silently convert or mix them.
- SI units stored canonically with explicit units and measurement provenance.
- Initial operational commodities: maize, soybeans and groundnuts; horticulture workflows follow after pilot validation.
- Integrate with existing market and institutional systems only through verified, authorised interfaces.
- Farmer participation must be simple and affordable; organisation/cooperative subscriptions are the initial commercial hypothesis.

## Repository status

**Current state:** the first runnable web and API foundations have been added on the feature branch. Authentication, database persistence, tenant isolation, offline sync, operational workflows and external integrations are not yet implemented. Do not treat proposed modules as deployed features.

## Documentation

- [Product brief](docs/product/product-brief.md)
- [Zimbabwe market assessment](docs/research/zimbabwe-market-assessment.md)
- [Zimbabwe localisation specification](docs/product/zimbabwe-localisation.md)
- [Architecture overview](docs/architecture/overview.md)
- [Production readiness standard](docs/architecture/production-readiness.md)
- [Regulatory and data governance checklist](docs/operations/regulatory-and-data-governance.md)
- [Development roadmap](docs/roadmap.md)

## Technology direction

- Web/PWA: Next.js + TypeScript.
- API: FastAPI + Python.
- Database: PostgreSQL; PostGIS where spatial requirements justify it.
- Background processing: durable queue and workers.
- File storage: private object storage.
- Intelligence: versioned, explainable rules separated from generative AI.
- Delivery: CI, preview/staging, tested migrations, monitored backups and explicit production approval.

Runtime versions, deployment topology and service-level targets must be pinned and validated before implementation/deployment.

## Non-negotiable trust principles

1. Never invent weather observations, prices, scientific thresholds, standards or impact metrics.
2. Distinguish measured data, provider forecasts, user submissions, deterministic rule outputs and AI-generated estimates.
3. Store source, timestamp, location, units, method and quality flags for every observation.
4. Enforce organisation/farm access boundaries server-side.
5. Do not expose secrets, production records or sensitive farmer information in Git or test fixtures.
6. Obtain legal review for Zimbabwe data protection, agricultural marketing, food safety, payments and applicable licensing.
7. Build and test on feature branches; integrate through pull requests.
8. No production deployment, DNS change, paid provider activation or destructive data operation without explicit approval.

## Research and evidence

Market statistics and legal references are documented with source links, dates and evidence-quality cautions in the market assessment and governance checklist. Dynamic prices and weather must always show source, location, units and observation time.

## Development status

See [the roadmap](docs/roadmap.md). The next engineering milestone is the runnable secure platform foundation: web/PWA shell, API, database migrations, identity/organisation model, CI and tenant-isolation tests.
