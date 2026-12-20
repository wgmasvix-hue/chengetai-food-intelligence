# ChengetAi Zim — Product Localisation Specification

## Product identity

- Product: **ChengetAi Zim**
- Core platform: **AgroSave**
- Positioning: Zimbabwe-first post-harvest operations and agricultural intelligence.
- Primary users: farmers, cooperatives, aggregators, warehouses, processors, buyers, extension teams and agricultural institutions.
- Default locale: English (Zimbabwe); design for Shona and isiNdebele localisation. Language selection must be user-controlled.
- Default time zone: Africa/Harare.
- Default country: Zimbabwe.
- Currency: store money as integer minor units plus explicit ISO currency code. Never assume a single currency; support USD and ZWG as separate currencies and preserve the original currency of each transaction/quote.
- Units: store SI units canonically (kg, g, t, °C, %, mm, ha) and local display conversions only where useful. Every quantity must have a unit.
- Dates: store timestamps in UTC and render in Africa/Harare. Preserve local date for agricultural season and harvest records.

## Zimbabwe domain configuration

Use a configurable reference-data catalogue rather than hard-coded labels:
- Provinces and districts with stable IDs and administrative-boundary source/version.
- Wards and localities only when an authoritative, maintained dataset is available.
- Farming organisation types: individual, household, cooperative, farmer group, company, aggregator, warehouse, processor, institution.
- Farm systems and land-use classifications only when sourced and versioned.
- Crop seasons and crop calendars must be regional, dated and source-attributed; do not assume one national planting/harvest calendar.
- Commodity catalogue: maize, sorghum, pearl millet, finger millet, soybean, groundnuts, sugar beans, tomatoes, mangoes, sweet potatoes, wheat and further crops added through reviewed reference data.
- Grades and quality specifications must be configurable per commodity and tied to the applicable Zimbabwean standard, contract or buyer specification. Do not invent grade names or acceptance thresholds.

## First-run experience

1. Select language.
2. Choose role and organisation type.
3. Create or join a farm/cooperative/business using an invitation or verified process.
4. Select province/district optionally; precise location is optional and separately consented.
5. Choose commodities and current activities.
6. Explain what data is collected, why, who can see it and how to withdraw/seek correction.
7. Offer a short guided workflow; allow later completion and offline use.

Never require national ID, biometric data, precise GPS or bank details for a basic farmer account unless a documented lawful and operational requirement has been approved.

## Low-connectivity and offline requirements

- Progressive Web App with installable shell and responsive mobile-first interface.
- Cache static assets and user-authorised reference data; do not cache sensitive records on shared devices without an explicit security design.
- Offline create/update for harvest, lot, drying and inspection records.
- Local outbox with idempotency keys, retry/backoff and visible sync state.
- Server-authoritative conflict resolution with user-visible review for conflicting measurements or stock movements.
- Never silently overwrite a newer server record.
- Compress images, resize before upload, support resumable uploads where feasible.
- Avoid autoplay video, large background imagery and unnecessary map tiles.
- Provide a text-first experience and clear manual location entry.
- SMS/WhatsApp are optional notification channels, not identity or security factors by default; use authorised providers and explicit opt-in.
- Provide printable and CSV/PDF exports for users who operate on paper.

## Zimbabwe-specific workflows

### Grain
- Record harvest, field/source, crop, variety if known, harvest date, weight, unit, moisture reading, meter/method, operator and calibration/verification metadata.
- Drying batch: start/end, location, method, weather context (source-attributed), measurements and operator.
- Storage lot: facility, bin/bag/store, quantity, inspection events, stock movements, pest/quality observations and dispatch.
- Do not mark a lot safe for consumption solely from a sensor or AI inference. Mycotoxin and food safety claims require suitable validated tests and qualified interpretation.

### Horticulture
- Record harvest windows, variety, maturity/grade using the buyer's documented specification, crate type and net/gross weight.
- Capture packhouse, handling, shade, cooling and dispatch timestamps.
- Record temperature with sensor identity, units, calibration status and gaps.
- Support buyer offers and orders without guaranteeing a sale or price.

### Market intelligence
- Store every price as an observation with source, source URL/reference, collection time, location/market, commodity, grade/specification, unit, currency, buyer/seller direction, volume band and verification state.
- Distinguish official exchange quote, public report, user-submitted offer, completed transaction and modelled estimate.
- Expire stale observations from "current" views. Never fabricate a live ticker.
- No price scraping or redistribution until provider terms and permission are checked.

## AI and advice boundaries

- Retrieval-grounded answers must cite approved sources and show source date.
- Separate measured data, third-party forecasts, deterministic rules and AI-generated narrative.
- Display uncertainty and missing inputs.
- Do not diagnose crop disease from an image as definitive; provide possible causes and recommend confirmation by an extension officer or qualified agronomist.
- Do not prescribe pesticide active ingredients, dose, tank mix or application timing without approved current label/regulatory sources and appropriate safeguards.
- Do not certify food safety, moisture compliance, export readiness or mycotoxin absence from AI output.
- Critical recommendations must be reviewable, versioned and traceable to a named source/rule.

## Accessibility and inclusion

- Large tap targets, readable text, strong contrast and simple language.
- Minimise typing; use numeric controls, saved lists and voice input only with clear permission.
- Avoid assumptions about literacy, gender, land tenure, smartphone ownership or financial access.
- Permit assisted registration with a visible consent record and a way for the farmer to review/correct information.
- Design for shared devices and account sign-out.
