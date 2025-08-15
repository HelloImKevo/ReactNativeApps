#!/bin/bash

# Login Screen App - Quick Setup Script
# This script helps set up the Login Screen App for development

set -e

echo "🚀 Setting up Login Screen App..."
echo "=================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the LoginScreenApp directory."
    exit 1
fi

# Check Node.js version
echo "📋 Checking Node.js version..."
NODE_VERSION=$(node --version)
echo "Node.js version: $NODE_VERSION"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if iOS directory exists (for React Native CLI projects)
if [ -d "ios" ]; then
    echo "🍎 Installing iOS dependencies..."
    cd ios && pod install && cd ..
else
    echo "ℹ️ iOS directory not found. If you need iOS support, run:"
    echo "   npx @react-native-community/cli@latest init . --skip-install"
fi

# Run type checking
echo "🔍 Running TypeScript check..."
npm run type-check || echo "⚠️ TypeScript check failed. This is expected if React Native isn't installed yet."

# Run tests
echo "🧪 Running tests..."
npm test || echo "⚠️ Tests failed. This is expected if React Native isn't installed yet."

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "  1. Start Metro bundler: npm start"
echo "  2. Run on iOS: npm run ios"
echo "  3. Run on Android: npm run android"
echo ""
echo "📝 Demo credentials:"
echo "  Email: demo@example.com"
echo "  Password: password123"
echo ""
echo "📚 For more information, see:"
echo "  - README.md - Project overview and features"
echo "  - SETUP.md - Detailed setup instructions"
echo "  - CONTRIBUTING.md - Development guidelines"
