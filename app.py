import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
SKORLAR = [
    {"name": "Efsane", "score": 2500, "level": 5},
    {"name": "Piko", "score": 1200, "level": 3},
]


class OyunHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self):
        if self.path == "/" or self.path.startswith("/?"):
            self.path = "/templates/index.html"
        elif self.path == "/api/scores":
            self.json_yanit(200, SKORLAR)
            return
        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/scores":
            uzunluk = int(self.headers.get("Content-Length", 0))
            veri = json.loads(self.rfile.read(uzunluk) or b"{}")
            SKORLAR.append(
                {
                    "name": str(veri.get("name") or "Oyuncu")[:20],
                    "score": int(veri.get("score") or 0),
                    "level": int(veri.get("level") or 1),
                }
            )
            SKORLAR.sort(key=lambda x: x["score"], reverse=True)
            self.json_yanit(200, {"status": "ok"})
            return
        self.send_error(404)

    def json_yanit(self, kod, veri):
        govde = json.dumps(veri).encode("utf-8")
        self.send_response(kod)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(govde)))
        self.end_headers()
        self.wfile.write(govde)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    sunucu = ThreadingHTTPServer(("0.0.0.0", port), OyunHandler)
    print(f"Calisiyor: http://127.0.0.1:{port}")
    sunucu.serve_forever()