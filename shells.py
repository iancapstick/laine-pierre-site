# -*- coding: utf-8 -*-
"""One shell per page per language, plus sitemap and robots.
   exec()'d from build.py, which supplies OUT, TARGET, routes, json, os, re."""

MONO = open("lp-monogram.svg", encoding="utf-8").read().replace(
    '<svg', '<svg style="background:#1F3A6B;color:#F2EFE8;padding:22%"', 1)

LOADER_CSS = """*{margin:0;padding:0;box-sizing:border-box}
body{background:#faf9f5;font-family:-apple-system,BlinkMacSystemFont,sans-serif}
#__bundler_loading{position:fixed;bottom:20px;right:20px;font:13px/1.4 -apple-system,BlinkMacSystemFont,sans-serif;color:#666;background:#fff;padding:8px 14px;border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,.12);z-index:10000}
#__bundler_thumbnail{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#faf9f5;z-index:9999}
#__bundler_thumbnail svg{width:100%;height:100%;object-fit:contain}
.lp-ns{max-width:44rem;margin:0 auto;padding:48px 24px 72px;font:16px/1.65 -apple-system,BlinkMacSystemFont,sans-serif;color:#1a1a1a}
.lp-ns h1{font-size:28px;line-height:1.15;margin:0 0 14px}
.lp-ns p{margin:0 0 14px;max-width:62ch}
.lp-ns .lp-ns-note{color:#666;font-size:14px}
.lp-ns ul{margin:0 0 20px 20px}
.lp-ns a{color:#1F3A6B}"""

NOSCRIPT_CSS = "#__bundler_loading,#__bundler_thumbnail{display:none!important}body{display:block}"

# Tiiny rewrites the head of the root index.html on upload — and only that one
# file. On the home page it deletes the SVG icon link outright and swaps
# og:image for its own logo. The tags stay here for correctness, and the script
# rewrites them from JS once the page is running, where the host never reaches.
ICONS = """<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script>window.LP_ICONS=function(){try{
var want=[['icon','/favicon.svg','image/svg+xml',''],['icon','/favicon.ico','','any'],
['icon','/favicon-32x32.png','image/png','32x32'],['icon','/favicon-16x16.png','image/png','16x16'],
['apple-touch-icon','/apple-touch-icon.png','',''],['manifest','/site.webmanifest','','']];
var old=document.head.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="manifest"]');
for(var i=0;i<old.length;i++)old[i].remove();
for(var k=0;k<want.length;k++){var w=want[k],l=document.createElement('link');
l.rel=w[0];l.href=w[1];if(w[2])l.type=w[2];if(w[3])l.setAttribute('sizes',w[3]);
document.head.appendChild(l);}}catch(e){}};window.LP_ICONS();</script>"""

PRELOAD = ('<link rel="preload" as="image" fetchpriority="high" '
           'href="/img/site/loom-hero-900.avif" type="image/avif" '
           'imagesrcset="/img/site/loom-hero-400.avif 400w, /img/site/loom-hero-700.avif 700w, /img/site/loom-hero-900.avif 900w" '
           'imagesizes="(max-width: 860px) 92vw, 42vw">')

ADDR = {"en": ("50 rue Doyon, Val-des-Sources QC J1T 1H7", "Telephone"),
        "fr": ("50, rue Doyon, Val-des-Sources (Québec) J1T 1H7", "Téléphone")}

LD_BUSINESS = {
  "@context": "https://schema.org", "@type": "LocalBusiness",
  "name": "Laine Pierre", "url": routes.SITE + "/",
  "telephone": "+1-418-655-3796", "email": "info@lainepierre.com",
  "image": routes.SITE + "/og-image.png",
  "address": {"@type": "PostalAddress", "streetAddress": "50 rue Doyon",
              "addressLocality": "Val-des-Sources", "addressRegion": "QC",
              "postalCode": "J1T 1H7", "addressCountry": "CA"},
}

def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
             .replace('"', "&quot;"))

def shell(route, lang):
    title, desc, blurb = routes.SEO[route][lang]
    here = routes.SITE + routes.PATHS[route][lang]
    other = "fr" if lang == "en" else "en"
    htmllang = "fr-CA" if lang == "fr" else "en-CA"
    label = routes.LABELS[lang]

    if route in ("home", "contact"):
        ld = dict(LD_BUSINESS); ld["description"] = desc; ld["inLanguage"] = htmllang
    else:
        ld = {"@context": "https://schema.org", "@type": "WebPage", "name": title,
              "description": desc, "url": here, "inLanguage": htmllang,
              "isPartOf": {"@type": "WebSite", "name": "Laine Pierre", "url": routes.SITE + "/"},
              "publisher": {"@type": "Organization", "name": "Laine Pierre", "url": routes.SITE + "/"}}

    nav = "\n".join('<li><a href="%s">%s</a></li>' % (routes.PATHS[r][lang], esc(label[r]))
                    for r in routes.ORDER if r != route)
    street, tel = ADDR[lang]

    head = [
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<title>%s</title>' % esc(title),
      '<meta name="description" content="%s">' % esc(desc),
      '<link rel="canonical" href="%s">' % here,
      '<link rel="alternate" hreflang="en-CA" href="%s">' % (routes.SITE + routes.PATHS[route]["en"]),
      '<link rel="alternate" hreflang="fr-CA" href="%s">' % (routes.SITE + routes.PATHS[route]["fr"]),
      '<link rel="alternate" hreflang="x-default" href="%s">' % (routes.SITE + routes.PATHS[route]["en"]),
      '<meta name="theme-color" content="#1F3A6B">',
      '<meta property="og:site_name" content="Laine Pierre">',
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="%s">' % esc(title),
      '<meta property="og:description" content="%s">' % esc(desc),
      '<meta property="og:url" content="%s">' % here,
      '<meta property="og:locale" content="%s">' % ("fr_CA" if lang == "fr" else "en_CA"),
      '<meta property="og:locale:alternate" content="%s">' % ("en_CA" if lang == "fr" else "fr_CA"),
      # attribute order reversed: the host's rewriter matches on a leading
      # property= and leaves these alone. A crawler reads the raw file and
      # never runs the icon script above, so this is the only lever here.
      '<meta content="%s/og-image.png" property="og:image">' % routes.SITE,
      '<meta content="1200" property="og:image:width">',
      '<meta content="630" property="og:image:height">',
      '<meta content="image/png" property="og:image:type">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="%s">' % esc(title),
      '<meta name="twitter:description" content="%s">' % esc(desc),
      '<meta name="twitter:image" content="%s/og-image.png">' % routes.SITE,
      ICONS,
      '<script type="application/ld+json">%s</script>' % json.dumps(ld, ensure_ascii=False),
      '<script defer src="/lp-bundle.js"></script>',
      '<style>%s</style>' % LOADER_CSS,
      '<noscript><style>%s</style></noscript>' % NOSCRIPT_CSS,
    ]
    if route == "home":
        head.insert(9, PRELOAD)
    if TARGET == "staging":
        head.insert(2, '<meta name="robots" content="noindex, nofollow">')

    return """<!DOCTYPE html>
<html lang="%(htmllang)s">
<head>
%(head)s
</head>
<body>
<div id="__bundler_thumbnail">%(mono)s</div>
<div id="__bundler_loading">Unpacking…</div>
<noscript>
<div class="lp-ns">
<h1>%(h1)s</h1>
<p>%(blurb)s</p>
<p class="lp-ns-note">%(note)s</p>
<ul>
%(nav)s
<li><a href="%(otherurl)s" hreflang="%(otherlang)s">%(otherlabel)s</a></li>
</ul>
<p>Laine Pierre · %(street)s<br>
<a href="mailto:info@lainepierre.com">info@lainepierre.com</a> ·
%(tel)s <a href="tel:+14186553796">(418) 655-3796</a></p>
</div>
</noscript>
</body>
</html>
""" % {"htmllang": htmllang, "head": "\n".join(head), "mono": MONO,
       "h1": esc(title.split(" | ")[0]), "blurb": esc(blurb),
       "note": esc(routes.NOSCRIPT_NOTE[lang]), "nav": nav,
       "otherurl": routes.PATHS[route][other], "otherlang": other,
       "otherlabel": esc(routes.OTHER_LANG_LABEL[lang]),
       "street": esc(street), "tel": esc(tel)}

written = []
for route in routes.ORDER:
    for lang in ("en", "fr"):
        path = routes.PATHS[route][lang]
        d = os.path.join(OUT, path.strip("/"))
        os.makedirs(d, exist_ok=True)
        f = os.path.join(d, "index.html")
        open(f, "w", encoding="utf-8").write(shell(route, lang))
        written.append((path, os.path.getsize(f)))

print("\n%d pages" % len(written))
for p, n in written: print("  %-38s %5.1f KB" % (p, n / 1024))

rows = []
for route in routes.ORDER:
    for lang in ("en", "fr"):
        alts = "".join('\n    <xhtml:link rel="alternate" hreflang="%s" href="%s"/>'
                       % (h, routes.SITE + routes.PATHS[route][l])
                       for h, l in (("en-CA", "en"), ("fr-CA", "fr"), ("x-default", "en")))
        rows.append('  <url>\n    <loc>%s</loc>%s\n    <priority>%s</priority>\n  </url>'
                    % (routes.SITE + routes.PATHS[route][lang], alts, routes.PRIORITY[route]))
open(f"{OUT}/sitemap.xml", "w", encoding="utf-8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
    'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "\n".join(rows) + "\n</urlset>\n")

open(f"{OUT}/robots.txt", "w", encoding="utf-8").write(
    open("robots-%s.txt" % TARGET, encoding="utf-8").read())

total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print("\ntarget: %s" % TARGET)
print("deploy/: %.1f MB total" % (total / 1048576))
