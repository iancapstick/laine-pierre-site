/* global React */
/* ------------------------------------------------------------------
   Anni scarves. The second checkout surface, laid out like the limited
   edition because a buyer arriving here is shopping, not reading a
   trade page.

   Two differences from shop.jsx, and they are the reason this is its
   own module rather than a prop on that one:

   1. The photography is local to c.scarf.patterns. The throw shoot is
      all blanket-scale — folded corners, a throw across a sofa — and
      reads wrong next to a $145 scarf.
   2. The frames are portrait. A scarf hanging full length does not
      survive a 3:2 landscape crop, so the gallery carries .lp-pdp--tall
      and the shots were cut at 4:5.

   Delivery is the other thing this page has to get right: free hand
   delivery in Toronto and Montréal before Christmas, $10 flat anywhere
   else in Canada. That lives in t.trust at the top, where it changes
   the decision, and in full in t.ship further down.
   ------------------------------------------------------------------ */
const { useState } = React;
const { Section, H2, Body } = window.LPShared;
const { Lightbox, Pic } = window.LPAnni;
const SC = window.LainePierreDesignSystem_d08fe4;
const { Button, Eyebrow, LotTag } = SC;

/* every scarf frame was cut at the same three widths */
const SCARF_WIDTHS = [400, 800, 1200];

const rowLabel = {
  fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: 'var(--tr-label)',
  textTransform: 'uppercase', color: 'var(--text-muted)',
};

/* A row with no value is a fact nobody has confirmed yet — drop it
   rather than print an empty line under its label. */
function Rows({ rows }) {
  const have = rows.filter(([, v]) => String(v || '').trim());
  return (
    <div className="lp-rows">
      {have.map(([k, v]) => (
        <div key={k} className="lp-row">
          <span style={rowLabel}>{k}</span>
          <span className="lp-row-v">{v}</span>
        </div>
      ))}
    </div>
  );
}

/* One payment link per pattern, so the swatch chosen here is the thing the
   checkout charges for. Three states, and never a button that goes nowhere:
   a link for this pattern, this pattern gone while the other remains, or
   nothing configured at all, which is the sale not yet open. */
const linksFor = () => (window.LP_ENDPOINTS || {}).STRIPE_SCARF || {};

function BuyControl({ t, pattern }) {
  const links = linksFor();
  /* Three states, and the difference between the last two matters: a pattern
     whose key was cleared has sold out, while a pattern with no key at all has
     not opened yet. Collapsing them tells a buyer a brand-new pattern is gone,
     which is the most expensive sentence on the page. */
  const listed = Object.prototype.hasOwnProperty.call(links, pattern.id);
  const link = links[pattern.id] || '';
  if (link) {
    return (
      <React.Fragment>
        <a className="lp-buy-btn" href={link}>{t.buyCta}</a>
        <p className="lp-buy-note">{t.buyNote}</p>
      </React.Fragment>
    );
  }
  return (
    <div className="lp-buy-pending">
      <p className="lp-buy-pending-t">{listed ? t.goneTitle : t.pendingTitle}</p>
      <p className="lp-buy-note">{listed ? t.goneBody : t.pendingBody}</p>
    </div>
  );
}

function BuyBox({ t, pattern }) {
  return (
    <div className="lp-buy">
      <p style={rowLabel}>{t.priceLabel}</p>
      <p className="lp-price">{t.price} <span className="lp-price-cur">{t.currency}</span></p>
      <p className="lp-buy-note">{t.priceNote}</p>
      <BuyControl t={t} pattern={pattern} />
    </div>
  );
}

function Scarf({ c, go }) {
  const t = c.scarf;
  const [pat, setPat] = useState(0);
  const [shot, setShot] = useState(0);
  const [lb, setLb] = useState(null);

  const strip = (s) => String(s || '').replace(/[←→]/g, '').trim();
  const hint = { open: t.galleryLabel, close: strip(c.nav.close),
                 prev: strip(c.common.back), next: strip(c.common.next) };

  const p = t.patterns[pat];
  const shots = [{ src: p.lead, alt: p.leadAlt }].concat(p.shots);
  const current = shots[Math.min(shot, shots.length - 1)];
  const pickPattern = (i) => { setPat(i); setShot(0); };

  /* The swatch has to show the weave, and the lead shots are both the
     same cloth on the same black coat at a distance where the structure
     closes up. The -04 frame of each pattern is the close detail. */
  const swatch = (q) => q.shots.filter((x) => /-04\.jpg$/.test(x.src))[0]
    || { src: q.lead, alt: q.leadAlt };

  return (
    <React.Fragment>
      <Section pad={56}>
        <div className="lp-pdp lp-pdp--tall">
          <div className="lp-pdp-media">
            <button type="button" className="lp-pdp-main"
              onClick={() => setLb({ shots, index: shot })} aria-label={t.galleryLabel}>
              <Pic src={current.src} widths={SCARF_WIDTHS} sizes="(max-width: 900px) 94vw, 44vw"
                alt={current.alt} width="1200" height="1500" />
            </button>
            <ul className="lp-pdp-thumbs">
              {shots.map((s, i) => (
                <li key={s.src}>
                  <button type="button" onClick={() => setShot(i)}
                    aria-current={i === shot ? 'true' : undefined} aria-label={s.alt}>
                    <Pic src={s.src} widths={SCARF_WIDTHS} sizes="120px"
                      alt="" width="1200" height="1500" loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lp-pdp-info">
            <Eyebrow rule>{t.eyebrow}</Eyebrow>
            <h1 className="lp-h1 lp-ed-h1">{t.h1}</h1>
            <p className="lp-pdp-by">{t.by}</p>

            <p className="lp-pdp-price">{t.price} <span className="lp-price-cur">{t.currency}</span></p>
            <p className="lp-buy-note">{t.priceNote}</p>

            <div className="lp-pdp-pick">
              <p style={rowLabel}>{t.patternWord}: <span className="lp-pdp-picked">{p.name}</span></p>
              <ul className="lp-pdp-swatches">
                {t.patterns.map((q, i) => (
                  <li key={q.id}>
                    <button type="button" onClick={() => pickPattern(i)}
                      aria-pressed={i === pat} className={i === pat ? 'is-on' : ''}>
                      <Pic src={swatch(q).src} widths={SCARF_WIDTHS} sizes="88px"
                        alt="" width="1200" height="1500" />
                      <span>{q.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="lp-pdp-char">{p.character}</p>
            </div>

            <BuyControl t={t} pattern={p} />
            <ul className="lp-pdp-trust">
              {t.trust.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>

          <div className="lp-pdp-aside">
            <div className="lp-pdp-tags">
              {t.badges.map((b) => <LotTag key={b} value={b} tone="indigo" />)}
            </div>
            <p className="lp-buy-note">{t.patternsNote}</p>
          </div>
        </div>
      </Section>

      <Section pad={72} style={{ background: 'var(--surface-card)' }}>
        <div className="lp-ed-desc">
          <Eyebrow rule>{t.descLabel}</Eyebrow>
          <Body style={{ fontSize: '17px', maxWidth: '62ch', marginTop: '14px' }}>{t.standfirst}</Body>
        </div>
        <div className="lp-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>
          <div>
            <Eyebrow rule>{t.specLabel}</Eyebrow>
            <Rows rows={t.spec} />
          </div>
          <div>
            <Eyebrow rule>{t.shipLabel}</Eyebrow>
            <Rows rows={t.ship} />
            <div style={{ marginTop: '34px' }}>
              <Eyebrow rule>{t.careLabel}</Eyebrow>
              <Body style={{ fontSize: '16px', marginTop: '18px' }}>{t.care}</Body>
            </div>
            <div style={{ marginTop: '30px' }}>
              <p style={rowLabel}>{t.whyLabel}</p>
              <Body style={{ fontSize: '16px', marginTop: '8px' }}>{t.why}</Body>
            </div>
          </div>
        </div>
      </Section>

      <Section pad={72}>
        <div className="lp-ed-close">
          <div>
            <H2 style={{ fontSize: '32px', maxWidth: '18ch' }}>{t.closeH2}</H2>
            <Body style={{ marginTop: '14px', maxWidth: '46ch' }}>{t.closeBody}</Body>
          </div>
          <BuyBox t={t} pattern={p} />
        </div>
      </Section>

      <Section indigo pad={64}>
        <div className="lp-ed-trade">
          <div>
            <H2 style={{ fontSize: '28px', maxWidth: '22ch' }}>{t.tradeLead}</H2>
            <Body style={{ color: 'var(--text-on-dark-muted)', marginTop: '14px', maxWidth: '48ch' }}>{t.tradeBody}</Body>
          </div>
          <Button variant="secondary" onDark onClick={() => go && go('anni')}>{t.tradeCta}</Button>
        </div>
      </Section>

      {lb && <Lightbox shots={lb.shots} index={lb.index} hint={hint}
        setIndex={(n) => setLb({ shots: lb.shots, index: n })} onClose={() => setLb(null)} />}
    </React.Fragment>
  );
}

window.LPScarf = { Scarf };
