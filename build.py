# -*- coding: utf-8 -*-
"""Laine Pierre site build.

   Recovered modules + edited sources -> a deployable directory tree.

   Rebuilt Nov 2026 after the original working folder was lost with its
   container. The module bodies in assets/ were recovered from the deployed
   lp-bundle.js, so most are already Babel-compiled; passing them through
   Babel again is a no-op. New components are authored as .jsx and compiled
   here with the classic runtime, which is what this classic-script page needs.

   Usage:  python3 build.py [production|staging]
"""
import json, base64, gzip, os, re, shutil, subprocess, sys
import routes

TARGET = (sys.argv[1] if len(sys.argv) > 1 else "production").lower()
assert TARGET in ("production", "staging"), TARGET

ENDPOINTS = "f62ade05-901a-4091-b424-72e116918112"
ROUTER    = "0e1f2a3b-4c5d-4e6f-8a9b-0c1d2e3f4a5b"
APP       = "83946ed0-29d6-4ef9-968a-a5781223ff2f"
SHOP      = "5c0f71aa-2b43-4d86-9e07-3fa18c6b4d29"   # new: the limited-edition page
SCARF     = "7d41c8e2-16ba-4f90-8c35-2ab7e9f04d18"   # new: the scarf page
ARTIST    = "9b5e2d41-c70a-4f83-bd16-28ec45a9f0d3"   # new: Liz Pead, artist

# editable source -> the uuid it replaces in the manifest
EDITED = {"content.js":   "56a828bf-45f0-4111-be6a-ae612c6d4fbd",
          "app.js":       APP,
          "shared.js":    "5a5e71f0-2925-4049-b967-a9a52556d4a6",
          "endpoints.js": ENDPOINTS,
          "anni.js":      "b3db3074-8304-4dff-b28c-c5f1adf9deb3",
          "lp-router.js": ROUTER}
# authored as JSX, compiled below
NEW_JSX = {"shop.jsx": SHOP, "scarf.jsx": SCARF, "artist.jsx": ARTIST}

OUT = "deploy"
meta = json.load(open("manifest_meta.json"))

subprocess.run([sys.executable, "gen_router.py"], check=True)
tpl = open("template.html", encoding="utf-8").read()

# the shop module loads after the other page modules and before app
anchor = '<script src="%s"></script>' % APP
assert anchor in tpl, "app script tag not found in template"
tpl = tpl.replace(anchor, '<script src="%s"></script>\n<script src="%s"></script>\n'
                          '<script src="%s"></script>\n%s'
                  % (SHOP, SCARF, ARTIST, anchor), 1)

stage = "build-stage"; shutil.rmtree(stage, ignore_errors=True); os.makedirs(stage)
for u in meta: shutil.copy(f"assets/{u}.bin", f"{stage}/{u}.bin")
for src, u in EDITED.items(): shutil.copy(src, f"{stage}/{u}.bin")

# compile the authored JSX
open(f"{stage}/compile.js", "w").write(r'''
const B = require('@babel/standalone'), fs = require('fs');
const wrap = s => '(function(){\n' + B.transform(s, {presets:[['react',{runtime:'classic'}]]}).code + '\n})();';
for (const [src, uuid] of JSON.parse(process.argv[2]))
  fs.writeFileSync(process.argv[3] + '/' + uuid + '.bin', wrap(fs.readFileSync(src, 'utf8')));
''')
subprocess.run(["node", f"{stage}/compile.js", json.dumps(list(NEW_JSX.items())), stage], check=True)
print("compiled %d JSX module(s)" % len(NEW_JSX))

manifest = {}
for u in list(meta) + list(NEW_JSX.values()):
    mime = meta[u]["mime"] if u in meta else "application/javascript"
    comp = meta[u]["compressed"] if u in meta else True
    data = open(f"{stage}/{u}.bin", "rb").read()
    manifest[u] = {"mime": mime,
                   "data": base64.b64encode(gzip.compress(data, 9) if comp else data).decode(),
                   "compressed": comp}

def js_safe(s):
    # U+2028/2029 are newlines to a JS parser but legal inside a JSON string
    return s.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")

payload = "window.__LP_BUNDLE=" + js_safe(json.dumps(
    {"manifest": manifest, "ext": [], "template": tpl}, separators=(",", ":"))) + ";\n"

loader = open("loader.js", encoding="utf-8").read()
bundle = payload + "\n;(function(){\n" + loader + "})();\n"

os.makedirs(OUT, exist_ok=True)
open(f"{OUT}/lp-bundle.js", "w", encoding="utf-8").write(bundle)
print("lp-bundle.js: %.2f MB  (%d assets, loader included)" % (len(bundle) / 1048576, len(manifest)))

# img/ was copied into deploy/ by hand when the tree was first rebuilt, so a
# new photo set reached the bundle but never the server. Sync it every build.
copied = 0
for root, _dirs, files in os.walk("img"):
    dest = os.path.join(OUT, root)
    os.makedirs(dest, exist_ok=True)
    for f in files:
        src_f, dst_f = os.path.join(root, f), os.path.join(dest, f)
        if not os.path.exists(dst_f) or os.path.getmtime(src_f) > os.path.getmtime(dst_f):
            shutil.copy2(src_f, dst_f); copied += 1
print("img/: %d file(s) synced to %s/" % (copied, OUT))

# The icons, the web manifest and the OG image sit at the repo root and were
# never copied anywhere. Every page's head asks for all of them, so every page
# was serving six 404s, and a shared link had no preview image. Copy them
# beside the shells.
ROOT_ASSETS = ["favicon.svg", "favicon.ico", "favicon-16x16.png", "favicon-32x32.png",
               "apple-touch-icon.png", "icon-192.png", "icon-512.png",
               "og-image.png", "site.webmanifest", "lp-monogram.svg"]
missing = [f for f in ROOT_ASSETS if not os.path.exists(f)]
assert not missing, "root assets missing from the source tree: %s" % ", ".join(missing)
for f in ROOT_ASSETS:
    shutil.copy2(f, os.path.join(OUT, f))
print("root assets: %d file(s) copied to %s/" % (len(ROOT_ASSETS), OUT))

exec(open("shells.py", encoding="utf-8").read())
shutil.rmtree(stage, ignore_errors=True)
