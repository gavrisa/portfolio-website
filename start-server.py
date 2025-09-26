#!/usr/bin/env python3
"""
Simple HTTP server for local development
Run this to start a local development server for your portfolio
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

PORT = 8000
DIRECTORY = Path(__file__).parent

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        # Add headers to prevent caching during development
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def find_free_port(start_port=8000):
    """Find a free port starting from start_port"""
    import socket
    for port in range(start_port, start_port + 100):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.bind(('localhost', port))
                return port
        except OSError:
            continue
    return None

def main():
    # Find a free port
    port = find_free_port(PORT)
    if port is None:
        print("❌ Could not find a free port. Please close some applications and try again.")
        sys.exit(1)
    
    # Change to the portfolio directory
    os.chdir(DIRECTORY)
    
    # Create server
    with socketserver.TCPServer(("", port), CustomHTTPRequestHandler) as httpd:
        server_url = f"http://localhost:{port}"
        
        print("🚀 Portfolio Development Server Starting...")
        print("=" * 50)
        print(f"📁 Serving directory: {DIRECTORY}")
        print(f"🌐 Server URL: {server_url}")
        print(f"📱 Port: {port}")
        print("=" * 50)
        print("📝 Instructions:")
        print("  • Your portfolio is now running locally")
        print("  • Open the URL above in your browser")
        print("  • Make changes to your files and refresh to see updates")
        print("  • Press Ctrl+C to stop the server")
        print("=" * 50)
        
        # Try to open browser automatically
        try:
            webbrowser.open(server_url)
            print("🌐 Opened portfolio in your default browser")
        except Exception:
            print("⚠️  Could not auto-open browser. Please open the URL manually.")
        
        print(f"\n✨ Server is running at {server_url}")
        print("Press Ctrl+C to stop the server...")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped by user")
            print("Thank you for using the portfolio development server!")

if __name__ == "__main__":
    main()
