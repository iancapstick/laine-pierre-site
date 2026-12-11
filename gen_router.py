# -*- coding: utf-8 -*-
"""Emit lp-router.js from routes.py so the URL space has one definition."""
import json, routes

def j(o): return json.dumps(o, ensure_ascii=False, separators=(",", ":"))

seo = {r: {l: [routes.SEO[r][l][0], routes.SEO[r][l][1]] for l in ("en", "fr")}
       for r in routes.ORDER}

JS = """/* ============================================================
   Laine Pierre — URL space
   ------------------------------------------------------------
   Generated from routes.py. Do not hand-edit.

   The path is authoritative. /anni/ is English and /fr/anni/ is
   French, whatever a visitor's stored language preference says —
   which is the only way the canonical and hreflang tags on each
   page can be true. The toggle navigates between the two.
   ============================================================ */
window.LPRouter = (function () {
  var SITE = %(site)s;
  var PATHS = %(paths)s;
  var LEGACY = %(legacy)s;
  var SEO = %(seo)s;
  var OG_LOCALE = { en: 'en_CA', fr: 'fr_CA' };

  function href(id, lang, anchor) {
    var p = (PATHS[id] || PATHS.home)[lang === 'fr' ? 'fr' : 'en'];
    return p + (anchor ? '#' + anchor : '');
  }
  function url(id, lang, anchor) { return SITE + href(id, lang, anchor); }

  /* pathname -> { route, lang }. Tolerates a missing trailing slash and an
     index.html suffix; anything unrecognised falls back to the home page in
     whichever language space the path sits in. */
  function resolve(pathname) {
    var p = (pathname || '/').replace(/index\\.html$/, '');
    if (p.charAt(p.length - 1) !== '/') p += '/';
    for (var id in PATHS) {
      if (PATHS[id].en === p) return { route: id, lang: 'en' };
      if (PATHS[id].fr === p) return { route: id, lang: 'fr' };
    }
    return { route: 'home', lang: p.indexOf('/fr/') === 0 ? 'fr' : 'en' };
  }

  /* The head the shell shipped is destroyed when the bundle swaps the document,
     and a rendering crawler reads what is there afterwards. Put it back, and
     keep it right on every client-side navigation. */
  function head(el, attr, val, key) {
    var sel = el + '[' + attr + '="' + key + '"]';
    var n = document.head.querySelector(sel);
    if (!n) {
      n = document.createElement(el);
      n.setAttribute(attr, key);
      document.head.appendChild(n);
    }
    n.setAttribute(el === 'link' ? 'href' : 'content', val);
    return n;
  }

  function applyHead(route, lang) {
    var s = (SEO[route] || SEO.home)[lang === 'fr' ? 'fr' : 'en'];
    var here = url(route, lang);
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    document.title = s[0];
    head('meta', 'name', s[1], 'description');
    head('meta', 'name', s[0], 'twitter:title');
    head('meta', 'name', s[1], 'twitter:description');
    head('meta', 'property', s[0], 'og:title');
    head('meta', 'property', s[1], 'og:description');
    head('meta', 'property', here, 'og:url');
    head('meta', 'property', OG_LOCALE[lang] || 'en_CA', 'og:locale');
    head('meta', 'property', lang === 'fr' ? 'en_CA' : 'fr_CA', 'og:locale:alternate');

    var canon = document.head.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon); }
    canon.href = here;

    var old = document.head.querySelectorAll('link[rel="alternate"][hreflang]');
    for (var i = 0; i < old.length; i++) old[i].remove();
    var alts = [['en-CA', url(route, 'en')], ['fr-CA', url(route, 'fr')], ['x-default', url(route, 'en')]];
    for (var k = 0; k < alts.length; k++) {
      var a = document.createElement('link');
      a.rel = 'alternate'; a.hreflang = alts[k][0]; a.href = alts[k][1];
      document.head.appendChild(a);
    }

    /* The document swap destroys the head the server sent, icon links and all,
       and on the home page the host had already stripped one of them. Put the
       full set back — from script, which nothing rewrites. */
    if (window.LP_ICONS) window.LP_ICONS();
  }

  return { SITE: SITE, PATHS: PATHS, LEGACY: LEGACY, SEO: SEO,
           href: href, url: url, resolve: resolve, applyHead: applyHead };
})();
""" % {"site": j(routes.SITE), "paths": j(routes.PATHS), "legacy": j(routes.LEGACY_HASH), "seo": j(seo)}

open("lp-router.js", "w", encoding="utf-8").write(JS)
print("lp-router.js", len(JS), "bytes")
