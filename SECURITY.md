# Security Policy

## Reporting

Please do not publish credentials, personal data or exploitable vulnerability details in public issues. Contact the repository owner privately through GitHub to coordinate responsible disclosure.

## Security expectations

- Keep secrets out of source control.
- Validate and authorize every server-side operation.
- Enforce tenant and organisation data boundaries.
- Apply least privilege to integrations and service accounts.
- Keep dependencies patched and scan them in CI.
- Protect sensitive operations with audit events.
- Use synthetic test data.
- Do not expose internal databases, caches or administrative services publicly.

## Incident handling

Preserve relevant logs, restrict affected credentials and access where appropriate, assess data exposure, document the incident and verify recovery. Do not claim an incident is resolved until evidence supports that conclusion.
