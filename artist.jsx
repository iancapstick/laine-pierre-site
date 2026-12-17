/* global React */
/* ------------------------------------------------------------------
   Liz Pead, artist — /liz-pead and /fr/liz-pead.

   A move of lizpeadart.format.com, not a rewrite of it.

   Her site is a masthead, a grid of work with no captions, a biography
   and a CV. This page carries that and nothing else: no standfirst, no
   section introductions, no closing pitch back to the mill. Every word
   on it is hers.

   Which leaves the design doing all the work of belonging. The mill's
   header, nav and footer stay exactly as they are elsewhere, so a
   visitor arriving from /anni has not left the site; inside that frame
   the page drops the cards, lot tags and indigo bands the trade pages
   use, because the work is high-chroma and the house navy fights it.
   Paper white, wide margins, one column of type, and her name in the
   serif the rest of the site keeps for pull-quotes.
   ------------------------------------------------------------------ */
const { useState } = React;
const { Section } = window.LPShared;
const { Lightbox, Pic } = window.LPAnni;

/* Each work carries its own width list. Six of the twenty-five are only
   700px at source, and a srcset that advertises a 1200 that was never
   cut hands the browser a 404 instead of a painting. */

function Artist({ c, go }) {
  const t = c.artist;
  const [lb, setLb] = useState(null);

  /* Lightbox takes its button labels from the shared strings; the arrow
     glyphs in them are decorative, so they are stripped before they
     reach a screen reader. */
  const strip = (s) => String(s || '').replace(/[\u2190\u2192]/g, '').trim();
  const hint = { open: t.name, close: strip(c.nav.close),
                 prev: strip(c.common.back), next: strip(c.common.next) };

  const shots = t.works.map(w => ({ src: `/img/anni/${w.slug}.jpg`, alt: w.alt }));

  return (
    <React.Fragment>

      <Section pad={64}>
        <h1 className="lp-art-name">{t.name}</h1>
        {/* The excerpt is lifted straight out of her biography rather than
            written for the top of the page, so a reader still meets her in
            her own words and meets the same words again further down. */}
        <p className="lp-art-excerpt">{t.excerpt}</p>
        {/* These use the site's own anchor mechanism rather than a bare
            href="#id": go() updates the URL and scrolls, so the link is
            shareable and the router never sees a hash it might read as a
            legacy route. */}
        <nav className="lp-art-jump" aria-label={t.name}>
          {t.jump.map(j => (
            <a key={j.to} href={`#${j.to}`}
              onClick={(e) => { e.preventDefault(); go && go('artist', j.to); }}>{j.label}</a>
          ))}
        </nav>
      </Section>

      {/* The grid carries no titles, because hers does not. The titles
          read off her filenames are uncertain, and an uncertain title
          printed under a painting is worse than no title at all — so
          they live in alt text only, where being approximately right
          beats being absent. */}
      <Section pad={8}>
        <div className="lp-art-grid">
          {t.works.map((w, i) => (
            <figure className="lp-art-fig" key={w.slug} style={{ margin: 0 }}>
              <button type="button" className="lp-art-open" aria-label={w.alt}
                onClick={() => setLb({ index: i })}>
                <Pic src={`/img/anni/${w.slug}.jpg`} widths={w.w}
                  width={w.d[0]} height={w.d[1]}
                  sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 560px"
                  alt={w.alt} loading="lazy" decoding="async" />
              </button>
            </figure>
          ))}
        </div>
      </Section>

      <Section pad={64}>
        <div className="lp-art-two" id="liz-biography">
          <h2 className="lp-art-side">{t.bioLabel}</h2>
          <div className="lp-art-prose">
            {t.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </Section>

      <Section pad={64}>
        <div className="lp-art-two" id="liz-cv">
          <h2 className="lp-art-side">{t.cvLabel}</h2>
          <div>
            {t.cv.map(sec => (
              <section key={sec.heading} className="lp-art-cvsec">
                <h3 className="lp-art-cvhead">{sec.heading}</h3>
                <ul className="lp-art-cvlist">
                  {sec.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Section>

      {lb && <Lightbox shots={shots} index={lb.index} hint={hint}
        setIndex={(n) => setLb({ index: n })} onClose={() => setLb(null)} />}
    </React.Fragment>
  );
}

window.LPArtist = { Artist };
