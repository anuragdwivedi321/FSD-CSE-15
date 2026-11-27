"""Simple static server for SmartMess-Redesign with correct Windows MIME types."""
import http.server
import mimetypes
import socketserver
import os

PORT = 5173
ROOT = os.path.dirname(os.path.abspath(__file__))

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/javascript", ".mjs")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)


if __name__ == "__main__":
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"SmartMess-Redesign serving at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
