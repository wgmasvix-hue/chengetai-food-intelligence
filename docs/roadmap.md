# AgroSave Development Roadmap

This roadmap is a proposed sequence, not a claim that any feature is already implemented.

## Phase 0 — Repository foundation
- [ ] Establish app/service structure and pinned runtime versions
- [ ] Add development setup and environment variable documentation
- [ ] Add CI for linting, type checking and tests
- [ ] Add contribution, security and pull-request templates
- [ ] Define database migration workflow

## Phase 1 — Secure platform core
- [ ] Authentication and role-based authorisation
- [ ] Farmer, organisation, farm and facility records
- [ ] Commodity catalogue and crop-cycle records
- [ ] Produce lots, units and traceable events
- [ ] Audit logging and tenant isolation tests

## Phase 2 — Post-harvest operations
- [ ] HarvestGuard
- [ ] DrySmart
- [ ] GrainGuard
- [ ] ColdChain
- [ ] FoodSecure
- [ ] Loss-event taxonomy and verified baseline measurements

## Phase 3 — Agricultural intelligence
- [ ] ClimateWatch provider adapters and data freshness monitoring
- [ ] Commodity knowledge registry with source provenance
- [ ] Explainable post-harvest risk rules
- [ ] Research and scientific review workflow

## Phase 4 — Learning and market access
- [ ] AgroSave Academy courses and assessments
- [ ] AgroSave Professor with cited retrieval and safe fallback
- [ ] MarketLink listings, orders and fulfilment
- [ ] Notifications and mobile-friendly workflows

## Phase 5 — Analytics and commercial readiness
- [ ] Operational dashboards and exportable reports
- [ ] Subscription and entitlement model
- [ ] Institutional/cooperative administration
- [ ] Security, performance, backup and recovery verification
- [ ] Controlled pilot and production-readiness review

## Release gates

No production release until tests pass, migrations are reviewed, security and backup checks are documented, rollback is prepared, and the release is explicitly approved.
