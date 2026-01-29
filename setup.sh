#!/bin/bash

# Instant Connect - Setup Script for macOS/Linux

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║          INSTANT CONNECT - Setup & Installation               ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is NOT installed!"
    echo ""
    echo "To install Node.js:"
    echo "  Using Homebrew (macOS): brew install node"
    echo "  Or visit: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ npm install failed!"
    exit 1
fi

echo ""
echo "✓ Setup complete!"
echo ""
echo "🚀 To start the application, run one of these commands:"
echo ""
echo "  Option 1 (Easiest): npm run dev:full"
echo "  Option 2 (Backend only): npm run dev"
echo "  Option 3 (Frontend only): npm run vite"
echo ""
echo "Then open http://localhost:5173 in your browser"
echo ""
