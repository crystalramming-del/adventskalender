#!/usr/bin/env python3
"""Serve the Advent calendar with no-cache headers so phone reloads always fetch fresh files."""
import http.server, socketserver

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Header MUESSEN vor dem abschließenden CRLF gesendet werden
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

if __name__ == "__main__":
    with Server(("0.0.0.0", 8085), Handler) as httpd:
        httpd.serve_forever()
