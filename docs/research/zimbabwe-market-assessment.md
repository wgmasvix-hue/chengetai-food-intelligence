# ChengetAi Zim — Zimbabwe Market Assessment

**Research cut-off:** 20 December 2026  
**Product:** ChengetAi Zim / AgroSave  
**Status:** Evidence-led market assessment; figures must be refreshed before commercial decisions.

## Executive decision

Build a Zimbabwe-first post-harvest operations and agricultural intelligence platform. Do not launch as a generic farmer marketplace or an ungrounded AI agronomist.

The strongest initial problem is the gap between harvest and sale/consumption: handling, drying, storage, cold-chain, processing, loss recording and market coordination. The Government of Zimbabwe and FAO established a National Post-Harvest and Agro-Processing Technical Working Group in May 2026, explicitly identifying weak storage, cold chains and processing infrastructure, fragmented interventions and value lost after production.

**Initial wedge:** cooperative- and agribusiness-led post-harvest operations, with a free/lightweight farmer workflow. Build traceable produce-lot records, drying/storage logs, loss events and buyer coordination before advanced AI or IoT.

## 1. Market signals

### Agriculture and production

- ZIMSTAT's 2025 Second Round Crops, Livestock and Fisheries Assessment reported 1,839,373 hectares planted to maize and estimated 2,293,556 MT maize production for 2024/25; traditional grains were estimated at 634,650 MT. These are assessment estimates, not a guaranteed harvest or a live inventory.
- ZIMSTAT's separate 2024/25 Post-Harvest Survey reports 1,819,819 MT maize produced, 398,899 MT sold, and 1,064,510 MT in stock (58.5% of that survey's production figure). The survey also reports communal areas contributing 794,105 MT (43.6%) of its maize total.
- These two official sources have different reported production totals. Do not combine their denominators or present them as one reconciled figure. Store the source, survey, period, methodology and publication date with every statistic.
- FAO reported in June 2025 that 61.4% of Zimbabwe's population lived in rural areas and over 70% depended on agriculture for livelihoods. These are contextual indicators, not ChengetAi's addressable customer count.

### Post-harvest and value-chain urgency

FAO reported on 15 May 2026 that Zimbabwe had established a national Post-Harvest and Agro-Processing Technical Working Group because weak storage, cold chains and processing infrastructure reduce value and farmer income. A separate FAO/SADC value-chain initiative identified storage, processing, financing, market-linkage and post-harvest constraints.

A 2026 Herald report described a tomato glut in Manicaland, with reported 30 kg crate prices falling from US$15–30 to as little as US$3 during the reported period. Treat this as a dated, location-specific news example, not a national benchmark or current market quote.

A peer-reviewed study estimated nutritional post-harvest losses in Zimbabwean maize at 25.9% across post-harvest operations under its model and assumptions. This is a modelled nutritional-loss estimate from a research paper, not a universal physical-weight-loss rate. Never use it as a product KPI or as a claim about every farmer.

### Digital access and product design

The 2025 ZIMSTAT/POTRAZ ICT household survey, publicly reported in July 2026, indicated:
- 96.4% of households had access to a mobile cellular phone.
- 75.1% of households owned smartphones; reported urban ownership was 87.4% and rural ownership 65.9%.
- 75.5% of households reported internet access at home.
- Mobile broadband via handsets was the dominant household connection route.
- Cost of devices, data affordability and digital skills remain barriers.

These are household survey indicators, not unique-user counts and not a guarantee of reliable connectivity at a particular farm. Design offline-first, low-data and assisted workflows; support responsive web/PWA, SMS/WhatsApp notifications only through authorised providers, and printable/exportable records. Do not require continuous GPS or always-on connectivity.

## 2. Priority customer segments

| Segment | Primary job to be done | Initial product value | Buying motion |
|---|---|---|---|
| Farmer groups and cooperatives | Aggregate harvests, coordinate drying/storage, document member deliveries and losses | Shared lot ledger, offline field capture, member-level visibility | Cooperative leadership / development partner |
| Grain and produce aggregators | Receive, grade, store, dispatch and reconcile lots | Lot traceability, inspection, stock and dispatch records | Owner / operations manager |
| Food processors | Secure consistent raw materials and manage quality/shelf-life | Supplier lots, quality records, inventory and recall traceability | Procurement / QA / plant manager |
| Horticulture growers and packhouses | Reduce spoilage, coordinate buyers and cold storage | Harvest plans, packout, temperature and buyer coordination | Farm / packhouse manager |
| Extension officers and NGOs | Deliver evidence-based support and monitor outcomes | Consent-based group dashboards and verified interventions | Institutional procurement |
| Individual smallholders | Know what to do, where to store/sell and how to record harvests | Simple mobile workflows, localised guidance, market signals | Free adoption; partner-supported |

Do not assume individual smallholders will pay for a subscription before testing willingness to pay. Prioritise organisations with an operational budget while keeping essential farmer participation low-friction.

## 3. Initial commodity and geography strategy

### Commodity sequence

**Wave 1 — operational MVP**
1. Maize: drying, moisture observations, storage lots, inspections, stock movement and loss events.
2. Soybean and groundnuts: lot records, drying/storage, quality and buyer coordination.

**Wave 2 — perishables**
3. Tomatoes: harvest forecasts, crate/grade records, rapid buyer matching, dispatch, handling and cold-chain referrals.
4. Mangoes and other seasonal fruit: harvest, grading, processing/offtake coordination and storage/transport records.
5. Sweet potatoes: curing/handling, storage, grading and market coordination.

This sequence is a product prioritisation hypothesis, not a claim that these are the only or highest-value national crops. Validate with pilot partners and district-level production data.

### Geographic pilots

Start with two contrasting operating contexts rather than a national launch:
- **Mashonaland East / Central grain-oriented pilot:** cooperative, aggregation and storage workflows.
- **Manicaland horticulture pilot:** tomato/fruit glut, buyer coordination and post-harvest handling.
- **Harare** is the initial product, processor, buyer and institutional partnership hub.

Select exact districts and partners only after field interviews, network checks, travel/logistics assessment and written pilot consent. Do not infer farm locations from a user's device.

## 4. Competitive and partner landscape

| Organisation / system | Role | ChengetAi approach |
|---|---|---|
| Zimbabwe Mercantile Exchange (ZMX) | Commodity trading, price discovery, warehouse receipts and market data | Explore authorised links or source-attributed reference data; do not scrape or imply a partnership |
| Agricultural Marketing Authority (AMA) | Agricultural marketing oversight, merchant/processor frameworks and statutory instruments | Compliance mapping and possible institutional engagement |
| Grain Marketing Board (GMB) | Grain marketing and strategic grain functions | Treat as a regulated/important market actor; no assumed integration |
| FAO IDEA farmer registry | Farmer registration and service delivery | Complement existing registries; avoid duplicate national identity systems |
| farmOS | Open-source farm management software | Evaluate interoperability, not automatic replacement |
| Existing traders, WhatsApp groups and informal markets | Actual discovery and transaction channels | Reduce coordination friction; don't force all transactions onto the platform |

No organisation listed here is a confirmed partner, customer, data provider or integration. Partnership, API access, data licensing and technical terms must be verified in writing.

## 5. Commercial model hypotheses

Validate price and willingness to pay before publishing tariffs.

- **Free farmer tier:** own farm/harvest/lot records, basic guidance and limited market information.
- **Cooperative tier:** member and collection-point management, group reports, storage/dispatch records and audit exports.
- **Business tier:** multi-site inventory, procurement, supplier lots, quality, loss and traceability workflows.
- **Institutional tier:** controlled programme dashboards, training, reporting and approved integrations.
- **Services:** onboarding, training, sensor installation/maintenance, data migration and custom integrations.
- **Marketplace revenue:** only after trust, buyer verification, dispute handling, transparent fees and legal review. Do not hold customer funds or operate escrow without an appropriately authorised partner and legal review.

## 6. Product positioning

**Promise:** Know what you harvested, where it is, what condition it is in, what needs attention and what your next best operational action is.

Differentiators:
1. Post-harvest-first workflows rather than generic farm recordkeeping.
2. Zimbabwean crops, units, districts, seasons and local operating practices.
3. Explainable assessments with source and rule provenance.
4. Offline capture and low-bandwidth synchronisation.
5. Shared workflows between farmers, cooperatives, warehouses, processors and buyers.
6. Verified outcome measurement rather than invented impact claims.

## 7. Market validation plan

Complete before broad rollout:

- 20–30 structured interviews across growers, cooperatives, aggregators, processors, extension, buyers and storage operators.
- Observe at least 3 real harvest-to-storage or harvest-to-market workflows.
- Record actual paper, WhatsApp, spreadsheet and accounting processes.
- Test willingness to pay separately for farmer, cooperative and business segments.
- Obtain sample lot, grading, storage and dispatch records with permission.
- Validate connectivity and device constraints in each pilot location.
- Secure written pilot agreements, data-processing terms and named operational owners.
- Test market-price source quality, update frequency, units, location, grade and buyer terms.
- Establish a baseline before claiming loss reduction.

### Pilot success measures

- Active farmers and organisations (deduplicated and consented).
- Share of produce lots with complete provenance.
- Drying/storage inspections completed on time.
- Stock reconciliation variance.
- Time from harvest listing to confirmed buyer.
- Rejected/damaged/spoiled quantity by documented reason.
- Verified storage or handling loss rate, with a defined denominator and observation window.
- User retention and willingness to pay.
- Support burden and offline sync failure rate.

Never claim food saved, income improved or losses reduced without a documented baseline, comparable follow-up, clear calculation and audit trail.

## 8. Regulatory and operating constraints

- **Personal data:** Zimbabwe's Cyber and Data Protection Act [Chapter 12:07] and applicable regulations. Obtain legal advice on data-controller licensing/registration, DPO requirements, lawful basis, notices, data-subject rights, retention, security, breach response and cross-border transfers before live personal-data processing.
- **Agricultural marketing:** review AMA-administered instruments, including SI 140 of 2013 (grains and oilseeds) and SI 147 of 2012 (merchant registration/returns), and confirm current amendments and applicability with counsel/AMA.
- **Grain marketing:** review the Grain Marketing Act and current rules for each commodity and transaction. Do not assume a listing or matching service is exempt from licensing.
- **Food safety:** review Food and Food Standards Act [Chapter 15:04], applicable inspection/certification, labelling, hygiene and commodity-specific requirements. ChengetAi records are not a sanitary certificate or laboratory test.
- **Inputs and crop protection:** do not provide pesticide/fertiliser prescriptions as authoritative without approved, current, crop-specific sources and relevant professional oversight. Verify DR&SS registration and label requirements.
- **Payments and tax:** use appropriately authorised payment providers; assess tax, invoicing and eTIMS obligations with a Zimbabwean accountant and legal adviser.
- **Weather and geospatial data:** confirm provider licensing, attribution, permitted reuse, resolution and service levels. The Meteorological Services Department is Zimbabwe's official weather and climate authority; no API access is assumed.
- **Exports:** assess destination-market phytosanitary, residue, traceability and certification requirements before enabling export claims.

## 9. Evidence register

Sources reviewed on 20 December 2026:

1. ZIMSTAT, *Crops, Livestock and Fisheries Assessment Report — Second Round 2025*: https://www.zimstat.co.zw/wp-content/uploads/production/agriculture/Crops%2C%20Livestock%20and%20Fisheries%20Report%20second%20round%202025.pdf
2. ZIMSTAT, *2024/25 Post-Harvest Survey Report*: https://www.zimstat.co.zw/wp-content/uploads/production/agriculture/2026/2024_25%20POST%20HARVEST%20SURVEY%20REPORT.pdf
3. FAO, 15 May 2026, National Post-Harvest and Agro-Processing Technical Working Group: https://www.fao.org/africa/news-stories/news-detail/zimbabwe-establishes-a-national-platform-for-a-smarter-post-harvest-management-architecture/en
4. FAO, 30 October 2025, IDEA farmer registry expansion: https://www.fao.org/africa/news-stories/news-detail/fao-expands-digital-farmer-registry-to-strengthen-agricultural-data-and-empower-smallholders-in-zimbabwe/en
5. FAO, 12 June 2025, Digital Villages in Bikita and Mhondoro-Ngezi: https://www.fao.org/africa/news-stories/news-detail/lead-farmers-empowered-to-champion-digital-transformation-in-rural-zimbabwe/en
6. ZIMSTAT/POTRAZ 2025 ICT survey results, launch reported 15 July 2026: https://www.heraldonline.co.zw/zimbabwe-unveils-ict-access-report-at-household-individual-level/
7. Zimbabwe Mercantile Exchange: https://zmx.co.zw/
8. Agricultural Marketing Authority statutory instruments: https://ama.co.zw/statutory-instruments/
9. Zimbabwe Meteorological Services Department: https://www.mec.gov.zw/?service=meteorological-services-department-msd
10. Zimbabwe Ministry of ICT, Cyber and Data Protection Act 2021: https://www.ictministry.gov.zw/pages/downloads.html
11. S.I. 155 of 2024, Cyber and Data Protection (Licensing of Data Controllers and Appointment of Data Protection Officers) Regulations: https://www.veritaszim.net/sites/veritas_d/files/SI%202024-155%20Cyber%20and%20Data%20Protection%20%28Licensing%20of%20Data%20Controllers%20and%20Appointment%20of%20Data%20Protection%20Officers%29%20Regulations%2C%202024.pdf
12. FAOLEX, Grain Marketing Act [Chapter 18:14]: https://www.fao.org/faolex/en/documents/LEX-FAOC060693/grain-marketing-act-chapter-18-14-zwe-1966
13. FAOLEX, Food and Food Standards Act [Chapter 15:04]: https://www.fao.org/faolex/en/documents/LEX-FAOC024975/food-and-food-standards-act-chapter-15-04-zwe-1971
14. Springer, *Estimation of nutritional postharvest losses along food value chains* (2021): https://link.springer.com/article/10.1007/s12571-021-01238-9
15. The Herald, 1 December 2026, tomato glut in Manicaland: https://www.heraldonline.co.zw/tomato-glut-leaves-farmers-counting-losses/

### Evidence quality rules

Prefer primary Zimbabwean government datasets, official statutory instruments, FAO and peer-reviewed research. News reports are signals for investigation, not national statistics. Third-party price dashboards are unverified until methodology, source, update timestamp, grade, unit and licensing are checked. All dynamic figures must display source, location, commodity, grade, unit and timestamp.
