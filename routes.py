# -*- coding: utf-8 -*-
"""Single source of truth for the site's URL space.

Reconstructed Nov 2026 from the deployed bundle after the original working
folder was lost. Values are taken from the live site, not retyped.

The path is authoritative: /anni/ is always English and /fr/anni/ is always
French, whatever a visitor's stored language preference says — which is what
makes the canonical and hreflang tags on each page true. French slugs are
translated rather than mirrored.
"""

SITE = "https://www.lainepierre.com"

# id -> {lang: path}. Trailing slash everywhere; Tiiny appends index.html.
PATHS = {
    "home": {
        "en": "/",
        "fr": "/fr/"
    },
    "anni": {
        "en": "/anni/",
        "fr": "/fr/anni/"
    },
    "edition": {
        "en": "/limited-edition/",
        "fr": "/fr/edition-limitee/"
    },
    "scarf": {
        "en": "/scarves/",
        "fr": "/fr/foulards/"
    },
    "collaborate": {
        "en": "/collaborate/",
        "fr": "/fr/collaborer/"
    },
    "wool-study": {
        "en": "/canadian-wool-study/",
        "fr": "/fr/etude-laine-canadienne/"
    },
    "faq-farmers": {
        "en": "/faq-farmers/",
        "fr": "/fr/faq-eleveurs/"
    },
    "faq-wool-study": {
        "en": "/faq-canadian-wool-study/",
        "fr": "/fr/faq-etude-laine-canadienne/"
    },
    "artist": {
        "en": "/liz-pead/",
        "fr": "/fr/liz-pead/"
    },
    "contact": {
        "en": "/contact/",
        "fr": "/fr/nous-joindre/"
    },
    "privacy": {
        "en": "/privacy/",
        "fr": "/fr/confidentialite/"
    }
}

# The hash routes the site shipped with, kept working as client-side redirects.
LEGACY_HASH = {
    "#/": "home",
    "#/anni": "anni",
    "#/collaborate": "collaborate",
    "#/scarves": "scarf",
    "#/canadian-wool-study": "wool-study",
    "#/faq-farmers": "faq-farmers",
    "#/faq-canadian-wool-study": "faq-wool-study",
    "#/contact": "contact",
    "#/privacy": "privacy"
}

# Written for the SERP: title under ~60 characters, description near 155.
# Third element is the <noscript> blurb.
SEO = {
"home": {
  "en": ("Laine Pierre \u00b7 Centre for Excellence in Textile Innovation",
         "A digital Jacquard wool mill and textile R&D centre in Val-des-Sources, Qu\u00e9bec. 100% Canadian fibre, 100% woman-owned, 100% made in Canada.",
         "Laine Pierre is a centre for excellence in textile innovation in Val-des-Sources, Qu\u00e9bec. Ours is the only 300 cm full-width digital Jacquard loom in production in North America."),
  "fr": ("Laine Pierre \u00b7 Centre d\u2019excellence en innovation textile",
         "Filature de laine \u00e0 Jacquard num\u00e9rique et centre de R-D textile \u00e0 Val-des-Sources, au Qu\u00e9bec. 100 % fibre canadienne, 100 % propri\u00e9t\u00e9 f\u00e9minine, 100 % fabriqu\u00e9 au Canada.",
         "Laine Pierre est un centre d\u2019excellence en innovation textile situ\u00e9 \u00e0 Val-des-Sources, au Qu\u00e9bec. Le n\u00f4tre est le seul m\u00e9tier Jacquard num\u00e9rique de 300 cm pleine largeur en production en Am\u00e9rique du Nord."),
},
"anni": {
  "en": ("Anni \u00b7 Canadian wool blankets and throws | Laine Pierre",
         "Wool blankets and throws woven in Val-des-Sources, Qu\u00e9bec on a 300 cm beam \u2014 a king blanket with no centre seam. Three patterns in stock, thirty more on request.",
         "Wool blankets and throws, woven in Val-des-Sources on a 300 cm beam. Three patterns are held in stock in the throw size; everything else is woven to order."),
  "fr": ("Anni \u00b7 Couvertures et jet\u00e9s de laine canadienne | Laine Pierre",
         "Couvertures et jet\u00e9s de laine tiss\u00e9s \u00e0 Val-des-Sources, au Qu\u00e9bec, sur un m\u00e9tier de 300 cm \u2014 sans couture centrale. Trois motifs en stock, trente autres sur demande.",
         "Des couvertures et des jet\u00e9s de laine, tiss\u00e9s \u00e0 Val-des-Sources sur un m\u00e9tier de 300 cm. Trois motifs sont gard\u00e9s en stock en format jet\u00e9 ; tout le reste est tiss\u00e9 sur commande."),
},
"edition": {
  "en": ("Anni \u00b7 limited edition of 50 | Laine Pierre",
         "Fifty Anni throws, woven in Val-des-Sources and sold direct from the mill. $597 CAD plus shipping, Canada only. Three patterns, while they last.",
         "Fifty Anni throws from the first run, sold direct from the mill at $597 CAD plus shipping, within Canada. Three patterns: Herringbone, Rosepath and Houndstooth."),
  "fr": ("Anni \u00b7 \u00e9dition limit\u00e9e de 50 | Laine Pierre",
         "Cinquante jet\u00e9s Anni, tiss\u00e9s \u00e0 Val-des-Sources et vendus directement par la filature. 597 $ CA plus livraison, Canada seulement. Trois motifs, jusqu\u2019\u00e0 \u00e9puisement.",
         "Cinquante jet\u00e9s Anni de la premi\u00e8re s\u00e9rie, vendus directement par la filature \u00e0 597 $ CA plus livraison, au Canada seulement. Trois motifs : chevron bris\u00e9, Rosepath et pied-de-poule."),
},
"scarf": {
  "en": ("Anni scarves \u00b7 Canadian wool, $145 | Laine Pierre",
         "Wool scarves cut from Anni warp ends at Val-des-Sources, Qu\u00e9bec. $145 CAD. Free hand delivery in Toronto and Montr\u00e9al by 18 December; $25 elsewhere in Canada.",
         "Scarves woven from the same Anni cloth as the throws, cut from warp ends too short for a blanket. $145 CAD, two patterns, within Canada."),
  "fr": ("Foulards Anni \u00b7 laine canadienne, 145 $ | Laine Pierre",
         "Foulards de laine taill\u00e9s en fin de cha\u00eene Anni \u00e0 Val-des-Sources. 145 $ CA. Livraison en main propre \u00e0 Toronto et Montr\u00e9al d\u2019ici le 18 d\u00e9cembre ; 25 $ ailleurs.",
         "Des foulards tiss\u00e9s dans le m\u00eame tissu Anni que les jet\u00e9s, taill\u00e9s en fin de cha\u00eene. 145 $ CA, deux motifs, au Canada."),
},
"collaborate": {
  "en": ("Custom woven development and textile R&D | Laine Pierre",
         "Your design woven on a 300 cm digital Jacquard loom in Qu\u00e9bec. Editions from 20 units, traceable by breed and farm, plus fibre trials and wool consulting.",
         "Custom woven development, textile R&D and wool consulting on production equipment in Val-des-Sources, Qu\u00e9bec. Editions from 20 units, each traceable by breed, farm and mill."),
  "fr": ("D\u00e9veloppement tiss\u00e9 sur mesure et R-D textile | Laine Pierre",
         "Votre design tiss\u00e9 sur un m\u00e9tier Jacquard num\u00e9rique de 300 cm au Qu\u00e9bec. \u00c9ditions \u00e0 partir de 20 unit\u00e9s, tra\u00e7ables par race et par ferme, essais de fibres et conseil.",
         "D\u00e9veloppement tiss\u00e9 sur mesure, R-D textile et conseil en laine sur \u00e9quipement de production \u00e0 Val-des-Sources. \u00c9ditions \u00e0 partir de 20 unit\u00e9s, tra\u00e7ables par race, ferme et filature."),
},
"wool-study": {
  "en": ("The Canadian Wool Study | Laine Pierre",
         "A breed-by-breed study of Canadian wool \u2014 spun, woven and finished at one Qu\u00e9bec mill to map what each fleece can actually do. Open to farmers Canada-wide.",
         "Canada raises over 800,000 sheep and produces 1.6 million kilograms of wool a year, yet almost none of it is spun, woven and finished domestically at premium scale. The Canadian Wool Study maps what that wool can do, breed by breed."),
  "fr": ("L\u2019\u00c9tude sur la laine canadienne | Laine Pierre",
         "Une \u00e9tude race par race de la laine canadienne \u2014 fil\u00e9e, tiss\u00e9e et finie dans une filature qu\u00e9b\u00e9coise. Ouverte aux \u00e9leveur\u00b7euse\u00b7s partout au Canada.",
         "Le Canada \u00e9l\u00e8ve plus de 800 000 moutons et produit 1,6 million de kilogrammes de laine par ann\u00e9e, et pourtant presque rien n\u2019est fil\u00e9, tiss\u00e9 et fini ici \u00e0 l\u2019\u00e9chelle haut de gamme. L\u2019\u00c9tude cartographie cette laine, race par race."),
},
"faq-farmers": {
  "en": ("FAQ for farmers | Laine Pierre",
         "What Laine Pierre takes, what comes back, and how a wool sample moves through the mill. Read this before sending a fleece from anywhere in Canada.",
         "Frequently asked questions for farmers: what we accept, what we do not buy, how a sample moves through the mill, and what comes back to you."),
  "fr": ("FAQ pour les \u00e9leveur\u00b7euse\u00b7s | Laine Pierre",
         "Ce que Laine Pierre accepte, ce qui vous revient, et le parcours d\u2019un \u00e9chantillon de laine dans la filature. \u00c0 lire avant d\u2019envoyer une toison.",
         "Foire aux questions pour les \u00e9leveur\u00b7euse\u00b7s : ce que nous acceptons, ce que nous n\u2019achetons pas, le parcours d\u2019un \u00e9chantillon et ce qui vous revient."),
},
"faq-wool-study": {
  "en": ("FAQ \u00b7 The Canadian Wool Study | Laine Pierre",
         "Who is eligible, what to send, what it costs and what you get back from the Canadian Wool Study at Laine Pierre in Val-des-Sources, Qu\u00e9bec.",
         "Frequently asked questions about the Canadian Wool Study: eligibility, what to send, how a sample moves through the mill, and what you receive back."),
  "fr": ("FAQ \u00b7 L\u2019\u00c9tude sur la laine canadienne | Laine Pierre",
         "Qui est admissible, quoi envoyer, \u00e0 quel co\u00fbt et ce qui vous revient de l\u2019\u00c9tude sur la laine canadienne de Laine Pierre, \u00e0 Val-des-Sources.",
         "Foire aux questions sur l\u2019\u00c9tude sur la laine canadienne : admissibilit\u00e9, quoi envoyer, le parcours d\u2019un \u00e9chantillon et ce qui vous revient."),
},
"artist": {
  "en": ("Liz Pead \u00b7 artist and founder of Laine Pierre",
         "Canadian landscapes built from recycled hockey gear, wool and thread, and drawings stitched onto metal mesh. Work, biography and CV of the mill\u2019s founder.",
         "Liz Pead makes Canadian landscape installations from recycled hockey gear, wool and thread, and stitched drawings on metal mesh. She founded Laine Pierre in Val-des-Sources."),
  "fr": ("Liz Pead \u00b7 artiste et fondatrice de Laine Pierre",
         "Des paysages canadiens faits d\u2019\u00e9quipement de hockey r\u00e9cup\u00e9r\u00e9, de laine et de fil, et des dessins au fil sur treillis m\u00e9tallique. \u0152uvres, biographie et CV.",
         "Liz Pead cr\u00e9e des installations de paysages canadiens \u00e0 partir d\u2019\u00e9quipement de hockey r\u00e9cup\u00e9r\u00e9, de laine et de fil. Elle a fond\u00e9 Laine Pierre \u00e0 Val-des-Sources."),
},
"contact": {
  "en": ("Contact the mill | Laine Pierre",
         "Laine Pierre, 50 rue Doyon, Val-des-Sources QC. Write to info@lainepierre.com or call (418) 655-3796. The weaving floor is open by appointment.",
         "Laine Pierre is one building in Val-des-Sources \u2014 the spinning line, the loom, the finishing lab, and Liz. A note sent here reaches her directly."),
  "fr": ("Joindre la filature | Laine Pierre",
         "Laine Pierre, 50, rue Doyon, Val-des-Sources (Qu\u00e9bec). \u00c9crivez \u00e0 info@lainepierre.com ou composez le (418) 655-3796. Visites sur rendez-vous.",
         "Laine Pierre tient dans un seul b\u00e2timent \u00e0 Val-des-Sources \u2014 la ligne de filage, le m\u00e9tier, le laboratoire de finition et Liz. Un message envoy\u00e9 ici lui parvient directement."),
},
"privacy": {
  "en": ("Privacy policy | Laine Pierre",
         "What Laine Pierre collects through this site, why, who sees it, and what you can ask us to do about it. Published under section 8.2 of Quebec\u2019s privacy act.",
         "This policy explains what we collect through this website, why, who sees it, and what you can ask us to do about it."),
  "fr": ("Politique de confidentialit\u00e9 | Laine Pierre",
         "Ce que Laine Pierre recueille par ce site, pourquoi, qui y a acc\u00e8s et ce que vous pouvez demander. Publi\u00e9e en vertu de l\u2019article 8.2 de la loi qu\u00e9b\u00e9coise.",
         "Cette politique explique ce que nous recueillons par ce site web, pourquoi, qui y a acc\u00e8s et ce que vous pouvez nous demander de faire."),
},
}

PRIORITY = {
    "home": "1.0",
    "anni": "0.9",
    "edition": "0.9",
    "scarf": "0.9",
    "collaborate": "0.9",
    "wool-study": "0.8",
    "faq-farmers": "0.6",
    "faq-wool-study": "0.6",
    "artist": "0.7",
    "contact": "0.7",
    "privacy": "0.3"
}

ORDER = [
    "home",
    "anni",
    "edition",
    "scarf",
    "collaborate",
    "wool-study",
    "faq-farmers",
    "faq-wool-study",
    "artist",
    "contact",
    "privacy"
]

# Link labels for the <noscript> fallback nav.
LABELS = {
    "en": {
        "anni": "Anni · blankets and throws",
        "edition": "Limited edition · 50 throws",
        "scarf": "Scarves · Anni cloth",
        "collaborate": "Collaborate",
        "wool-study": "The Canadian Wool Study",
        "faq-farmers": "FAQ for farmers",
        "faq-wool-study": "FAQ · the study",
        "artist": "Liz Pead \u00b7 artist",
        "contact": "Contact",
        "privacy": "Privacy policy",
        "home": "Overview"
    },
    "fr": {
        "anni": "Anni · couvertures et jetés",
        "edition": "Édition limitée · 50 jetés",
        "scarf": "Foulards · tissu Anni",
        "collaborate": "Collaborer",
        "wool-study": "L’Étude sur la laine canadienne",
        "faq-farmers": "FAQ pour les éleveur·euse·s",
        "faq-wool-study": "FAQ · l’étude",
        "artist": "Liz Pead · artiste",
        "contact": "Nous joindre",
        "privacy": "Politique de confidentialité",
        "home": "Aperçu"
    }
}

NOSCRIPT_NOTE = {
    "en": "This site needs JavaScript to display in full. The essentials are below.",
    "fr": "Ce site a besoin de JavaScript pour s’afficher en entier. L’essentiel se trouve ci-dessous."
}
OTHER_LANG_LABEL = {
    "en": "Français",
    "fr": "English"
}
