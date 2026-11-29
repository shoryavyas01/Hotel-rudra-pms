# Backend architecture decision

## System of record

Use Kamra PMS (Frappe v16) as the system of record for rooms, reservations, guest folios, rate plans, front desk, housekeeping and restaurant POS. Do not recreate those modules in the static prototype.

Upstream:
- Source: https://github.com/Kamra-PMS/kamra-pms
- Install and operations: https://kamrapms.com/docs/quickstart
- REST API reference: https://kamrapms.com/docs/api-reference
- Current upstream stable release observed during planning: 2.8.2 (verify again at deployment and pin the exact release/commit).

## Rudra customisation layer

Keep this repository for:
- Rudra-specific configuration and deployment notes.
- A Frappe custom app only for gaps confirmed after a Kamra workflow review.
- Owner dashboard extensions and carefully scoped approval/audit additions.
- Rudra-branded web entry points and Android Owner / Staff wrappers.
- Automated acceptance tests and deployment configuration.

Prefer Kamra's native rate plans, seasons, negotiated rates and rate guardrails before writing custom pricing code. The standalone `pricing-policy.mjs` is a prototype/specification test, not production authority. In production, Kamra's server-side pricing engine must remain authoritative.

## Proposed deployment

A single Frappe v16 site with Kamra installed, backed by MariaDB/Redis and HTTPS. Use a dedicated domain/subdomain, daily off-site backups, monitored storage and a tested restore procedure. The Owner and Staff apps authenticate against the same site; permissions are enforced by Frappe/Kamra roles and server-side APIs.

## Before deployment

- Choose managed Frappe Cloud or self-hosted VPS.
- Confirm the final domain.
- Create the hosting account/site and an administrator login. Never commit credentials, API keys, database dumps or guest data to Git.
- Pin the Kamra release/commit and review its upgrade/backup procedure.
- Configure property, 38 rooms, room types, rate plans, tax settings, users and roles using real owner-approved values.
- Test booking conflicts, check-in/out, refunds/cancellations, rate approvals, restaurant receipts and daily close.

## India compliance note

Kamra includes an India country pack with GST-aware invoicing and exports. Do not disable or bypass statutory tax configuration merely to match a simplified receipt mock-up. The hotel's accountant should confirm applicable room/F&B tax treatment and invoice wording before live billing. The prototype's receipt-only restaurant workflow is not a substitute for compliant accounting.

## Explicit exclusions in Rudra phase 1

- Banquet workflows.
- Guest mobile app.
- OTA/channel-manager connection unless separately approved.
