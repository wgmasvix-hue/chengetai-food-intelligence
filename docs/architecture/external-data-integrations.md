# External API and data integration register

## Implemented adapter endpoints

- `GET /api/v1/integrations`: provider register with explicit readiness and production gates.
- `GET /api/v1/weather/forecast?latitude=-17.83&longitude=31.05&days=7`: Open-Meteo current conditions and up to seven daily forecast records. The result is labelled as modelled forecast output and carries attribution/licensing metadata.
- `GET /api/v1/climate/daily?latitude=-17.83&longitude=31.05&start=20260101&end=20260131`: NASA POWER daily agriculture-community climate and solar parameters, limited to a 32-day request window.

Coordinates are explicit input. Do not silently use device location or assume a farm location. Display units from the provider response; do not convert without retaining original units and conversion metadata.

## Provider status (20 December 2026)

| Provider | Purpose | Integration status | Gate |
|---|---|---|---|
| Open-Meteo | Forecast | Adapter implemented | Confirm commercial plan/terms and attribution before production |
| NASA POWER | Gridded historical agroclimate and solar data | Adapter implemented | Validate parameters and suitability for each decision |
| FAOSTAT | Official international agriculture statistics | API documented; adapter pending | Implement bearer authentication, domain discovery, provenance and refresh |
| Zimbabwe MSD | Official Zimbabwe weather and warnings | Access pending | Obtain official data access and redistribution terms |
| ZMX | Commodity prices, bids/offers and market information | Authorised access pending | Obtain written API/data access and field/redistribution terms |
| AMA | Agricultural market/regulatory information | Institutional access pending | Confirm data products, publication rights and current rules |

## Required integration architecture

1. All external provider calls run server-side through adapters; never expose provider secrets to the browser.
2. Every record stores provider, source URL, retrieval time, observation/forecast period, location, units, methodology, quality status and licence/permission basis.
3. Add persistent caching and scheduled refresh after PostgreSQL and a job queue are available. Apply provider-specific TTLs and stale-data labels.
4. Use bounded timeouts, retries with jitter, circuit breakers, request budgets and provider health metrics.
5. Never scrape a provider portal or bypass access controls. A visible web page does not imply an API or redistribution permission.
6. Market prices must include commodity, grade, unit, currency, market/location, transaction or indicative status, effective timestamp and source. Never infer a current price from old research or news.
7. Weather forecasts, official warnings, station observations and gridded climate estimates must remain distinct data types.
8. Do not use gridded weather or AI output as a substitute for a calibrated moisture meter, laboratory test, food-safety inspection or official warning.

## Next integration sequence

- Deploy the FastAPI service as a separate preview service and set a server-side API base URL for the web app.
- Add PostgreSQL persistence, source registry tables, scheduled refresh, cache invalidation and audit history.
- Complete FAOSTAT bearer-auth flow and curated dataset ingestion.
- Request formal MSD, ZMX and AMA access; implement their connectors only after access and data terms are confirmed.
- Add authorised geospatial, messaging, payment and sensor providers after the relevant product workflows and compliance gates are ready.

## References

- Open-Meteo API: https://open-meteo.com/en/docs
- Open-Meteo pricing and attribution: https://open-meteo.com/en/pricing
- NASA POWER Daily API: https://power.larc.nasa.gov/docs/services/api/temporal/daily/
- FAOSTAT API documentation: https://www.fao.org/faostat/en/docs/redoc-static.html
- Zimbabwe Meteorological Services Department: https://www.mec.gov.zw/
- ZMX market data: https://zmx.co.zw/market-data/
- AMA: https://ama.co.zw/
