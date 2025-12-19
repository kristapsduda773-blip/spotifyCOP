#!/bin/bash

# Installation script for Spotify Local Player

echo "🎵 Installing Spotify Local Player..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✓ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation complete!"
    echo ""
    echo "To launch the app, run:"
    echo "  ./launch.sh"
    echo ""
    echo "Or use npm:"
    echo "  npm start"
else
    echo ""
    echo "❌ Installation failed!"
    exit 1
fi
