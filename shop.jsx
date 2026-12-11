/* global React */
/* ------------------------------------------------------------------
   Anni — limited edition. The site is B2B everywhere else; this is the
   checkout surface, so it is laid out the way a product page is: the
   gallery and the price side by side at the top, the pattern chosen by
   looking at it, the gallery following that choice.

   Images and alt text come from c.anni.patterns, which is already
   written and translated — the shop page shows the same cloth as the
   trade page, never a second set of copy to keep in sync.

   The buy control is a plain link to a Stripe payment link, held in
   LP_ENDPOINTS so it can be swapped without a rebuild. Deliberately not
   the Stripe embedded Buy Button: the bundle replaces the whole document
   on boot and re-creates every script tag, which is a fragile place to
   hang a third-party script. An outbound link cannot break that way.
   ------------------------------------------------------------------ */
const { useState } = React;
const { Section, H2, Body } = window.LPShared;
const { Lightbox, Pic } = window.LPAnni;
const SH = window.LainePierreDesignSystem_d08fe4;
const { Button, Eyebrow, LotTag } = SH;

/* the lead shot of each pattern was cut at different widths from its
   detail shots; use whichever set exists */
const widthsFor = (src) => (/-01\.jpg$/.test(src) ? [400, 800, 1500] : [320, 640, 1200]);

const rowLabel = {
  fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: 'var(--tr-label)',
  textTransform: 'uppercase', color: 'var(--text-muted)',
};

function Rows({ rows }) {
  return (
    <div className="lp-rows">
      {rows.map(([k, v]) => (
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
   a link for this pattern, this pattern gone while others remain, or nothing
   configured at all, which is the sale not yet open. */
const linksFor = () => (window.LP_ENDPOINTS || {}).STRIPE_ANNI || {};

function BuyControl({ t, pattern }) {
  const links = linksFor();
  const link = links[pattern.id] || '';
  if (link) {
    return (
      <React.Fragment>
        <a className="lp-buy-btn" href={link}>{t.buyCta}</a>
        <p className="lp-buy-note">{t.buyNote}</p>
      </React.Fragment>
    );
  }
  const anyOpen = Object.keys(links).some((k) => links[k]);
  return (
    <div className="lp-buy-pending">
      <p className="lp-buy-pending-t">{anyOpen ? t.goneTitle : t.pendingTitle}</p>
      <p className="lp-buy-note">{anyOpen ? t.goneBody : t.pendingBody}</p>
    </div>
  );
}

/* The boxed price-and-button block, used once more at the foot of the page
   where the buyer is a long way from the one in the rail. */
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

function Shop({ c, go }) {
  const t = c.edition;
  const a = c.anni;
  const [pat, setPat] = useState(0);
  const [shot, setShot] = useState(0);
  const [lb, setLb] = useState(null);

  const strip = (s) => String(s || '').replace(/[←→]/g, '').trim();
  const hint = { open: a.galleryHint, close: strip(c.nav.close),
                 prev: strip(c.common.back), next: strip(c.common.next) };

  const p = a.patterns[pat];
  /* every shot of the chosen pattern, its lead first */
  const shots = [{ src: p.lead, alt: p.leadAlt }].concat(p.shots);
  const current = shots[Math.min(shot, shots.length - 1)];
  const pickPattern = (i) => { setPat(i); setShot(0); };

  /* the card is how a buyer picks a pattern, so it has to show the weave.
     The lead shots are all the same throw on the same red sofa, where the
     structure is barely legible; the -04 shot of each pattern is the folded
     corner, shot the same way for all three. */
  const swatch = (q) => q.shots.filter((x) => /-04\.jpg$/.test(x.src))[0]
    || { src: q.lead, alt: q.leadAlt };

  return (
    <React.Fragment>
      <Section pad={56}>
        <div className="lp-pdp">
          <div className="lp-pdp-media">
            <button type="button" className="lp-pdp-main"
              onClick={() => setLb({ shots, index: shot })} aria-label={a.galleryHint}>
              <Pic src={current.src} widths={widthsFor(current.src)} sizes="(max-width: 900px) 94vw, 56vw"
                alt={current.alt} width="1200" height="800" />
            </button>
            <ul className="lp-pdp-thumbs">
              {shots.map((s, i) => (
                <li key={s.src}>
                  <button type="button" onClick={() => setShot(i)}
                    aria-current={i === shot ? 'true' : undefined} aria-label={s.alt}>
                    <Pic src={s.src} widths={widthsFor(s.src)} sizes="120px"
                      alt="" width="1200" height="800" loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lp-pdp-info">
            <Eyebrow rule>{t.eyebrow}</Eyebrow>
            <h1 className="lp-h1 lp-ed-h1">{t.h1}</h1>
            <p className="lp-pdp-by">{t.by}</p>

            {/* Price sits under the title, where a shopper looks for it,
                not in a box further down the page. */}
            <p className="lp-pdp-price">{t.price} <span className="lp-price-cur">{t.currency}</span></p>
            <p className="lp-buy-note">{t.priceNote}</p>

            <div className="lp-pdp-pick">
              <p style={rowLabel}>{t.patternWord}: <span className="lp-pdp-picked">{p.name}</span></p>
              <ul className="lp-pdp-swatches">
                {a.patterns.map((q, i) => (
                  <li key={q.id}>
                    <button type="button" onClick={() => pickPattern(i)}
                      aria-pressed={i === pat} className={i === pat ? 'is-on' : ''}>
                      <Pic src={swatch(q).src} widths={[320, 640, 1200]} sizes="88px"
                        alt="" width="1200" height="800" />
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

          {/* The gallery is shorter than the buy column on a wide screen.
              Rather than leave a hole under it, the edition terms sit there:
              on one column they fall after the buy box, where they belong. */}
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
            <Rows rows={t.spec.slice(0, 6).concat(t.spec.slice(7))} />
          </div>
          <div>
            {/* Care heads this column, and the flammability result stays with
                the technical rows, so the two sides finish at about the same
                depth instead of one leaving a hole. */}
            <Eyebrow rule>{t.careLabel}</Eyebrow>
            <Body style={{ fontSize: '16px', marginTop: '18px' }}>{t.spec[6][1]}</Body>
            <div style={{ marginTop: '34px' }}>
              <Eyebrow rule>{t.shipLabel}</Eyebrow>
            </div>
            <Rows rows={t.ship} />
            <div style={{ marginTop: '30px' }}>
              <p style={rowLabel}>{t.whyLabel}</p>
              <Body style={{ fontSize: '16px', marginTop: '8px' }}>{t.why}</Body>
            </div>
          </div>
        </div>
      </Section>

      {/* A second buy box: the first one is a long way up by now. */}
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

window.LPShop = { Shop };
