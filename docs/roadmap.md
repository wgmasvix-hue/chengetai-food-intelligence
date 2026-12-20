# ChengetAi Zim — Development Roadmap

This roadmap distinguishes implemented foundations from planned capabilities. A checked item means code or documentation exists on the current feature branch; it does not imply production deployment.

## Phase 0 — Product and repository foundation

- [x] Zimbabwe-first product direction and market assessment
- [x] Zimbabwe localisation requirements (currency, units, language, time zone, offline)
- [x] Production architecture, security and release standards
- [x] Regulatory and data-governance checklist for legal review
- [x] Initial Next.js web application shell
- [x] Initial FastAPI service and health/platform endpoints
- [x] Initial GitHub Actions CI workflow
- [ ] Generate and commit npm lockfile; validate reproducible builds
- [ ] Run CI successfully and resolve all findings
- [ ] Add local development Compose stack and operator setup guide

## Phase 1 — Secure platform core (next priority)

- [ ] PostgreSQL schema and reviewed migration workflow
- [ ] Identity, sessions, password reset and MFA for privileged roles
- [ ] Organisation, membership, role and farm-level authorisation
- [ ] Farmer, cooperative, farm, field and facility records
- [ ] Commodity catalogue and versioned Zimbabwe administrative reference data
- [ ] Harvest events, produce lots, lineage and unit-safe quantities
- [ ] Audit log, consent and data-subject request workflow
- [ ] Tenant-isolation and authorisation tests
- [ ] Backups, restore test and operational runbooks

## Phase 2 — Post-harvest operational MVP

- [ ] HarvestGuard: harvest planning and lot capture
- [ ] DrySmart: drying batches and traceable moisture measurements
- [ ] GrainGuard: storage inspections, stock movements and grain-lot history
- [ ] FoodSecure: inventory, shelf-life and loss events
- [ ] Horticulture harvest, grading, handling and dispatch records
- [ ] Offline outbox, idempotent sync and conflict review
- [ ] CSV/PDF exports and printable field records
- [ ] Cooperative and aggregator operational dashboard

## Phase 3 — Verified intelligence

- [ ] Scientific source registry and review workflow
- [ ] Versioned commodity parameters with units, conditions and evidence
- [ ] Explainable, deterministic post-harvest risk rules
- [ ] Weather provider adapter after licensing and quality checks
- [ ] Market data adapter after source permission and methodology verification
- [ ] Sensor/device registry, authentication and calibration metadata
- [ ] AI retrieval over reviewed content with citations and safe fallback

## Phase 4 — Market access and learning

- [ ] MarketLink buyer/seller discovery and produce listings
- [ ] Offers, orders, fulfilment and dispute workflows
- [ ] Payment-provider integration after legal/provider approval
- [ ] AgroSave Academy courses and assessments
- [ ] AgroSave Professor with cited retrieval and advice boundaries
- [ ] Shona and isiNdebele interface/content localisation
- [ ] SMS/WhatsApp notifications through authorised providers and opt-in

## Phase 5 — Pilot and commercial readiness

- [ ] Field pilot with named cooperative/agribusiness partners
- [ ] Baseline and follow-up methodology for loss and income outcomes
- [ ] Willingness-to-pay validation and transparent pricing
- [ ] Institutional/cooperative administration and reporting
- [ ] Performance tests on low-end Android and constrained networks
- [ ] Security review, dependency scanning and incident exercises
- [ ] Backup/restore and disaster-recovery verification
- [ ] Production-readiness review and explicit release approval

## Initial pilot hypothesis

Validate a grain/cooperative workflow in a Mashonaland province and a horticulture/market-coordination workflow in Manicaland. Harare is the initial buyer, processor and institutional partnership hub. Exact districts and partners are not yet selected; choose them after field interviews and written pilot consent.

## Release gates

No production release until tests pass, migrations and recovery are reviewed, tenant isolation is demonstrated, legal/privacy controls are approved, provider data rights are verified, monitoring and support are ready, and the release is explicitly approved.
