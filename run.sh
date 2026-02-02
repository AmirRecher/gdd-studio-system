#!/bin/bash

echo "🎮 Weird Dog Games - GDD Studio System"
echo "======================================"
echo ""

if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🚀 Starting development server..."
echo "   Open: http://localhost:3000"
echo ""
npm run dev
