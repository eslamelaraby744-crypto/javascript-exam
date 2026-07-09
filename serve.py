#!/usr/bin/env python3
"""
Tiny static file server with SPA fallback for Wanderlust.
Any request for a path that isn't a real file (e.g. /holidays, /weather)
is served index.html instead, so the client-side router can take over.

Usage:
    python3 serve.py            # serves on http://localhost:5500
    python3 serve.py 8080       # custom port
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5500
ROOT = os.path.dirname(os.path.abspath(__file__))


class SPARequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        # Strip query/hash, resolve to filesystem path
        clean = path.split("?")[0].split("#")[0]
        fs_path = super().translate_path(clean)
        if os.path.isdir(fs_path):
            fs_path = os.path.join(fs_path, "index.html")
        if not os.path.exists(fs_path) and not os.path.splitext(clean)[1]:
            # No matching file and no extension -> treat as a client route
            return os.path.join(ROOT, "index.html")
        return fs_path


if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), SPARequestHandler) as httpd:
        print(f"Wanderlust running at http://localhost:{PORT}  (Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
