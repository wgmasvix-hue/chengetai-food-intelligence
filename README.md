# ChengetAI AgroSave

**Africa's Post-Harvest Loss Prevention and Agricultural Intelligence Platform.**

AgroSave helps farmers, cooperatives, storage operators, processors and agricultural organisations prevent post-harvest losses, preserve food quality and protect income.

## Product principle

**Prevent losses before they happen.**

AgroSave supports the produce lifecycle:

Farm → Harvest → Handling → Drying → Storage → Processing → Transport → Marketing.

## Initial platform capabilities

- ClimateWatch — weather and climate intelligence with source-aware observations.
- HarvestGuard — harvest planning and readiness records.
- DrySmart — drying operations and moisture records.
- GrainGuard — grain storage, inspections and risk monitoring.
- ColdChain — temperature-controlled storage and transport monitoring.
- FoodSecure — food inventory, shelf-life and loss records.
- MarketLink — produce listings, buyer/seller workflows and orders.
- AgroSave Academy — agricultural and post-harvest learning.
- AgroSave Professor — AI learning assistant grounded in curated, cited knowledge.
- Post-Harvest Intelligence Engine — transparent, commodity-specific rules and risk assessments.
- Analytics — verified measures of food preserved, losses and economic value.

## Technology direction

- Web application: Next.js and TypeScript.
- API: Python and FastAPI.
- Data: PostgreSQL with PostGIS where geospatial capabilities are required.
- Quality: automated tests, linting, type checks, migrations and security checks in CI.
- Deployment: preview environments first; production releases only after verification and explicit approval.

Technology versions and deployment topology must be pinned and documented when implementation begins.

## Repository structure

```
apps/
  web/                 # Next.js user application
services/
  api/                 # FastAPI application
  intelligence/        # Post-harvest rules and knowledge services
database/
  migrations/
  seeds/
docs/
  product/
  architecture/
  research/
  operations/
tests/
.github/
  workflows/
```

## Development principles

1. This repository is the source of truth for the fresh AgroSave build.
2. Do not copy secrets, production data, credentials or private user records into Git.
3. Never invent weather observations, commodity thresholds, scientific findings or impact metrics.
4. Distinguish measured data, provider forecasts, rule-based assessments and AI-generated estimates.
5. Every scientific parameter must carry units, conditions, commodity applicability and a traceable source.
6. Build and test on feature branches; use pull requests for integration.
7. Do not deploy to production, alter DNS, or modify shared infrastructure without explicit approval.

## Getting started

See [the architecture](docs/architecture/overview.md), [the product brief](docs/product/product-brief.md) and [the roadmap](docs/roadmap.md). Setup instructions will be added with the first runnable application scaffold.
