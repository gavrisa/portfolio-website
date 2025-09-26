#!/bin/bash

# Portfolio Development Server Launcher
# Multiple server options for local development

echo "🚀 Jekaterina's Portfolio - Local Development Server"
echo "=================================================="
echo ""
echo "Choose your preferred development server:"
echo ""
echo "1) Python HTTP Server (Recommended)"
echo "2) Node.js Live Server (Auto-reload)"
echo "3) PHP Built-in Server"
echo "4) Simple Python Server"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🐍 Starting Python development server..."
        python3 start-server.py
        ;;
    2)
        echo "📦 Checking for live-server..."
        if command -v npx &> /dev/null; then
            echo "🟢 Starting live-server (auto-reload enabled)..."
            npx live-server --port=8000 --open=/index.html
        else
            echo "❌ Node.js/npm not found. Using Python server instead..."
            python3 start-server.py
        fi
        ;;
    3)
        echo "🐘 Checking for PHP..."
        if command -v php &> /dev/null; then
            echo "🟢 Starting PHP built-in server..."
            echo "🌐 Open http://localhost:8000 in your browser"
            php -S localhost:8000
        else
            echo "❌ PHP not found. Using Python server instead..."
            python3 start-server.py
        fi
        ;;
    4)
        echo "🐍 Starting simple Python HTTP server..."
        echo "🌐 Open http://localhost:8000 in your browser"
        python3 -m http.server 8000
        ;;
    *)
        echo "❌ Invalid choice. Starting default Python server..."
        python3 start-server.py
        ;;
esac
