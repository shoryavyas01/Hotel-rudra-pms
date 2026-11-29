# Integration notes

## Proposed foundation
Evaluate Kamra PMS on Frappe as the operational foundation. Pin a specific release/commit only after checking compatibility, licensing, maintenance status and required workflows. Keep Hotel Rudra-specific behaviour in a separate Frappe custom app; do not patch Kamra core.

## Integration sequence
1. Stand up a hotel-controlled Frappe environment with HTTPS, backups and monitoring.
2. Configure the property, room types and 38 physical rooms.
3. Map Owner, Manager and Reception roles to server-enforced permissions.
4. Implement seasonal rate plans and negotiated-rate guardrails. Extend only where the base system lacks approval/audit behaviour.
5. Keep restaurant POS receipts and collections separate from hotel folios.
6. Integrate direct booking only after availability locking, payment/refund rules and guest-data handling are tested.
7. Build Owner and Staff Android wrappers against the final HTTPS portal URL.

## Security and operational requirements
- Never rely on hiding controls in the browser or APK for authorisation.
- Use server-side validation for rates, room availability, approvals and receipts.
- Keep an immutable audit trail for price changes and approvals.
- Configure role-scoped access, secure sessions, backups, restore drills and monitoring.
- Do not enter real guest or payment data into the demo prototype.
- Treat UPI reference entry as a staff-recorded note until payment verification is integrated.

## Open decisions
- Final room-number and room-type inventory.
- Normal / Peak / Low rates and peak-date calendar.
- Discount ceiling and minimum-price floor.
- Owner-only versus delegated manager approval.
- Receipt identity and footer details.
- Hosting/domain and production payment verification.
