# ChengetAi Zim — Local Development Setup

## Prerequisites

- Git
- Node.js 22+
- npm
- Python 3.13+
- pip

Docker is recommended for repeatable local services when PostgreSQL and the queue are introduced. The current foundation does not yet require a database.

## Web application

```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000.

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

A committed npm lockfile is a required next step. Until it exists, use exact direct dependency versions and do not treat an install from a floating transitive dependency graph as a reproducible production build.

## API

```bash
cd services/api
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
fastapi dev app/main.py
```

Open http://localhost:8000/healthz. Interactive API docs are enabled only when APP_ENV=development.

Run tests:

```bash
python -m pytest -q
```

## Environment and secrets

- Never commit .env files, access tokens, API keys, database credentials or production data.
- Keep .env.example limited to non-secret variable names and safe local defaults.
- Production secrets must be injected by the deployment environment or a secrets manager.
- CORS_ORIGINS must contain exact trusted origins; do not use wildcard origins with credentials.
- Set APP_ENV=production in deployed environments.

## Current scope limitations

The foundation currently includes a web workspace shell and API health/platform metadata only. It does not yet include authentication, database persistence, farmer/farm/lot CRUD, offline synchronisation, provider integrations or production deployment. Do not enter real farmer personal data until privacy/legal controls and secure persistence are implemented and approved.
