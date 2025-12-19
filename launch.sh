#!/bin/bash

# Launch script for Spotify Local Player

echo "🎵 Launching Spotify Local Player..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed!"
    echo "Run ./install.sh first"
    exit 1
fi

# Launch the app
npm start
