#!/usr/bin/env python3
"""
Lumina Horizons - Full-Stack Tourism Management Backend Server
Pure Python 3.14 Standard Library HTTP & REST API Server
Provides endpoints for packages, dynamic calculations, booking persistence, and static frontend hosting.
"""

import os
import sys
import json
import mimetypes
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)

BOOKINGS_FILE = DATA_DIR / "bookings.json"
INQUIRIES_FILE = DATA_DIR / "inquiries.json"
TOURISM_DATA_FILE = DATA_DIR / "tourism_data.json"

if not BOOKINGS_FILE.exists():
    BOOKINGS_FILE.write_text("[]", encoding="utf-8")

if not INQUIRIES_FILE.exists():
    INQUIRIES_FILE.write_text("[]", encoding="utf-8")

def load_dataset():
    """Load dataset from JSON file"""
    try:
        if TOURISM_DATA_FILE.exists():
            return json.loads(TOURISM_DATA_FILE.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"[WARN] Error reading dataset from JSON: {e}", file=sys.stderr)
    return {}

DATASET = load_dataset()

class LuminaAPIHandler(BaseHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def send_json(self, status_code, payload):
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.end_headers()
        self.wfile.write(json.dumps(payload, indent=2).encode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)

        # -----------------------------
        # REST API Routes
        # -----------------------------
        if path == "/api/health":
            return self.send_json(200, {
                "status": "healthy",
                "service": "Lumina Voyages Tourism API",
                "version": "1.0.0",
                "packages_count": len(DATASET.get("packages", []))
            })

        if path == "/api/destinations":
            return self.send_json(200, DATASET.get("destinations", []))

        if path == "/api/room-categories":
            return self.send_json(200, DATASET.get("roomCategories", []))

        if path == "/api/travel-options":
            return self.send_json(200, DATASET.get("travelOptions", []))

        if path == "/api/food-options":
            return self.send_json(200, DATASET.get("foodOptions", []))

        if path == "/api/packages":
            packages = list(DATASET.get("packages", []))
            
            # Destination filter
            if "destination" in query and query["destination"][0] != "all":
                dest = query["destination"][0].lower()
                packages = [p for p in packages if p.get("destinationId", "").lower() == dest]

            # Duration filters
            if "min_days" in query:
                try:
                    min_d = int(query["min_days"][0])
                    packages = [p for p in packages if p.get("durationDays", 0) >= min_d]
                except ValueError:
                    pass

            if "max_days" in query:
                try:
                    max_d = int(query["max_days"][0])
                    packages = [p for p in packages if p.get("durationDays", 0) <= max_d]
                except ValueError:
                    pass

            # Budget filter
            if "max_budget" in query:
                try:
                    max_b = int(query["max_budget"][0])
                    packages = [p for p in packages if p.get("basePrice", 0) <= max_b]
                except ValueError:
                    pass

            return self.send_json(200, {
                "count": len(packages),
                "total": len(DATASET.get("packages", [])),
                "packages": packages
            })

        if path.startswith("/api/packages/"):
            pkg_id = path.split("/api/packages/")[1].strip()
            for p in DATASET.get("packages", []):
                if p.get("id") == pkg_id:
                    return self.send_json(200, p)
            return self.send_json(404, {"error": f"Package '{pkg_id}' not found"})

        if path == "/api/bookings":
            try:
                bookings = json.loads(BOOKINGS_FILE.read_text(encoding="utf-8"))
            except Exception:
                bookings = []
            return self.send_json(200, bookings)

        # -----------------------------
        # Static Frontend File Serving
        # -----------------------------
        if path == "/" or path == "":
            file_path = FRONTEND_DIR / "index.html"
        else:
            relative_path = path.lstrip("/")
            file_path = FRONTEND_DIR / relative_path

        if file_path.is_file():
            mime_type, _ = mimetypes.guess_type(str(file_path))
            mime_type = mime_type or "application/octet-stream"
            try:
                data = file_path.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", mime_type)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
            except Exception as e:
                self.send_response(500)
                self.end_headers()
                self.wfile.write(f"Error reading file: {e}".encode())
                return

        # 404 Not Found
        self.send_response(404)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"404 Not Found on Lumina Voyages Server")

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length)

        try:
            payload = json.loads(body.decode("utf-8")) if body else {}
        except Exception:
            return self.send_json(400, {"error": "Invalid JSON format"})

        if path == "/api/bookings":
            try:
                bookings = json.loads(BOOKINGS_FILE.read_text(encoding="utf-8"))
            except Exception:
                bookings = []

            # Append new booking
            bookings.insert(0, payload)
            BOOKINGS_FILE.write_text(json.dumps(bookings, indent=2), encoding="utf-8")

            return self.send_json(201, {
                "message": "Booking confirmed successfully",
                "bookingId": payload.get("bookingId"),
                "status": "Confirmed"
            })

        if path == "/api/inquiries":
            try:
                inquiries = json.loads(INQUIRIES_FILE.read_text(encoding="utf-8"))
            except Exception:
                inquiries = []

            inquiries.insert(0, payload)
            INQUIRIES_FILE.write_text(json.dumps(inquiries, indent=2), encoding="utf-8")

            return self.send_json(201, {
                "message": "Inquiry received. A travel specialist will contact you."
            })

        return self.send_json(404, {"error": f"Endpoint {path} not recognized"})

def run_server(port=8080):
    server_address = ("127.0.0.1", port)
    httpd = HTTPServer(server_address, LuminaAPIHandler)
    print(f"============================================================")
    print(f" Lumina Voyages Tourism Management Server Running!")
    print(f" URL: http://localhost:{port}/")
    print(f" REST API: http://localhost:{port}/api/health")
    print(f" Packages API: http://localhost:{port}/api/packages")
    print(f" Loaded {len(DATASET.get('packages', []))} packages from JSON")
    print(f" Serving directory: {FRONTEND_DIR}")
    print(f"============================================================")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Lumina server...")
        httpd.server_close()

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    run_server(port)
