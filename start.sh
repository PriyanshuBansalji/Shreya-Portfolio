#!/bin/bash
# Quick start script for the portfolio

# Navigate to portfolio directory
cd "$(dirname "$0")" || exit

echo "🚀 Starting Shreya's Portfolio..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
  echo ""
fi

echo "🎨 Starting development server..."
npm run dev
