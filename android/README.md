# Android WebView APKs

This single Android project produces two APK flavours: `owner` → Rudra Owner and `staff` → Rudra Staff.

Both load the same secure HTTPS portal. Authentication and authorisation must happen on the server; the APK flavour is only a branded entry point, never a security boundary.

Before building, replace `HOTEL_PORTAL_URL` in `gradle.properties` with the deployed Hotel Rudra portal origin. Then run from this directory with Android SDK and JDK 17 installed:

```bash
gradle assembleOwnerDebug assembleStaffDebug
```

Production builds must use a private signing key and a release build configuration. This shell is a starter; camera/file-upload handling, push notifications, QR scanning and biometric unlock are not implemented yet.
