#!/usr/bin/env python3
"""Local HTTP server for the Chùa Thi Cử HaUI web app.

Serves:
  - /               -> web/index.html
  - /out/...        -> out/... (JSON served with Cache-Control: no-store so newly merged courses appear immediately)
  - /courses_haui.json -> courses_haui.json (optional metadata of all 20 known HaUI courses)
  - /...            -> web/...

Pure Python 3.12 stdlib. Binds to 127.0.0.1 only.
"""

from __future__ import annotations

import argparse
import functools
import http.server
import mimetypes
import pathlib
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent
WEB_DIR = ROOT / "web"
OUT_DIR = ROOT / "out"
SEED_LIST = ROOT / "courses_haui.json"

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/json; charset=utf-8", ".json")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("image/svg+xml", ".svg")


def safe_resolve(base: pathlib.Path, rel_path: str) -> pathlib.Path | None:
    try:
        candidate = (base / rel_path).resolve()
        candidate.relative_to(base.resolve())
        return candidate
    except (ValueError, OSError):
        return None


class PagodaHandler(http.server.BaseHTTPRequestHandler):
    def _send_bytes(self, status: int, content_type: str, data: bytes, no_store: bool = False) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("X-Content-Type-Options", "nosniff")
        if no_store:
            self.send_header("Cache-Control", "no-store, must-revalidate")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def _serve_file(self, path: pathlib.Path, no_store: bool = False) -> None:
        if not path.is_file():
            self._send_bytes(404, "text/plain; charset=utf-8", b"Not Found", no_store=True)
            return
        ctype, _ = mimetypes.guess_type(path.name)
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith(("text/", "application/json", "application/javascript")) and "charset=" not in ctype:
            ctype += "; charset=utf-8"
        data = path.read_bytes()
        self._send_bytes(200, ctype, data, no_store=no_store)

    def do_HEAD(self) -> None:
        self._handle(head_only=True)

    def do_GET(self) -> None:
        self._handle(head_only=False)

    def _handle(self, head_only: bool) -> None:
        parsed = urllib.parse.urlparse(self.path)
        req_path = urllib.parse.unquote(parsed.path)

        target: pathlib.Path | None = None
        no_store = False

        if req_path in ("/", "/index.html"):
            target = safe_resolve(WEB_DIR, "index.html")
        elif req_path == "/courses_haui.json":
            target = SEED_LIST if SEED_LIST.is_file() else None
            no_store = True
        elif req_path.startswith("/out/"):
            rel = req_path[len("/out/") :]
            target = safe_resolve(OUT_DIR, rel)
            no_store = req_path.lower().endswith(".json")
        else:
            rel = req_path.lstrip("/")
            target = safe_resolve(WEB_DIR, rel)

        if target is None or not target.is_file():
            self.send_response(404)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if not head_only:
                self.wfile.write(b"Not Found")
            return

        ctype, _ = mimetypes.guess_type(target.name)
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith(("text/", "application/json", "application/javascript")) and "charset=" not in ctype:
            ctype += "; charset=utf-8"
        size = target.stat().st_size

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(size))
        self.send_header("X-Content-Type-Options", "nosniff")
        if no_store:
            self.send_header("Cache-Control", "no-store, must-revalidate")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if not head_only:
            self.wfile.write(target.read_bytes())

    def log_message(self, format: str, *args: object) -> None:
        sys.stderr.write(f"[pagoda] {self.address_string()} - {format % args}\n")


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Serve Chùa Thi Cử HaUI web app + out/ dataset.")
    parser.add_argument("--port", type=int, default=8787, help="Port on 127.0.0.1 (default: 8787)")
    args = parser.parse_args(argv)

    if not WEB_DIR.is_dir():
        print(f"Error: web directory missing: {WEB_DIR}", file=sys.stderr)
        return 1
    if not (OUT_DIR / "catalog.json").is_file():
        print(f"Warning: {OUT_DIR / 'catalog.json'} not found yet; UI will show waiting state.", file=sys.stderr)

    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", args.port), PagodaHandler)
    actual_port = httpd.server_address[1]
    print(f"Chùa Thi Cử HaUI đang mở tại http://127.0.0.1:{actual_port}/", flush=True)
    print(f"Dữ liệu trực tiếp từ: {OUT_DIR / 'catalog.json'}", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng server.")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
