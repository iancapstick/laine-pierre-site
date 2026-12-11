(function(){
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  useState,
  useEffect,
  useRef
} = React;
const {
  Section,
  H2,
  Body,
  Field,
  Confirmation
} = window.LPShared;
const AN = window.LainePierreDesignSystem_d08fe4;
const {
  Button,
  Eyebrow,
  LotTag,
  SpecRow
} = AN;
const labelCss = {
  fontFamily: 'var(--font-mono)',
  fontSize: '11px',
  letterSpacing: 'var(--tr-label)',
  textTransform: 'uppercase',
  color: 'var(--text-muted)'
};

/* ---------- responsive picture ----------
   Variants live beside the original in img/anni/r/. The original stays as the
   src so anything that ignores srcset still gets a working image. */
function Pic({
  src,
  widths,
  sizes,
  alt,
  width,
  height,
  className,
  ...rest
}) {
  const base = src.replace(/^.*\//, '').replace(/\.jpg$/, '');
  const set = ext => widths.map(w => `/img/anni/r/${base}-${w}.${ext} ${w}w`).join(', ');
  return /*#__PURE__*/React.createElement("picture", null, /*#__PURE__*/React.createElement("source", {
    type: "image/avif",
    sizes: sizes,
    srcSet: set('avif')
  }), /*#__PURE__*/React.createElement("source", {
    type: "image/webp",
    sizes: sizes,
    srcSet: set('webp')
  }), /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    sizes: sizes,
    srcSet: set('jpg'),
    alt: alt,
    width: width,
    height: height,
    className: className
  }, rest)));
}

/* ---------- lightbox ---------- */
function Lightbox({
  shots,
  index,
  setIndex,
  onClose,
  hint
}) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  const step = d => setIndex((index + d + shots.length) % shots.length);
  useEffect(() => {
    /* focus used to leave the dialog on 12 of 14 tabs, and never came back
       to the thumbnail that opened it. */
    const opener = document.activeElement;
    if (closeRef.current) closeRef.current.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const outside = [...document.body.children].filter(el => !el.contains(boxRef.current));
    outside.forEach(el => el.setAttribute('inert', ''));
    const onKey = e => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key !== 'Tab') return;
      const box = boxRef.current;
      if (!box) return;
      const f = [...box.querySelectorAll('button')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const a = f[0],
        z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      outside.forEach(el => el.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
      if (opener && opener.focus) opener.focus();
    };
  }, []);
  const s = shots[index];
  return /*#__PURE__*/React.createElement("div", {
    className: "lp-lb",
    ref: boxRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": s.alt,
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: closeRef,
    className: "lp-lb-x",
    onClick: onClose,
    "aria-label": hint.close
  }, "\xD7"), /*#__PURE__*/React.createElement("button", {
    className: "lp-lb-nav lp-lb-prev",
    onClick: () => step(-1),
    "aria-label": hint.prev
  }, "\u2039"), /*#__PURE__*/React.createElement("figure", {
    className: "lp-lb-fig"
  }, /*#__PURE__*/React.createElement("img", {
    src: s.src,
    alt: s.alt,
    decoding: "async"
  }), /*#__PURE__*/React.createElement("figcaption", null, /*#__PURE__*/React.createElement("span", {
    className: "lp-lb-count"
  }, index + 1, " / ", shots.length))), /*#__PURE__*/React.createElement("button", {
    className: "lp-lb-nav lp-lb-next",
    onClick: () => step(1),
    "aria-label": hint.next
  }, "\u203A"));
}

/* ---------- one pattern: lead shot + a full-width strip that never leaves a hole ---------- */
function PatternBlock({
  p,
  i,
  onOpen
}) {
  const all = [{
    src: p.lead,
    alt: p.leadAlt
  }].concat(p.shots);
  return /*#__PURE__*/React.createElement("article", {
    className: 'lp-pattern-block' + (i % 2 ? ' lp-pattern-alt' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-pattern"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "lp-shot lp-shot-lead",
    onClick: () => onOpen(all, 0),
    "aria-label": p.leadAlt
  }, /*#__PURE__*/React.createElement(Pic, {
    src: p.lead,
    widths: [400, 800, 1500],
    sizes: "(max-width: 860px) 90vw, 40vw",
    alt: p.leadAlt,
    width: "1500",
    height: "1125",
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lp-pattern-meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-pattern-index"
  }, /*#__PURE__*/React.createElement("span", null, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/React.createElement("h3", {
    className: "lp-pattern-name"
  }, p.name), /*#__PURE__*/React.createElement(Body, {
    style: {
      fontSize: '17px',
      maxWidth: '38ch'
    }
  }, p.character))), /*#__PURE__*/React.createElement("div", {
    className: "lp-strip",
    role: "group",
    "aria-label": p.name,
    style: {
      gridTemplateColumns: 'repeat(' + p.shots.length + ', minmax(0, 1fr))'
    },
    onKeyDown: e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const btns = [...e.currentTarget.querySelectorAll('button')];
      const at = btns.indexOf(document.activeElement);
      if (at < 0) return;
      e.preventDefault();
      const next = btns[(at + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length];
      btns.forEach(b => {
        b.tabIndex = -1;
      });
      next.tabIndex = 0;
      next.focus();
    }
  }, p.shots.map((sh, j) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: sh.src,
    className: "lp-shot",
    tabIndex: j === 0 ? 0 : -1,
    onClick: () => onOpen(all, j + 1),
    "aria-label": sh.alt
  }, /*#__PURE__*/React.createElement(Pic, {
    src: sh.src,
    widths: [320, 640, 1200],
    sizes: "(max-width: 860px) 65vw, 15vw",
    alt: sh.alt,
    width: "1200",
    height: "900",
    loading: "lazy",
    decoding: "async"
  })))));
}

/* ---------- a plain two-column spec table ---------- */
function Rows({
  rows,
  onDark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '26px'
    }
  }, rows.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "lp-split",
    style: {
      display: 'grid',
      gridTemplateColumns: '0.32fr 1fr',
      gap: '22px',
      padding: '14px 0',
      borderTop: i === 0 ? 'none' : onDark ? '1px solid rgba(242,239,232,0.16)' : 'var(--bd-hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...labelCss,
      color: onDark ? 'var(--text-on-dark-muted)' : 'var(--text-muted)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '16px',
      lineHeight: 1.5,
      color: onDark ? 'var(--text-on-dark)' : 'var(--text-body)'
    }
  }, v))));
}

/* ---------- sample / call form ---------- */
/* The four routes ask for the same name, email, company, channel and project;
   they differ by one or two fields. A tab strip advertised four forms that do
   not exist, and wrapped at 320px. One select, four states, same submit. */
const ASKS = ['sample', 'panel', 'visit', 'spec'];
function SampleForm({
  t,
  c,
  tab,
  setTab
}) {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState(false);
  const f = t.form;
  const confirmFor = {
    sample: f.confirmSample,
    panel: f.confirmPanel,
    visit: f.confirmVisit,
    spec: f.confirmSpec
  };
  if (sent) return /*#__PURE__*/React.createElement(Confirmation, {
    title: f.confirmTitle,
    body: confirmFor[tab] || f.confirmVisit
  });
  const submit = e => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const subjectFor = {
      sample: 'Anni — swatch request',
      panel: 'Anni — third-scale sample request',
      visit: 'Anni — viewing request',
      spec: 'Anni — price and spec sheet request'
    };
    data.append('_subject', subjectFor[tab] || 'Anni — enquiry');
    setErr(false);
    fetch((window.LP_ENDPOINTS || {}).FORMSPREE_ANNI || '', {
      method: 'POST',
      body: data,
      headers: {
        Accept: 'application/json'
      }
    }).then(r => {
      if (!r || !r.ok) throw new Error('rejected');
      setSent(true);
    }).catch(() => setErr(true));
  };
  const ships = tab === 'sample' || tab === 'panel';
  return /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      background: 'var(--surface-card)',
      border: 'var(--bd-hairline)',
      padding: '28px 26px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: 'var(--bd-hairline)',
      paddingBottom: '22px',
      marginBottom: '22px'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: f.ask,
    name: "request",
    type: "select",
    options: f.asks,
    selectLabel: null,
    required: true,
    value: f.asks[ASKS.indexOf(tab)],
    onChange: e => setTab(ASKS[f.asks.indexOf(e.target.value)] || 'sample')
  })), /*#__PURE__*/React.createElement("div", {
    className: "lp-grid-form",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: f.name,
    name: "name",
    required: true,
    autoComplete: "name"
  }), /*#__PURE__*/React.createElement(Field, {
    label: f.email,
    name: "email",
    type: "email",
    required: true,
    help: f.emailHelp
  }), /*#__PURE__*/React.createElement(Field, {
    label: f.company,
    name: "company",
    required: true,
    autoComplete: "organization"
  }), /*#__PURE__*/React.createElement(Field, {
    label: f.channel,
    name: "channel",
    type: "select",
    options: f.channels,
    selectLabel: c.common.select
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: f.project,
    name: "project",
    type: "textarea",
    rows: 3,
    help: f.projectHelp,
    required: true
  }), /*#__PURE__*/React.createElement(Field, {
    label: f.want,
    name: "patterns",
    type: "select",
    options: f.wants,
    selectLabel: c.common.select
  }), ships && /*#__PURE__*/React.createElement(Field, {
    label: f.address,
    name: "address",
    autoComplete: "street-address",
    type: "textarea",
    rows: 2,
    help: f.addressHelp,
    required: true
  }), tab === 'visit' && /*#__PURE__*/React.createElement(Field, {
    label: f.meet,
    name: "meet",
    type: "select",
    options: f.meets,
    selectLabel: c.common.select,
    required: true
  }), tab === 'visit' && /*#__PURE__*/React.createElement(Field, {
    label: f.when,
    name: "when",
    help: f.whenHelp
  }), tab === 'panel' && /*#__PURE__*/React.createElement("p", {
    style: {
      ...labelCss,
      textTransform: 'none',
      lineHeight: 1.5
    }
  }, f.depositNote)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '18px',
      flexWrap: 'wrap',
      marginTop: '22px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    as: "button"
  }, {
    sample: f.ctaSample,
    panel: f.ctaPanel,
    visit: f.ctaVisit,
    spec: f.ctaSpec
  }[tab] || f.ctaSpec), /*#__PURE__*/React.createElement("span", {
    style: {
      ...labelCss,
      textTransform: 'none'
    }
  }, f.required), err && /*#__PURE__*/React.createElement("span", {
    role: "alert",
    style: {
      ...labelCss,
      textTransform: 'none',
      color: 'var(--lp-selvedge-indigo)'
    }
  }, f.failed)));
}

/* ---------- page ---------- */
function Anni({
  c,
  go
}) {
  const [formTab, setFormTab] = useState('sample');
  const jumpToForm = which => {
    setFormTab(which);
    const el = document.getElementById('anni-samples');
    if (el) el.scrollIntoView({
      block: 'start'
    });
  };
  const jumpToSee = () => {
    const el = document.getElementById('anni-see');
    if (el) el.scrollIntoView({
      block: 'start'
    });
  };
  const t = c.anni;
  const [lb, setLb] = useState(null);
  const strip = s => String(s || '').replace(/[\u2190\u2192]/g, '').trim();
  const hint = {
    open: t.galleryHint,
    close: strip(c.nav.close),
    prev: strip(c.common.back),
    next: strip(c.common.next)
  };
  const open = (shots, index) => setLb({
    shots,
    index
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("figure", {
    className: "lp-anni-hero"
  }, /*#__PURE__*/React.createElement(Pic, {
    src: t.hero,
    widths: [640, 1200, 2200],
    sizes: "100vw",
    alt: t.heroAlt,
    width: "2200",
    height: "920",
    decoding: "async",
    fetchpriority: "high"
  })), /*#__PURE__*/React.createElement(Section, {
    pad: 72
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-anni-intro"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    rule: true
  }, t.eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "lp-h1",
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: '64px',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      margin: '22px 0 0'
    }
  }, t.h1)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Body, {
    style: {
      fontSize: '20px',
      maxWidth: '46ch'
    }
  }, t.standfirst), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      margin: '24px 0 28px'
    }
  }, t.badges.map(b => /*#__PURE__*/React.createElement(LotTag, {
    key: b,
    value: b,
    tone: "indigo"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: jumpToSee
  }, t.heroCta), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => jumpToForm('spec')
  }, t.heroCta2))))), /*#__PURE__*/React.createElement(Section, {
    pad: 64,
    style: {
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    rule: true
  }, t.provLabel), /*#__PURE__*/React.createElement(Rows, {
    rows: t.prov
  })), /*#__PURE__*/React.createElement(Section, {
    dark: true,
    pad: 80
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-split",
    style: {
      display: 'grid',
      gridTemplateColumns: '0.42fr 1fr',
      gap: '56px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    onDark: true,
    index: "01.",
    rule: true
  }, t.storyLabel), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }
  }, t.story.map((p, i) => /*#__PURE__*/React.createElement(Body, {
    key: i,
    style: {
      color: i === 0 ? 'var(--text-on-dark)' : 'var(--text-on-dark-muted)',
      fontSize: i === 0 ? '22px' : '17px',
      lineHeight: i === 0 ? 1.5 : 1.6
    }
  }, p))))), /*#__PURE__*/React.createElement(Section, {
    id: "anni-patterns",
    pad: 80
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    index: "02.",
    rule: true
  }, t.patternsLabel), /*#__PURE__*/React.createElement(H2, {
    style: {
      fontSize: '34px',
      margin: '22px 0 0',
      maxWidth: '24ch'
    }
  }, t.patternsIntro), /*#__PURE__*/React.createElement("div", {
    className: "lp-patterns"
  }, t.patterns.map((p, i) => /*#__PURE__*/React.createElement(PatternBlock, {
    key: p.id,
    p: p,
    i: i,
    onOpen: open
  }))), /*#__PURE__*/React.createElement("div", {
    className: "lp-also"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lp-also-label"
  }, t.patternsNoteLabel), /*#__PURE__*/React.createElement(Body, {
    style: {
      fontSize: '19px',
      maxWidth: '54ch'
    }
  }, t.patternsNote))), /*#__PURE__*/React.createElement(Section, {
    style: {
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-grid-2",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '56px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    index: "03.",
    rule: true
  }, t.clothLabel), /*#__PURE__*/React.createElement(Rows, {
    rows: t.cloth
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    index: "04.",
    rule: true
  }, t.sizesLabel), /*#__PURE__*/React.createElement(Rows, {
    rows: t.sizes
  }), /*#__PURE__*/React.createElement(Body, {
    style: {
      fontSize: '15px',
      color: 'var(--text-muted)',
      marginTop: '18px'
    }
  }, t.sizesNote)))), /*#__PURE__*/React.createElement(Section, {
    indigo: true,
    pad: 80
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    onDark: true,
    index: "05.",
    rule: true
  }, t.orderLabel), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '760px'
    }
  }, /*#__PURE__*/React.createElement(Rows, {
    rows: t.ordering,
    onDark: true
  }))), /*#__PURE__*/React.createElement(Section, {
    id: "anni-see",
    pad: 80
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    index: "\u2192",
    rule: true
  }, t.seeLabel), /*#__PURE__*/React.createElement(H2, {
    style: {
      fontSize: '34px',
      margin: '22px 0 16px',
      maxWidth: '20ch'
    }
  }, t.seeH2), /*#__PURE__*/React.createElement(Body, {
    style: {
      maxWidth: '62ch'
    }
  }, t.seeIntro), /*#__PURE__*/React.createElement("ul", {
    className: "lp-ways"
  }, t.see.map(w => /*#__PURE__*/React.createElement("li", {
    key: w.id
  }, /*#__PURE__*/React.createElement("span", {
    className: "lp-way-tag"
  }, w.tag), /*#__PURE__*/React.createElement("h3", {
    className: "lp-way-h"
  }, w.h), /*#__PURE__*/React.createElement("p", {
    className: "lp-way-b"
  }, w.b), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    onClick: () => jumpToForm(w.id)
  }, w.cta))))), /*#__PURE__*/React.createElement(Section, {
    id: "anni-samples",
    style: {
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-split",
    style: {
      display: 'grid',
      gridTemplateColumns: '0.8fr 1.2fr',
      gap: '56px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    rule: true
  }, t.formLabel), /*#__PURE__*/React.createElement(H2, {
    style: {
      fontSize: '34px',
      margin: '22px 0 18px'
    }
  }, t.formH2), /*#__PURE__*/React.createElement(Body, {
    style: {
      fontSize: '16px',
      color: 'var(--text-body)'
    }
  }, t.sampleTerms)), /*#__PURE__*/React.createElement(SampleForm, {
    t: t,
    c: c,
    tab: formTab,
    setTab: setFormTab
  }))), lb && /*#__PURE__*/React.createElement(Lightbox, {
    shots: lb.shots,
    index: lb.index,
    hint: hint,
    setIndex: n => setLb({
      shots: lb.shots,
      index: n
    }),
    onClose: () => setLb(null)
  }));
}
window.LPAnni = {
  Anni,
  Lightbox,
  Pic
};
})();