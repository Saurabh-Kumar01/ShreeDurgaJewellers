#!/usr/bin/env python3
"""
Jewelry Store Showcase & Inquiry Server
Written in standard Python 3 with ZERO external dependencies!
No pip install needed.

Run with:
    python app.py
or
    python3 app.py
"""

import os
import json
import mimetypes
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class JewelryStoreHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_POST(self):
        # Handle customer inquiries API endpoint
        if self.path == '/api/inquire':
            content_length = int(self.headers.get('Content-Length', 0))
            post_body = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_body.decode('utf-8'))
                inquiry_id = f"INQ-{int(os.times().system * 1000) % 900000 + 100000}"
                data['id'] = inquiry_id
                
                # Save inquiry to inquiries.json
                inquiries_file = os.path.join(DIRECTORY, 'inquiries.json')
                existing_inquiries = []
                if os.path.exists(inquiries_file):
                    try:
                        with open(inquiries_file, 'r', encoding='utf-8') as f:
                            existing_inquiries = json.load(f)
                    except Exception:
                        existing_inquiries = []
                
                existing_inquiries.insert(0, data)
                with open(inquiries_file, 'w', encoding='utf-8') as f:
                    json.dump(existing_inquiries, f, indent=2)
                
                # Send JSON response
                response = json.dumps({
                    'status': 'success',
                    'inquiryId': inquiry_id,
                    'message': 'Inquiry received by showroom staff.'
                }).encode('utf-8')
                
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(response)))
                self.end_headers()
                self.wfile.write(response)
                print(f"[+] Inquiry received from {data.get('fullName', 'Client')}: {inquiry_id}")
                return
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'error', 'error': str(e)}).encode('utf-8'))
                return

        return super().do_POST()

def run():
    server_address = ('', PORT)
    httpd = HTTPServer(server_address, JewelryStoreHandler)
    print("=" * 65)
    print(f" ✨ Jewelry Boutique Server running at http://localhost:{PORT}")
    print(f" 📂 Serving files from: {DIRECTORY}")
    print(" 💡 Press Ctrl+C in your terminal to stop the server.")
    print("=" * 65)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")

if __name__ == '__main__':
    run()
