/* ============================================================
   Laine Pierre — form + list endpoints
   ------------------------------------------------------------
   Secret Agents infrastructure (for now). To point at Liz's own
   accounts later, change ONLY the three strings below.

   • FORMSPREE_*  — https://formspree.io  → form ID from the form's
     "Integration" tab. Endpoint looks like  https://formspree.io/f/abc1234
   • BUTTONDOWN_USER — https://buttondown.com  → your account username.
     The embed endpoint is client-side-safe (no API key exposed).
   ============================================================ */
window.LP_ENDPOINTS = {
  // One form per funnel: quota, routing and reporting are now separate, and
  // one funnel hitting its cap can no longer take the other two down with it.
  // Collaborate enquiry form  ("Contact Forms")
  FORMSPREE_COLLABORATE: 'https://formspree.io/f/mwvdgwjz',
  // General enquiry form on the contact page  ("General contact")
  FORMSPREE_CONTACT:     'https://formspree.io/f/xvkgkzjq',
  // Anni swatch and call requests  ("Anni — swatch requests")
  FORMSPREE_ANNI:        'https://formspree.io/f/xrpbpedy',
  // Canadian Wool Study intake  ("Canadian Wool Study intake")
  FORMSPREE_WOOLSTUDY:   'https://formspree.io/f/xdekeajj',
  // Series One "be the first to know" list
  BUTTONDOWN_USER:       'LainePierre',
  // Anni limited edition — one Stripe payment link per pattern. Stripe caps
  // inventory per link, so a pattern's run closes on its own; and because the
  // pattern is the product, it shows on the receipt and the statement rather
  // than being something the buyer has to pick again at the checkout.
  //
  // Clearing one string marks that pattern gone on the page. Clearing all
  // three closes the sale and the page says so.
  STRIPE_ANNI: {
    herringbone: 'https://buy.stripe.com/28EbJ37fJeIg5Gh1i1fYY01',
    rosepath:    'https://buy.stripe.com/14A4gBfMfdEc2u51i1fYY02',
    houndstooth: 'https://buy.stripe.com/4gM5kFdE78jSecN2m5fYY03',
  },
  // Anni scarves — same arrangement, one link per pattern. These links carry
  // two shipping rates: free hand delivery in Toronto and Montreal, or $10
  // flat anywhere else in Canada, chosen by the buyer at the checkout.
  // Promotion codes are OFF on these links: NOEL26 is a $35 fixed discount
  // written to cancel the throws' $35 shipping, and against a $145 scarf it
  // would read as a quarter off the scarf itself.
  STRIPE_SCARF: {
    herringbone: 'https://buy.stripe.com/28E00l1Vp9nWb0Be4NfYY04',
    houndstooth: 'https://buy.stripe.com/6oUfZj9nRbw45Gh2m5fYY05',
    rosepath: 'https://buy.stripe.com/3cI14pbvZas08St5yhfYY07',
  },
};

/* POST a plain object to a Formspree form. Resolves true on success. */
window.LP_submitFormspree = async function (endpoint, data) {
  if (!endpoint || endpoint.indexOf('REPLACE') !== -1) {
    console.warn('[LP] Formspree endpoint not configured — logging payload instead:', data);
    return true; // let the UI confirm in mock mode
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch (e) {
    console.error('[LP] Formspree submit failed', e);
    return false;
  }
};

/* Subscribe an email to the Buttondown list via the embed endpoint. */
window.LP_subscribeButtondown = async function (email, meta) {
  const user = window.LP_ENDPOINTS.BUTTONDOWN_USER;
  if (!user || user === 'REPLACE') {
    console.warn('[LP] Buttondown user not configured — logging instead:', email, meta);
    return true;
  }
  try {
    const body = new FormData();
    body.append('email', email);
    if (meta && meta.tag) body.append('tag', meta.tag);
    const res = await fetch('https://buttondown.com/api/emails/embed-subscribe/' + user, {
      method: 'POST',
      body,
      mode: 'no-cors', // embed endpoint is opaque; assume success if it doesn't throw
    });
    return true;
  } catch (e) {
    console.error('[LP] Buttondown subscribe failed', e);
    return false;
  }
};
