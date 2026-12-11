"""Static server mimicking Tiiny/CloudFront: ETag + no-cache, no compression."""
import hashlib, os, sys, posixpath, io
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
ROOT = sys.argv[2]
class H(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = posixpath.normpath(path.split('?')[0].split('#')[0]).lstrip('/')
        f = os.path.join(ROOT, p)
        if os.path.isdir(f): f = os.path.join(f, 'index.html')
        return f
    def send_head(self):
        f = self.translate_path(self.path)
        if not os.path.isfile(f):
            e = os.path.join(ROOT, '404.html')
            if os.path.isfile(e):
                data = open(e, 'rb').read()
                self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Content-Length', str(len(data))); self.end_headers()
                return None if self.command == 'HEAD' else io.BytesIO(data)
            return SimpleHTTPRequestHandler.send_head(self)
        data = open(f, 'rb').read()
        tag = '"%s"' % hashlib.md5(data).hexdigest()
        if self.headers.get('If-None-Match') == tag:
            self.send_response(304); self.send_header('ETag', tag); self.end_headers(); return None
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(f))
        self.send_header('Content-Length', str(len(data)))
        self.send_header('ETag', tag)
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        self.end_headers()
        return None if self.command == 'HEAD' else io.BytesIO(data)
    def log_message(self, *a): pass
ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
