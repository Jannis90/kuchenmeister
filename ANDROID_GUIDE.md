# Küchenmeister Android App Guide

This guide explains how to convert the **Küchenmeister** web application into an Android APK using [Capacitor](https://capacitorjs.com/) and Android Studio.

## Prerequisites

Ensure you have the following installed on your computer:
1.  **Node.js** (v18 or higher)
2.  **Android Studio** (Latest version)
3.  **Java JDK** (v17 or compatible with your Android Studio)

## Quick Start (Script)

We have provided a script to automate the setup process.

1.  Open your terminal in the project root.
2.  Run the setup script:
    ```bash
    bash setup-android.sh
    ```
3.  Once finished, open the project in Android Studio:
    ```bash
    npx cap open android
    ```

## Manual Setup Steps

If you prefer to do it manually, follow these steps:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Build the Web App**:
    This compiles your React code and Tailwind CSS into the `dist/` folder.
    ```bash
    npm run build
    ```

3.  **Initialize Capacitor**:
    ```bash
    npx cap init "Küchenmeister" "com.kuechenmeister.app" --web-dir dist
    ```

4.  **Add Android Platform**:
    ```bash
    npm install @capacitor/android
    npx cap add android
    ```

5.  **Sync Changes**:
    Whenever you change your React code, you must rebuild and sync:
    ```bash
    npm run build
    npx cap sync
    ```

## Permissions & API Key

### API Key
The app requires a Google Gemini API Key. Since this is a client-side app:
1.  Create a `.env` file in the root directory (do not commit this to git).
2.  Add your key: `VITE_API_KEY=your_api_key_here`
3.  *Note:* You may need to update `services/geminiService.ts` to use `import.meta.env.VITE_API_KEY` or rely on the `vite.config.ts` polyfill provided.

### Permissions
The app uses the **Microphone**. Capacitor usually handles this, but you can verify permissions in Android Studio:
1.  Open `android/app/src/main/AndroidManifest.xml`.
2.  Ensure these lines exist inside `<manifest>`:
    ```xml
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    ```

## Building the APK

1.  Run `npx cap open android`.
2.  Wait for Android Studio to sync Gradle files.
3.  Go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4.  Once done, the APK will be generated in `android/app/build/outputs/apk/debug/`.
