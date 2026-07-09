# Deployment & Compilation Guides

This document explains the steps to build React production builds, package APK files, and run Docker Compose.

---

## 1. Building React for WebView Assets

To embed the React web application directly inside the Android APK offline assets folder (running local assets instead of serving from IP):

1. **Build Frontend**:
   ```bash
   cd frontend
   npm run build
   ```
   This generates compiled code under `frontend/dist/`.
2. **Move to Assets**: Copy all content in `frontend/dist/` into `android-wrapper/app/src/main/assets/dist/`.
3. **Update WebView Load URL**: In `MainActivity.kt`, change the loading target:
   ```kotlin
   webView.loadUrl("file:///android_asset/dist/index.html")
   ```

---

## 2. Compiling Android Wrapper APK

1. Ensure **Android SDK 33** and **Gradle 8.2** are installed.
2. Build Debug APK:
   ```bash
   cd android-wrapper
   ./gradlew assembleDebug
   ```
3. The APK will be built under `android-wrapper/app/build/outputs/apk/debug/app-debug.apk`. Install it on your terminal using:
   ```bash
   adb install app-debug.apk
   ```

---

## 3. Running Containerized local stack

To deploy React and FastAPI backend using Docker:

```bash
docker-compose up --build -d
```
* Backend will expose at `http://localhost:8000/`
* Frontend will expose at `http://localhost:5173/`
