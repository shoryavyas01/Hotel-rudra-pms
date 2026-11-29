# Hotel Rudra PMS — project starter

This repository is the Hotel Rudra customisation workspace. The intended production base is **Kamra PMS** (Frappe / Python), after a compatibility and workflow review. This starter contains the agreed product specification, a browser-based UI prototype, a pricing-policy module with tests, and an Android WebView shell for separate Owner and Staff APK flavours.

> **Important status:** This is an implementation starter/prototype, not a live hotel PMS. It does not yet connect to a live Kamra/Frappe server, store production bookings, issue real payment receipts, or produce signed APKs. Demo records are local to the browser. Do not use it for live hotel operations until backend integration, security review, backup/restore, and end-to-end testing are complete.

## Agreed scope

- Standalone hotel with 38 rooms.
- Hotel website and direct booking; no OTA/channel-manager dependency.
- Owner Android app: full remote control, owner-only pricing and staff settings, approvals, reporting.
- Staff Android app: reception, booking, check-in/out, receipts, housekeeping, restaurant POS as authorised.
- Restaurant POS kept operationally and financially separate from hotel room accounts; payment recorded as paid to the owner's QR, with receipt only. No tax/GST calculation or tax module in this requested workflow.
- Banquet module excluded.
- No guest mobile app.
- Room pricing: Normal, Peak and Low rate bands, date-based peak rules, and negotiated final prices.
- Reception may negotiate without owner approval within owner-configured discount limits. Below the limit, owner approval/override is required. Every change is audit logged.

## Run the UI prototype

Open `web/index.html` in a modern browser. It is a static demo and persists demo changes in `localStorage` only.

Run policy tests (Node.js 18+):

```bash
node --test tests/pricing.test.mjs
```

## Android WebView shell

The `android/` folder has one Android app module with `owner` and `staff` product flavours. Set the portal URL in `android/gradle.properties` before building. The shell loads the authenticated web portal; all real permissions must be enforced by the server, not by hiding UI controls in the APK.

## Production integration approach

1. Pin a reviewed Kamra release/commit and install it on a hotel-controlled Frappe server.
2. Create a private `hotel-rudra` Frappe custom app; avoid editing Kamra core files.
3. Configure property, room types, 38 physical rooms, user roles and opening data.
4. Implement the pricing policy using Kamra's supported rate-plan / season / guardrail mechanisms where they satisfy the requirements; add a small extension only for missing negotiation audit/approval workflow.
5. Configure room receipts and the restaurant's receipt-only QR collection workflow. Keep restaurant cashbook/reporting separate from hotel folios.
6. Build the two WebView APK flavours after the portal domain and authentication policy are final.
7. Run acceptance tests, backup/restore test, staff training and a parallel-run before production cutover.

See `docs/PRODUCT_SCOPE.md` and `docs/INTEGRATION_NOTES.md`.
