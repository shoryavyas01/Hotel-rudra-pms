# Current build status

## Created

- Hotel Rudra product scope and integration notes.
- Responsive static operations UI prototype with owner/reception role switch, dashboard, bookings, room board, pricing, restaurant order entry, simple receipts, and team access matrix.
- Pricing-policy helper for Normal / Peak / Low selection and reception discount checks.
- Seven Node.js tests for seasonal rate selection and discount / floor approval rules.
- Android Gradle starter with Owner and Staff WebView APK flavours.
- Parallel workstream plan.

## Not done yet

- No live Kamra/Frappe instance, production database, real room inventory, rates, or staff accounts are connected.
- No production payment gateway or owner UPI verification is integrated.
- The Android project has not been built, signed, or tested on a physical Android device. It requires the final HTTPS portal URL and Android SDK/JDK setup.
- The UI prototype stores demo entries in browser `localStorage`; it is not production storage.
- No autonomous third-party coding agents were launched; work is organised into parallel workstreams, not independent agent sessions.

## Next inputs

1. Confirm room numbers, room types, actual Normal / Peak / Low prices, owner discount limits, and peak-date calendar.
2. Choose the hotel's domain and hosting plan before deploying a live portal.
3. Confirm receipt display details (hotel name, address, phone, footer).
4. Choose who can approve a discount if the owner is unavailable (owner only vs manager delegate).
