# Release Build Instructions for Android APK & AAB

### Prerequisites:
- Android Studio Hedgehog / Iguana / Jellyfish or Command-Line Android SDK (API 34)
- JDK 17 (Zulu, OpenJDK, or Temurin)

### Step 1: Generate Release Keystore (if not already created)
```bash
keytool -genkey -v -keystore fra-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias fra-key
```

### Step 2: Build Production Android App Bundle (.aab) for Play Console
```bash
cd android
./gradlew bundleRelease
```
The generated `.aab` file will be located at:
`android/app/build/outputs/bundle/release/app-release.aab`

### Step 3: Build Universal Release APK (.apk) for Direct Sideloading
```bash
cd android
./gradlew assembleRelease
```
The generated APK will be located at:
`android/app/build/outputs/apk/release/app-release.apk`
