(function(){
/* global React */
const {
  useState,
  useEffect
} = React;
const {
  Nav,
  Footer
} = window.LPShared;
const {
  Home
} = window.LPHome;
const {
  Collaborate
} = window.LPCollaborate;
const {
  WoolStudy
} = window.LPWoolStudy;
const {
  FaqFarmers,
  FaqWoolStudy
} = window.LPFaq;
const {
  Anni
} = window.LPAnni;
const {
  Shop
} = window.LPShop;
const {
  Scarf
} = window.LPScarf;
const {
  Artist
} = window.LPArtist;
const {
  Privacy
} = window.LPPolicy;
const {
  Contact
} = window.LPContact;
const CONTENT = window.LPContent;
const {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakSlider,
  TweakColor
} = window;
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "seriesNameSize": 40,
  "brandBlue": "#1F3A6B"
} /*EDITMODE-END*/;
const RT = window.LPRouter;

/* Every page is now a real URL with its own file, and the two languages have
   separate URL spaces. The path decides the route and the language, so a
   visitor can send /fr/anni/ to someone and be sure of what they will see.

   Links that shipped as #/anni are rewritten to /anni/ on arrival, once, so
   the ones already sitting in inboxes and in Google's index still land. */
function bootRoute() {
  const h = window.location.hash;
  const legacy = RT.LEGACY[h] || RT.LEGACY[h.replace(/#[^#/][^#]*$/, '')];
  if (legacy) {
    const anchor = (h.match(/#([^#/][^#]*)$/) || [])[1];
    const lang = RT.resolve(window.location.pathname).lang;
    window.history.replaceState(null, '', RT.href(legacy, lang, anchor));
    return {
      route: legacy,
      lang: lang
    };
  }
  return RT.resolve(window.location.pathname);
}
const BOOT = bootRoute();
function BackToTop({
  label
}) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("button", {
    id: "lp-top",
    "data-show": show ? '1' : '0',
    "aria-label": label,
    onClick: () => window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    })
  }, "\u2191");
}
function App() {
  const [route, setRoute] = useState(BOOT.route);
  const [lang, setLangState] = useState(BOOT.lang);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const c = CONTENT[lang];
  const go = (r, anchor) => {
    setRoute(r);
    window.history.pushState(null, '', RT.href(r, lang, anchor));
    if (!anchor) {
      window.scrollTo(0, 0);
      return;
    }
    // the target section may not exist until the new route has painted
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({
        block: 'start'
      });else window.scrollTo(0, 0);
    }));
  };
  /* The language lives in the URL, so switching is a navigation to the same
     page in the other language space — not a swap of the copy under a URL that
     still claims to be English. Any in-page anchor carries over unchanged. */
  const setLang = l => {
    if (l === lang) return;
    setLangState(l);
    try {
      localStorage.setItem('lp_lang', l);
    } catch (e) {/* private mode */}
    window.history.pushState(null, '', RT.href(route, l) + window.location.hash);
  };

  /* A page opened straight at /anni/#anni-samples, or arriving from an old
     #/anni#anni-samples link, has to wait for React to paint the section
     before it can scroll to it. Three frames is enough; give up after that
     rather than fighting a hash that names nothing. */
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '');
    if (!id) return undefined;
    let tries = 0;
    let raf = 0;
    const tick = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          block: 'start'
        });
        return;
      }
      if (++tries < 4) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  /* Back and forward are real history entries now. */
  useEffect(() => {
    const onPop = () => {
      const r = RT.resolve(window.location.pathname);
      setRoute(r.route);
      setLangState(r.lang);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  /* The bundle replaces the whole document on boot, which throws away the head
     the server sent. A crawler that runs the page reads what is left, so the
     title, description, canonical and hreflang are written back here — and
     kept correct through every client-side move. */
  useEffect(() => {
    RT.applyHead(route, lang);
  }, [route, lang]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-page)',
      minHeight: '100vh',
      '--lp-selvedge-indigo': t.brandBlue
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "lp-skip",
    href: "#lp-main",
    onClick: e => {
      e.preventDefault();
      const m = document.getElementById('lp-main');
      if (m) {
        m.setAttribute('tabindex', '-1');
        m.focus();
        m.scrollIntoView();
      }
    }
  }, c.common.skipToContent || 'Skip to content'), /*#__PURE__*/React.createElement(Nav, {
    route: route,
    go: go,
    c: c,
    lang: lang,
    setLang: setLang
  }), /*#__PURE__*/React.createElement("main", {
    id: "lp-main",
    key: lang
  }, route === 'home' && /*#__PURE__*/React.createElement(Home, {
    c: c,
    go: go,
    t: t
  }), route === 'anni' && /*#__PURE__*/React.createElement(Anni, {
    c: c,
    go: go
  }), route === 'edition' && /*#__PURE__*/React.createElement(Shop, {
    c: c,
    go: go
  }), route === 'scarf' && /*#__PURE__*/React.createElement(Scarf, {
    c: c,
    go: go
  }), route === 'artist' && /*#__PURE__*/React.createElement(Artist, {
    c: c,
    go: go
  }), route === 'collaborate' && /*#__PURE__*/React.createElement(Collaborate, {
    c: c,
    go: go
  }), route === 'wool-study' && /*#__PURE__*/React.createElement(WoolStudy, {
    c: c,
    go: go
  }), route === 'faq-farmers' && /*#__PURE__*/React.createElement(FaqFarmers, {
    c: c,
    go: go
  }), route === 'faq-wool-study' && /*#__PURE__*/React.createElement(FaqWoolStudy, {
    c: c,
    go: go
  }), route === 'contact' && /*#__PURE__*/React.createElement(Contact, {
    c: c,
    go: go
  }), route === 'privacy' && /*#__PURE__*/React.createElement(Privacy, {
    c: c
  })), /*#__PURE__*/React.createElement(Footer, {
    c: c,
    go: go,
    lang: lang
  }), /*#__PURE__*/React.createElement(BackToTop, {
    label: c.common.backToTop || 'Top'
  }), /*#__PURE__*/React.createElement(TweaksPanel, null, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Series One"
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Name size",
    value: t.seriesNameSize,
    min: 26,
    max: 64,
    unit: "px",
    onChange: v => setTweak('seriesNameSize', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Brand"
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Brand blue",
    value: t.brandBlue,
    options: ['#1F3A6B', '#2C4F8F', '#14203C'],
    onChange: v => setTweak('brandBlue', v)
  })));
}
window.LPApp = {
  App
};
})();