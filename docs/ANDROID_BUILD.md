# ARQENTRA Android build

ARQENTRA's existing dependency-free web application is packaged in a native Android WebView shell using Capacitor 8.

## Build

The GitHub Actions workflow `.github/workflows/android-apk.yml` builds a debug APK on pushes to `feat/arqentra-android-capacitor-apk` and on manual dispatch.

The workflow:
1. Installs the pinned-major Capacitor toolchain.
2. Runs the existing static and export validation scripts.
3. Stages `index.html` and both local room-geometry modules without rewriting their application logic; a CI test checks all staged assets.
4. Generates the Android project with Capacitor.
5. Builds `assembleDebug` and verifies the package ID.
6. Uploads `ARQENTRA-Android-Debug-APK`.

## Local build

Requirements: Node.js 22+, Java 21, Android SDK platform 36 and build tools 36.0.0.

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Scope and limitations

- This is an Android application shell around the current ARQENTRA web MVP; it does not convert the current concept engine into a native 3D/CAD engine.
- Existing browser-side features are packaged as-is. Native camera, file-provider, background processing, push notifications and native filesystem integrations are not added by this packaging milestone.
- A successful CI build proves APK compilation and package identity, not installation/device acceptance or production readiness. Test on physical Android devices before release.
- This workflow creates a debug APK for testing. It does not sign a Play Store release, publish to Google Play, merge the feature PR, or deploy the website.
- No paid API or paid build service is introduced.
