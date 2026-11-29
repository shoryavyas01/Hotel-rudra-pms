# Hotel Rudra — product scope and acceptance criteria

## Applications

### Owner portal / Owner APK
- Live room board for all 38 rooms: available, reserved, occupied, dirty and out-of-service.
- Today's arrivals/departures, in-house guests, collections and outstanding balances.
- Create, edit and cancel bookings; change room assignments.
- Configure Normal / Peak / Low room prices and date-based peak periods.
- Set reception discount ceiling (percentage and/or absolute room-price floor) by room type or globally.
- Override negotiated rates with a mandatory reason.
- Manage users, roles, restaurant menu and operational settings.
- View audit trail: old rate, selected rate band, final agreed rate, discount, staff member, approver and reason.
- Separate hotel and restaurant collection reports.

### Reception / Staff portal and Staff APK
- Search availability and create walk-in, phone and direct-web bookings.
- Check guests in and out, assign rooms and issue receipts.
- Record housekeeping status and room readiness.
- Enter restaurant orders and record payment to the owner's QR; issue a receipt.
- Negotiate within owner-configured discount limits; requests outside those limits wait for owner approval.

## Commercial rules
- Three room-rate bands: Normal, Peak and Low.
- Peak date rules take precedence over low-season rules when dates overlap.
- Reception can confirm a negotiated rate only when it is within both the discount ceiling and minimum-price floor.
- An owner override requires a reason and must be audit logged.
- Restaurant transactions remain separate from room folios and hotel collections.
- No banquet module and no guest mobile app in this phase.

## Acceptance checks
1. Room board accounts for all 38 physical rooms without double-booking.
2. Date rules select the expected rate band; peak overrides low.
3. Reception cannot confirm a rate outside the configured guardrails.
4. Owner approval/override captures approver and reason.
5. Restaurant receipt and collection do not alter a guest's hotel folio.
6. Role permissions are enforced by the server, not just by client-side UI.
7. Backup/restore and end-to-end operational tests pass before live use.
