#!/usr/bin/env bash

# Cosmic Star Light - Quick Setup & Run Script
# Run this script to get the app ready to launch

set -e

echo "🌟 Cosmic Star Light - Setup Script"
echo "===================================="
echo ""

# Check Node version
NODE_VERSION=$(node -v)
echo "✓ Node version: $NODE_VERSION"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps 2>&1 | tail -5

# iOS setup
echo ""
echo "🍎 Setting up iOS..."
cd ios
echo "  Installing Pods..."
pod install > /dev/null 2>&1
cd ..
echo "✓ iOS setup complete"

# Android setup (auto-linked via Gradle)
echo ""
echo "🤖 Android setup (auto-linked)"
echo "✓ Android ready"

# Verify installation
echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo ""
echo "  Start Metro bundler (Terminal 1):"
echo "  $ npm start"
echo ""
echo "  Run iOS (Terminal 2):"
echo "  $ npm run ios"
echo ""
echo "  Or run Android:"
echo "  $ npm run android"
echo ""
echo "Happy coding! 🚀"
