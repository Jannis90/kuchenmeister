#!/bin/bash

# Exit on error
set -e

echo "🤖 Starting Android Project Setup for Küchenmeister..."

# 1. Install Dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing npm dependencies..."
    npm install
else
    echo "✅ Dependencies already installed."
fi

# 2. Build the Web App
echo "🏗️  Building web application..."
npm run build

# 3. Initialize Capacitor (if not already done)
if [ ! -f "capacitor.config.json" ] && [ ! -f "capacitor.config.ts" ]; then
    echo "⚡ Initializing Capacitor..."
    # npx cap init [appName] [appId] --web-dir [distDir]
    npx cap init "Küchenmeister" "com.kuechenmeister.app" --web-dir dist
fi

# 4. Add Android Platform
if [ ! -d "android" ]; then
    echo "📱 Adding Android platform..."
    npx cap add android
else
    echo "✅ Android platform already exists. Syncing..."
    npx cap sync android
fi

echo ""
echo "🎉 Setup Complete!"
echo "To open the project in Android Studio, run:"
echo "👉 npx cap open android"
echo ""
echo "Don't forget to set your API Key in the environment before building the final APK!"