(function(){
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const LP = window.LainePierreDesignSystem_d08fe4;
const {
  Button,
  Wordmark,
  PunchGrid,
  Eyebrow,
  LotTag,
  SpecRow,
  PullQuote
} = LP;
const {
  useState,
  useEffect,
  useRef
} = React;
const MAXW = 1080;
const PAGE = 'var(--surface-page)';
const INK = 'var(--surface-ink)';

/* ---------- layout ---------- */
function Section({
  children,
  dark,
  indigo,
  style,
  pad = 96,
  id
}) {
  const bg = indigo ? 'var(--surface-indigo)' : dark ? INK : PAGE;
  const fg = dark || indigo ? 'var(--text-on-dark)' : 'var(--text-strong)';
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    className: "lp-sec",
    style: {
      background: bg,
      color: fg,
      padding: pad + 'px 40px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: MAXW,
      margin: '0 auto'
    }
  }, children));
}
function H2({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("h2", {
    className: "lp-h2",
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: '40px',
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      margin: 0,
      textWrap: 'balance',
      ...style
    }
  }, children);
}
function Body({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '18px',
      lineHeight: 1.6,
      color: 'inherit',
      margin: 0,
      maxWidth: '64ch',
      ...style
    }
  }, children);
}

/* ---------- nav ---------- */
/* Audience-led: three dropdown groups + a standing Contact link.
   Desktop opens on hover or click; mobile collapses to a full-screen accordion. */
const RT = window.LPRouter;
/* The two FAQs live in the Farmers dropdown; the footer keeps only
   the two links every visitor may need from any page. */
const FOOTER_LINKS = [['edition', 'edition'], ['contact', 'contact'], ['privacy', 'privacy']];
/* Kept for anything still importing the old flat route list. */
const ROUTES = [['home', 'overview'], ['anni', 'anni'], ['collaborate', 'collaborate'], ['wool-study', 'woolStudy']];

/* Real URLs, in the language the visitor is reading. Every nav item is now a
   link a crawler can follow and a visitor can copy, middle-click or bookmark;
   the click handler only takes over to avoid the round trip. */
const href = (id, lang, anchor) => RT.href(id, lang, anchor);
const navLink = {
  fontFamily: 'var(--font-stamp)',
  fontWeight: 700,
  fontSize: '11.5px',
  letterSpacing: 'var(--tr-label)',
  textTransform: 'uppercase',
  cursor: 'pointer',
  background: 'transparent',
  border: 'none',
  padding: 0,
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  minHeight: '44px',
  paddingBottom: '3px',
  whiteSpace: 'nowrap',
  borderBottom: '3px solid transparent'
};
function Caret({
  open
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "6",
    viewBox: "0 0 9 6",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform 140ms var(--ease-mill)'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l3.5 3.5L8 1",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }));
}
function LangToggle({
  lang,
  setLang
}) {
  const opt = (code, val) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setLang(val),
    "aria-pressed": lang === val,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: '13px',
      letterSpacing: 'var(--tr-data)',
      cursor: 'pointer',
      background: 'transparent',
      border: 'none',
      padding: '0 10px',
      minHeight: '44px',
      minWidth: '44px',
      color: lang === val ? 'var(--text-accent)' : 'var(--text-muted)',
      fontWeight: lang === val ? 600 : 400
    }
  }, code);
  return /*#__PURE__*/React.createElement("div", {
    className: "lp-lang",
    style: {
      display: 'flex',
      alignItems: 'center',
      border: 'var(--bd-hairline)',
      padding: '3px 4px',
      flexShrink: 0
    }
  }, opt('EN', 'en'), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: 'var(--text-muted)'
    }
  }, "/"), opt('FR', 'fr'));
}
function Dropdown({
  group,
  route,
  go,
  open,
  setOpen,
  lang
}) {
  const btnRef = useRef(null);
  const itemsRef = useRef([]);
  const enterT = useRef(null);
  const leaveT = useRef(null);
  const isOpen = open === group.key;
  /* Contact carries its own top-level link; don't mark two things current for it. */
  const active = group.items.some(it => it.id === route && it.id !== 'contact');
  const clearTimers = () => {
    clearTimeout(enterT.current);
    clearTimeout(leaveT.current);
  };
  useEffect(() => clearTimers, []);
  const focusItem = i => {
    const els = itemsRef.current.filter(Boolean);
    if (!els.length) return;
    els[(i % els.length + els.length) % els.length].focus();
  };
  const close = refocus => {
    setOpen(null);
    if (refocus && btnRef.current) btnRef.current.focus();
  };
  const onBtnKey = e => {
    if (e.key === 'Escape') {
      close(true);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(group.key);
      window.setTimeout(() => focusItem(e.key === 'ArrowDown' ? 0 : -1), 0);
    }
  };
  const onItemKey = (e, i) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusItem(i + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusItem(i - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusItem(-1);
    } else if (e.key === 'Tab' && !e.shiftKey && i === group.items.length - 1) setOpen(null);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    },
    onMouseEnter: () => {
      clearTimers();
      enterT.current = window.setTimeout(() => setOpen(group.key), 120);
    },
    onMouseLeave: () => {
      clearTimers();
      leaveT.current = window.setTimeout(() => setOpen(o => o === group.key ? null : o), 180);
    },
    onBlur: e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(o => o === group.key ? null : o);
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: btnRef,
    type: "button",
    "aria-expanded": isOpen,
    "aria-haspopup": "true",
    onClick: () => setOpen(isOpen ? null : group.key),
    onKeyDown: onBtnKey,
    style: {
      ...navLink,
      color: active || isOpen ? 'var(--text-accent)' : 'var(--text-muted)',
      borderBottomColor: active ? 'var(--lp-marigold)' : 'transparent'
    }
  }, group.label, /*#__PURE__*/React.createElement(Caret, {
    open: isOpen
  })), /*#__PURE__*/React.createElement("ul", {
    className: "lp-dd",
    role: "menu",
    "aria-label": group.label,
    hidden: !isOpen
  }, group.items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: it.label,
    role: "none"
  }, /*#__PURE__*/React.createElement("a", {
    role: "menuitem",
    ref: el => {
      itemsRef.current[i] = el;
    },
    href: href(it.id, lang, it.anchor),
    onClick: e => {
      e.preventDefault();
      setOpen(null);
      go(it.id, it.anchor);
    },
    onKeyDown: e => onItemKey(e, i)
  }, /*#__PURE__*/React.createElement("span", {
    className: "lp-dd-l"
  }, it.label), /*#__PURE__*/React.createElement("span", {
    className: "lp-dd-n"
  }, it.note))))));
}
function MobileMenu({
  c,
  route,
  go,
  onClose,
  lang
}) {
  const [section, setSection] = useState(c.nav.groups[0].key);
  const boxRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    /* aria-modal alone does not stop Tab: 8 of 18 stops landed on the page
       behind the dialog. Take the rest of the page out of the tab order. */
    const outside = [...document.body.children].filter(el => !el.contains(boxRef.current));
    outside.forEach(el => el.setAttribute('inert', ''));
    const focusables = () => {
      const box = boxRef.current;
      return box ? [...box.querySelectorAll('a[href],button,select,[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null) : [];
    };
    const first = focusables()[0];
    if (first) first.focus();
    const onKey = e => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const f = focusables();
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
    };
  }, []);
  const t = c.contact;
  return /*#__PURE__*/React.createElement("div", {
    className: "lp-menu",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": c.nav.menu,
    ref: boxRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-menu-inner"
  }, c.nav.groups.map(g => {
    const open = section === g.key;
    return /*#__PURE__*/React.createElement("div", {
      key: g.key,
      className: "lp-menu-sec"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-expanded": open,
      onClick: () => setSection(open ? null : g.key)
    }, /*#__PURE__*/React.createElement("span", null, g.label), /*#__PURE__*/React.createElement(Caret, {
      open: open
    })), open && /*#__PURE__*/React.createElement("ul", null, g.items.map(it => /*#__PURE__*/React.createElement("li", {
      key: it.label
    }, /*#__PURE__*/React.createElement("a", {
      href: href(it.id, lang, it.anchor),
      onClick: e => {
        e.preventDefault();
        onClose();
        go(it.id, it.anchor);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "lp-dd-l"
    }, it.label), /*#__PURE__*/React.createElement("span", {
      className: "lp-dd-n"
    }, it.note))))));
  }), /*#__PURE__*/React.createElement("div", {
    className: "lp-menu-sec lp-menu-flat"
  }, /*#__PURE__*/React.createElement("a", {
    href: href('contact', lang),
    "aria-current": route === 'contact' ? 'page' : undefined,
    onClick: e => {
      e.preventDefault();
      onClose();
      go('contact');
    }
  }, c.nav.contact)), /*#__PURE__*/React.createElement("div", {
    className: "lp-menu-foot"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "primary",
    onClick: () => {
      onClose();
      go('anni', 'anni-see');
    }
  }, c.nav.cta), /*#__PURE__*/React.createElement("div", {
    className: "lp-menu-reach"
  }, /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + c.footer.email
  }, c.footer.email), /*#__PURE__*/React.createElement("a", {
    href: 'tel:+1' + t.direct[1].v.replace(/\D/g, '')
  }, t.direct[1].v), /*#__PURE__*/React.createElement("span", null, c.footer.address)))));
}
function Nav({
  route,
  go,
  c,
  lang,
  setLang
}) {
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);
  const burgerRef = useRef(null);
  useEffect(() => {
    setOpen(null);
    setMenu(false);
  }, [route]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => {
      if (e.key === 'Escape') setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 40,
      background: 'rgba(242,239,232,0.94)',
      backdropFilter: 'blur(8px)',
      borderBottom: 'var(--bd-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-nav",
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '14px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '20px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href('home', lang),
    "aria-label": "Laine Pierre home",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      cursor: 'pointer',
      textDecoration: 'none',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: "sm",
    lockup: true,
    subline: c.home.eyebrow
  })), /*#__PURE__*/React.createElement("nav", {
    className: "lp-nav-desktop",
    "aria-label": c.nav.menu,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '22px'
    }
  }, c.nav.groups.map(g => /*#__PURE__*/React.createElement(Dropdown, {
    key: g.key,
    group: g,
    route: route,
    go: go,
    open: open,
    setOpen: setOpen,
    lang: lang
  })), /*#__PURE__*/React.createElement("a", {
    href: href('contact', lang),
    "aria-current": route === 'contact' ? 'page' : undefined,
    onClick: e => {
      e.preventDefault();
      go('contact');
    },
    style: {
      ...navLink,
      color: route === 'contact' ? 'var(--text-accent)' : 'var(--text-muted)',
      borderBottomColor: route === 'contact' ? 'var(--lp-marigold)' : 'transparent'
    }
  }, c.nav.contact), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginLeft: '2px'
    }
  }, /*#__PURE__*/React.createElement(LangToggle, {
    lang: lang,
    setLang: setLang
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    onClick: () => go('anni', 'anni-see')
  }, c.nav.cta))), /*#__PURE__*/React.createElement("div", {
    className: "lp-nav-mobile",
    style: {
      display: 'none',
      alignItems: 'center',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement(LangToggle, {
    lang: lang,
    setLang: setLang
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "lp-burger",
    ref: burgerRef,
    "aria-expanded": menu,
    "aria-label": menu ? c.nav.close : c.nav.menu,
    onClick: () => setMenu(!menu)
  }, /*#__PURE__*/React.createElement("span", {
    "data-x": menu ? '1' : '0'
  }), /*#__PURE__*/React.createElement("span", {
    "data-x": menu ? '1' : '0'
  }), /*#__PURE__*/React.createElement("span", {
    "data-x": menu ? '1' : '0'
  })))), menu && /*#__PURE__*/React.createElement(MobileMenu, {
    c: c,
    route: route,
    go: go,
    lang: lang,
    onClose: () => {
      setMenu(false);
      if (burgerRef.current) burgerRef.current.focus();
    }
  }));
}

/* inline so the footer costs no extra request and the marks inherit currentColor */
const SOCIAL_ICONS = {
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.8 5.7a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z',
  /* generic writing mark — deliberately not the Substack logo */
  writing: 'M5 3h14a1 1 0 0 1 1 1v17l-4-2.6L12 21l-4-2.6L4 21V4a1 1 0 0 1 1-1Zm2 4h10v2H7V7Zm0 4h10v2H7v-2Zm0 4h7v2H7v-2Z',
  linkedin: 'M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM2.8 9.2h3.4V21H2.8V9.2Zm6 0h3.3v1.6h.05c.46-.83 1.58-1.7 3.25-1.7 3.48 0 4.12 2.2 4.12 5.07V21h-3.44v-5.2c0-1.24-.02-2.84-1.77-2.84-1.78 0-2.05 1.35-2.05 2.75V21H8.8V9.2Z'
};
function SocialIcon({
  id
}) {
  const d = SOCIAL_ICONS[id];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "17",
    height: "17",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "currentColor"
  }));
}

/* ---------- footer ---------- */
/* Four bands of information, each with its own visible label, so the
   footer reads as a set of answers rather than one ragged column.
   The labels are <p>, not headings: the page outline stays clean and
   each column still gets an accessible name via aria-labelledby. */
function FooterCol({
  id,
  label,
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "lp-f-col",
    "aria-labelledby": id
  }, /*#__PURE__*/React.createElement("p", {
    className: "lp-f-head",
    id: id
  }, label), children);
}
function Footer({
  c,
  go,
  lang
}) {
  const f = c.footer;
  const year = new Date().getFullYear();
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: INK,
      color: 'var(--text-on-dark)',
      padding: '0 40px'
    },
    className: "lp-footer-root"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-footer",
    style: {
      maxWidth: MAXW
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-f-brand"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: "md",
    lockup: true,
    onDark: true,
    subline: c.home.eyebrow
  })), /*#__PURE__*/React.createElement(FooterCol, {
    id: "lp-f-visit",
    label: f.visitLabel
  }, /*#__PURE__*/React.createElement("p", {
    className: "lp-f-line"
  }, f.addressStreet, /*#__PURE__*/React.createElement("br", null), f.addressCity), /*#__PURE__*/React.createElement("p", {
    className: "lp-f-line lp-f-dim"
  }, f.visitNote)), /*#__PURE__*/React.createElement(FooterCol, {
    id: "lp-f-direct",
    label: f.contactLabel
  }, /*#__PURE__*/React.createElement("p", {
    className: "lp-f-line"
  }, /*#__PURE__*/React.createElement("a", {
    className: "lp-f-a",
    href: 'mailto:' + f.email
  }, f.email)), /*#__PURE__*/React.createElement("p", {
    className: "lp-f-line"
  }, /*#__PURE__*/React.createElement("a", {
    className: "lp-f-a",
    href: f.phoneHref
  }, f.phone))), /*#__PURE__*/React.createElement(FooterCol, {
    id: "lp-f-social",
    label: f.socialLabel
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-social"
  }, f.social.map(sn => /*#__PURE__*/React.createElement("a", {
    key: sn.id,
    href: sn.url,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": sn.label + ' \u2014 ' + sn.handle
  }, /*#__PURE__*/React.createElement(SocialIcon, {
    id: sn.id
  }), /*#__PURE__*/React.createElement("span", null, sn.handle)))))), /*#__PURE__*/React.createElement("div", {
    className: "lp-footer-bar",
    style: {
      maxWidth: MAXW
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lp-f-legal-stack"
  }, /*#__PURE__*/React.createElement("p", {
    className: "lp-f-claimline"
  }, f.badges.join(' \u00b7 ')), /*#__PURE__*/React.createElement("p", {
    className: "lp-f-legal"
  }, '\u00A9 ' + year + ' ' + f.legal + ' \u00b7 ' + f.region)), /*#__PURE__*/React.createElement("nav", {
    className: "lp-f-policy",
    "aria-label": f.policyLabel
  }, FOOTER_LINKS.map(([id, key]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: href(id, lang),
    onClick: e => {
      e.preventDefault();
      go && go(id);
    }
  }, f.links[key])))));
}

/* ---------- form primitives ---------- */
const fieldWrap = {
  display: 'flex',
  flexDirection: 'column',
  gap: '7px'
};
const labelStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '11px',
  letterSpacing: 'var(--tr-label)',
  textTransform: 'uppercase',
  color: 'var(--text-muted)'
};
const controlStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '11px 13px',
  border: 'var(--bd-hairline)',
  borderRadius: 0,
  background: 'var(--surface-card)',
  fontFamily: 'var(--font-sans)',
  fontSize: '16px',
  color: 'var(--text-strong)',
  outline: 'none'
};
function Field({
  label,
  name,
  required,
  type = 'text',
  options,
  placeholder,
  helper,
  help,
  rows,
  value,
  onChange,
  selectLabel,
  autoComplete
}) {
  /* name and required have to reach the control itself: FormData keys off name,
     and the asterisk in the label is decoration without the attribute. */
  const wire = {
    name,
    required
  };
  if (autoComplete) wire.autoComplete = autoComplete;
  const note = helper || help;
  const noteId = note && name ? 'lp-h-' + name : undefined;
  if (noteId) wire['aria-describedby'] = noteId;
  /* focus is a :focus-visible ring in CSS now, not a JS border swap */
  const onFocus = undefined;
  const onBlur = undefined;
  let control;
  if (type === 'select') {
    control = /*#__PURE__*/React.createElement("select", _extends({}, wire, {
      style: controlStyle,
      value: value,
      onChange: onChange,
      onFocus: onFocus,
      onBlur: onBlur
    }), selectLabel !== null && /*#__PURE__*/React.createElement("option", {
      value: ""
    }, selectLabel || 'Select…'), options.map(o => /*#__PURE__*/React.createElement("option", {
      key: o,
      value: o
    }, o)));
  } else if (type === 'textarea') {
    control = /*#__PURE__*/React.createElement("textarea", _extends({}, wire, {
      rows: rows || 3,
      style: {
        ...controlStyle,
        resize: 'vertical'
      },
      placeholder: placeholder,
      value: value,
      onChange: onChange,
      onFocus: onFocus,
      onBlur: onBlur
    }));
  } else {
    control = /*#__PURE__*/React.createElement("input", _extends({}, wire, {
      type: type,
      style: controlStyle,
      placeholder: placeholder,
      value: value,
      onChange: onChange,
      onFocus: onFocus,
      onBlur: onBlur
    }));
  }
  return /*#__PURE__*/React.createElement("label", {
    style: fieldWrap
  }, /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--lp-selvedge-indigo)'
    }
  }, " *")), control, note && /*#__PURE__*/React.createElement("span", {
    id: noteId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      color: 'var(--text-muted)',
      lineHeight: 1.45
    }
  }, note));
}
function Confirmation({
  title,
  body
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: 'var(--bd-indigo)',
      background: 'var(--surface-card)',
      padding: '40px 36px',
      textAlign: 'center'
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-stamp)',
      fontSize: '30px',
      color: 'var(--text-accent)',
      marginBottom: '14px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '16px',
      lineHeight: 1.55,
      color: 'var(--text-body)',
      margin: '0 auto',
      maxWidth: '48ch'
    }
  }, body));
}
window.LPShared = {
  Section,
  H2,
  Body,
  Nav,
  Footer,
  Field,
  Confirmation,
  SocialIcon,
  ROUTES,
  MAXW,
  PAGE,
  INK,
  LP
};
})();