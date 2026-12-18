/* ============================================================
   Laine Pierre — URL space
   ------------------------------------------------------------
   Generated from routes.py. Do not hand-edit.

   The path is authoritative. /anni/ is English and /fr/anni/ is
   French, whatever a visitor's stored language preference says —
   which is the only way the canonical and hreflang tags on each
   page can be true. The toggle navigates between the two.
   ============================================================ */
window.LPRouter = (function () {
  var SITE = "https://www.lainepierre.com";
  var PATHS = {"home":{"en":"/","fr":"/fr/"},"anni":{"en":"/anni/","fr":"/fr/anni/"},"edition":{"en":"/limited-edition/","fr":"/fr/edition-limitee/"},"scarf":{"en":"/scarves/","fr":"/fr/foulards/"},"collaborate":{"en":"/collaborate/","fr":"/fr/collaborer/"},"wool-study":{"en":"/canadian-wool-study/","fr":"/fr/etude-laine-canadienne/"},"faq-farmers":{"en":"/faq-farmers/","fr":"/fr/faq-eleveurs/"},"faq-wool-study":{"en":"/faq-canadian-wool-study/","fr":"/fr/faq-etude-laine-canadienne/"},"artist":{"en":"/liz-pead/","fr":"/fr/liz-pead/"},"contact":{"en":"/contact/","fr":"/fr/nous-joindre/"},"privacy":{"en":"/privacy/","fr":"/fr/confidentialite/"}};
  var LEGACY = {"#/":"home","#/anni":"anni","#/collaborate":"collaborate","#/scarves":"scarf","#/canadian-wool-study":"wool-study","#/faq-farmers":"faq-farmers","#/faq-canadian-wool-study":"faq-wool-study","#/contact":"contact","#/privacy":"privacy"};
  var SEO = {"home":{"en":["Laine Pierre · Centre for Excellence in Textile Innovation","A digital Jacquard wool mill and textile R&D centre in Val-des-Sources, Québec. 100% Canadian fibre, 100% woman-owned, 100% made in Canada."],"fr":["Laine Pierre · Centre d’excellence en innovation textile","Filature de laine à Jacquard numérique et centre de R-D textile à Val-des-Sources, au Québec. 100 % fibre canadienne, 100 % propriété féminine, 100 % fabriqué au Canada."]},"anni":{"en":["Anni · Canadian wool blankets and throws | Laine Pierre","Wool blankets and throws woven in Val-des-Sources, Québec on a 300 cm beam — a king blanket with no centre seam. Three patterns in stock, thirty more on request."],"fr":["Anni · Couvertures et jetés de laine canadienne | Laine Pierre","Couvertures et jetés de laine tissés à Val-des-Sources, au Québec, sur un métier de 300 cm — sans couture centrale. Trois motifs en stock, trente autres sur demande."]},"edition":{"en":["Anni · limited edition of 50 | Laine Pierre","Fifty Anni throws, woven in Val-des-Sources and sold direct from the mill. $597 CAD plus shipping, Canada only. Three patterns, while they last."],"fr":["Anni · édition limitée de 50 | Laine Pierre","Cinquante jetés Anni, tissés à Val-des-Sources et vendus directement par la filature. 597 $ CA plus livraison, Canada seulement. Trois motifs, jusqu’à épuisement."]},"scarf":{"en":["Anni scarves · Canadian wool, $145 | Laine Pierre","Wool scarves cut from Anni warp ends at Val-des-Sources, Québec. $145 CAD. $25 flat shipping anywhere in Canada."],"fr":["Foulards Anni · laine canadienne, 145 $ | Laine Pierre","Foulards de laine taillés en fin de chaîne Anni à Val-des-Sources. 145 $ CA. Livraison à 25 $ partout au Canada."]},"collaborate":{"en":["Custom woven development and textile R&D | Laine Pierre","Your design woven on a 300 cm digital Jacquard loom in Québec. Editions from 20 units, traceable by breed and farm, plus fibre trials and wool consulting."],"fr":["Développement tissé sur mesure et R-D textile | Laine Pierre","Votre design tissé sur un métier Jacquard numérique de 300 cm au Québec. Éditions à partir de 20 unités, traçables par race et par ferme, essais de fibres et conseil."]},"wool-study":{"en":["The Canadian Wool Study | Laine Pierre","A breed-by-breed study of Canadian wool — spun, woven and finished at one Québec mill to map what each fleece can actually do. Open to farmers Canada-wide."],"fr":["L’Étude sur la laine canadienne | Laine Pierre","Une étude race par race de la laine canadienne — filée, tissée et finie dans une filature québécoise. Ouverte aux éleveur·euse·s partout au Canada."]},"faq-farmers":{"en":["FAQ for farmers | Laine Pierre","What Laine Pierre takes, what comes back, and how a wool sample moves through the mill. Read this before sending a fleece from anywhere in Canada."],"fr":["FAQ pour les éleveur·euse·s | Laine Pierre","Ce que Laine Pierre accepte, ce qui vous revient, et le parcours d’un échantillon de laine dans la filature. À lire avant d’envoyer une toison."]},"faq-wool-study":{"en":["FAQ · The Canadian Wool Study | Laine Pierre","Who is eligible, what to send, what it costs and what you get back from the Canadian Wool Study at Laine Pierre in Val-des-Sources, Québec."],"fr":["FAQ · L’Étude sur la laine canadienne | Laine Pierre","Qui est admissible, quoi envoyer, à quel coût et ce qui vous revient de l’Étude sur la laine canadienne de Laine Pierre, à Val-des-Sources."]},"artist":{"en":["Liz Pead · artist and founder of Laine Pierre","Canadian landscapes built from recycled hockey gear, wool and thread, and drawings stitched onto metal mesh. Work, biography and CV of the mill’s founder."],"fr":["Liz Pead · artiste et fondatrice de Laine Pierre","Des paysages canadiens faits d’équipement de hockey récupéré, de laine et de fil, et des dessins au fil sur treillis métallique. Œuvres, biographie et CV."]},"contact":{"en":["Contact the mill | Laine Pierre","Laine Pierre, 50 rue Doyon, Val-des-Sources QC. Write to info@lainepierre.com or call (418) 655-3796. The weaving floor is open by appointment."],"fr":["Joindre la filature | Laine Pierre","Laine Pierre, 50, rue Doyon, Val-des-Sources (Québec). Écrivez à info@lainepierre.com ou composez le (418) 655-3796. Visites sur rendez-vous."]},"privacy":{"en":["Privacy policy | Laine Pierre","What Laine Pierre collects through this site, why, who sees it, and what you can ask us to do about it. Published under section 8.2 of Quebec’s privacy act."],"fr":["Politique de confidentialité | Laine Pierre","Ce que Laine Pierre recueille par ce site, pourquoi, qui y a accès et ce que vous pouvez demander. Publiée en vertu de l’article 8.2 de la loi québécoise."]}};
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
    var p = (pathname || '/').replace(/index\.html$/, '');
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
