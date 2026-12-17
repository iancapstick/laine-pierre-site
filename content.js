/* Laine Pierre holding site — bilingual content (EN / FR).
   EN body copy is VERBATIM from the approved website-copy document.
   FR is a translation of the same, pending native review.
   window.LPContent[lang] feeds every page. Keep en/fr structurally aligned. */

const YESNO_EN = ['No', 'Yes'];
const YESNO_FR = ['Non', 'Oui'];
const PROVINCES = ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'];

const en = {
  code: 'EN',
  common: { select: 'Select…', back: '← Back', next: 'Next →', stepOf: (n, t) => `Step ${n} / ${t}`, requiredNote: '* Required field', backToTop: 'Back to top', skipToContent: 'Skip to content' },
  nav: {
    cta: 'See the fabric', contact: 'Contact', menu: 'Menu', close: 'Close',
    overview: 'Overview', anni: 'Anni', collaborate: 'Collaborate', woolStudy: 'Canadian Wool Study',
    groups: [
      { key: 'cloth', label: 'Fabric', items: [
        { id: 'anni', label: 'Anni \u00b7 Series One', note: 'Three patterns in stock, thirty more on request' },
        { id: 'anni', anchor: 'anni-see', label: 'See the fabric', note: 'Swatches, a third-scale panel, or the blankets in person' },
        { id: 'collaborate', label: 'Custom woven development', note: 'Your design, editions from 20 units' },
      ] },
      { key: 'farmers', label: 'Farmers', items: [
        { id: 'wool-study', label: 'The Canadian Wool Study', note: 'A breed study of Canadian wool' },
        { id: 'faq-farmers', label: 'FAQ for farmers', note: 'What we take, and what comes back' },
        { id: 'faq-wool-study', label: 'FAQ \u00b7 the study', note: 'How a sample moves through the mill' },
      ] },
      { key: 'mill', label: 'The mill', items: [
        { id: 'home', label: 'What we do', note: 'A digital Jacquard mill in Val-des-Sources' },
        { id: 'home', anchor: 'founder', label: 'Liz Pead, founder', note: 'Thirty years in Canadian textiles' },
        { id: 'contact', label: 'Find us', note: '50 rue Doyon, by appointment' },
      ] },
    ],
  },
  footer: {
    region: 'Val-des-Sources, Québec',
    address: '50 rue Doyon, Val-des-Sources QC J1T 1H7',
    badges: ['100% Canadian fibre', '100% woman-owned', '100% made in Canada'],
    email: 'info@lainepierre.com',
    phone: '(418) 655-3796',
    phoneHref: 'tel:+14186553796',
    addressStreet: '50 rue Doyon',
    addressCity: 'Val-des-Sources QC J1T 1H7',
    visitLabel: 'Visit',
    visitNote: 'By appointment.',
    contactLabel: 'Direct',
    policyLabel: 'Site links',
    legal: 'Laine Pierre',
    formFailed: 'That didn\u2019t send. Write to info@lainepierre.com and we will pick it up there.',
    socialLabel: 'Follow the mill',
    social: [
      { id: 'instagram', label: 'Instagram', handle: '@filaturelainepierre', url: 'https://www.instagram.com/filaturelainepierre/' },
      { id: 'linkedin', label: 'LinkedIn', handle: 'Liz Pead', url: 'https://www.linkedin.com/in/liz-pead-66351110/' },
    ],
    links: { faqFarmers: 'FAQ for farmers', faqWoolStudy: 'FAQ \u00b7 Canadian Wool Study', contact: 'Contact', privacy: 'Privacy policy' },
  },



  contact: {
    eyebrow: 'Contact',
    h1: 'Reach the mill.',
    standfirst: 'Laine Pierre is one building in Val-des-Sources \u2014 the spinning line, the loom, the finishing lab, and Liz. A note sent here reaches her directly. Expect a reply within a few business days.',
    directLabel: 'Direct',
    direct: [
      { k: 'Email', v: 'info@lainepierre.com', href: 'mailto:info@lainepierre.com' },
      { k: 'Telephone', v: '(418) 655-3796', href: 'tel:+14186553796' },
      { k: 'Mill', v: '50 rue Doyon, Val-des-Sources QC J1T 1H7' },
      { k: 'Visits', v: 'The floor is a working floor. By appointment.' },
    ],
    formLabel: 'Write to the mill',
    form: {
      intro: 'If none of the three routes below is quite it, write here and Liz will point you at the right one.',
      name: 'Your name', email: 'Email', org: 'Company or studio',
      subject: 'What is this about?',
      subjects: ['Buying fabric', 'Custom weaving', 'Selling wool', 'Press or research', 'Something else'],
      message: 'Your message',
      messageHelp: 'A sentence or two is plenty. We reply from the mill, usually within a few business days.',
      submit: 'Send \u2192',
      confirmTitle: 'Received.',
      confirmBody: 'That reached the mill. Liz reads these herself, so expect a reply within a few business days rather than an instant one.',
    },
    routesLabel: 'Where to start',
    routes: [
      { title: 'Buying fabric', body: 'Anni is woven to order, with three patterns held in stock in the throw size. Swatches are free to qualified buyers; larger amounts are quoted. If you want a design of your own woven, that is custom woven development, and editions start at 20 units.', cta: 'Request swatches \u2192', id: 'anni', anchor: 'anni-see' },
      { title: 'Selling wool', body: 'The Canadian Wool Study takes a skirted 3\u20135 kg sample from a single animal, scoured where you can manage it. In return you get finished wool product roughly equal in value to your shipping, or direct reimbursement if you would rather.', cta: 'The Canadian Wool Study \u2192', id: 'wool-study' },
      { title: 'Press, research, and partnerships', body: 'Same address, and say which in the first line. We work B2B only, so we will tell you plainly if this is not the right mill for what you need.', cta: 'Write to the mill \u2192', id: 'collaborate' },
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    h1: 'How Laine Pierre handles personal information',
    standfirst: 'This policy explains what we collect through this website, why, who sees it, and what you can ask us to do about it. It is published under section 8.2 of Quebec\u2019s Act respecting the protection of personal information in the private sector.',
    updated: 'Last updated: 17 September 2026',
    body: [
      { h: 'What we collect, and how' },
      { p: 'We collect personal information only when you send it to us. There is no account to create and nothing to log in to.' },
      { list: [
        'The Collaborate form: your name, email address, company or studio, and whatever you tell us about your project.',
        'The Anni swatch request: the same, plus your shipping address and the patterns you want.',
        'The Canadian Wool Study intake: your contact details and information about your farm and flock.',
        'The Series One mailing list: your email address, if you choose to give it.',
        'Email you send us directly.',
      ] },
      { h: 'Why we collect it' },
      { p: 'To reply to you, to send the samples you ask for, to fulfil and support orders, and \u2014 for the Canadian Wool Study \u2014 to build the breed and fibre data set the study exists to produce. We do not sell personal information, and we do not use it to advertise to you.' },
      { h: 'Website measurement' },
      { p: 'We measure traffic to this site using Plausible Analytics, provided through our host. It sets no cookies and stores no persistent identifier. It records page views, referring sites, country, device type and browser, and it cannot follow you between devices or across other websites. Nothing on this site identifies, locates or profiles you, so there is nothing here for you to switch off.' },
      { h: 'Who sees it' },
      { p: 'Inside the mill, Liz Pead and anyone she has authorised to handle enquiries and orders. Outside it, only the service providers that make the site work:' },
      { rows: [
        ['Formspree', 'Receives and forwards the site\u2019s form submissions. Servers in the United States.'],
        ['Buttondown', 'Holds the Series One mailing list, if you join it. Servers in the United States.'],
        ['Tiiny.host', 'Hosts this website and provides the Plausible measurement described above.'],
        ['Secret Agents', 'Our communications partner, who builds and maintains this site.'],
      ] },
      { p: 'Because those providers operate outside Quebec, information you send through this site is stored outside Quebec. We do not otherwise disclose personal information, except where the law requires it.' },
      { h: 'How long we keep it' },
      { p: 'Enquiries and sample requests are kept for as long as the commercial relationship is active, and for seven years afterwards for tax and accounting purposes. Wool Study submissions are kept for the life of the study. You can ask us to delete yours before then.' },
      { h: 'How we protect it' },
      { p: 'This site is served over HTTPS. Access to form submissions and the mailing list is limited to the people named above and protected by individual accounts. We keep a register of confidentiality incidents, as the Act requires.' },
      { h: 'Your rights' },
      { p: 'You can ask us to show you the personal information we hold about you, correct it if it is wrong, delete it, or send it to you in a portable format. You can withdraw consent to the mailing list at any time using the unsubscribe link. We answer within 30 days.' },
      { p: 'If you are not satisfied with our answer, you can complain to the Commission d\u2019acc\u00e8s \u00e0 l\u2019information du Qu\u00e9bec.' },
      { h: 'Who to contact' },
      { p: 'Liz Pead, person in charge of the protection of personal information, Laine Pierre, 50 rue Doyon, Val-des-Sources QC J1T 1H7. Email: info@lainepierre.com · Telephone: 418-655-3796' },
      { h: 'Changes' },
      { p: 'If this policy changes we will update it here and change the date at the top.' },
    ],
  },
  anni: {
    eyebrow: 'Series One \u00b7 Anni',
    h1: 'Anni',
    standfirst: 'Wool blankets and throws, woven in Val-des-Sources on a 300 cm beam \u2014 wide enough for a king blanket with no centre seam. Three patterns are held in stock in the throw size. Everything else is woven to order, in any size up to 300 cm finished width.',
    badges: ['Wool blankets and throws', 'In stock, shipping now', 'Thirty more patterns on request'],
    heroCta: 'See the fabric \u2192',
    heroCta2: 'Prices and spec sheet \u2192',
    provLabel: 'Provenance',
    prov: [
      ['Fibre', 'Wool grown in Canada. Spun in Alberta and Qu\u00e9bec.'],
      ['Woven', 'Val-des-Sources, Qu\u00e9bec. One loom, one operator.'],
      ['Width', '300 cm on the beam. A king blanket comes off it with no centre seam.'],
      ['The loom', 'The only 300 cm full-width digital Jacquard loom in production in North America.'],
      ['The mill', 'The first new wool mill built in Qu\u00e9bec in ninety years. Anni is the first collection off its loom.'],
      ['Flammability', 'Does not ignite \u2014 every specimen, all three patterns. CAN/CGSB-4.2 No. 27.5-2023, tested 4 September 2026.'],
    ],
    hero: '/img/anni/anni-hero.jpg',
    heroAlt: 'Anni herringbone cloth in a loose drape, the chevron running across the fold.',
    storyLabel: 'The collection',
    story: [
      'Laine Pierre is the first new wool mill built in Qu\u00e9bec in ninety years. Anni is the first collection off its loom.',
      'That loom is the only 300 cm full-width digital Jacquard loom in production in North America. It is why this cloth comes off the beam wide enough for a king blanket with no centre seam, and why a structure drawn for shirting in 1895 can be enlarged to the scale of a bed without redrawing a thread.',
      'Anni takes its structures from two historical European weave books: Franz Donat\u2019s Large Book of Textile Designs (Germany, 1895) and B. Fressinet\u2019s Atlas d\u2019Armures Textiles (France, 1905), which runs to 2,904 drafts.',
      'These are complex constructions built for fine shirting, drawn at a scale of threads to the inch. Enlarged and woven in Canadian wool at blanket scale, the geometry that once read as texture becomes the pattern itself. Nothing here is printed. The pattern is the way the threads cross.',
      'Series One is named for women who changed how textiles are made or how they are read. The first of them is Anni Albers, who spent a career arguing that weave structure is not decoration applied to cloth but the thing the cloth is made of. This is the collection that carries her name, and the first to ship.',
    ],
    patternsLabel: 'In stock',
    patternsIntro: 'Three structures, held in the throw size and ready to ship.',
    galleryHint: 'Select an image to enlarge',
    patterns: [
      { id: 'herringbone', name: 'Herringbone',
        character: 'Broken twill reversing at intervals. The quietest of the three, and the one that moves first in most ranges.',
        lead: '/img/anni/anni-herringbone-01.jpg',
        leadAlt: 'A herringbone throw folded over the arm of a red sofa, the chevron running with the drape.',
        shots: [
          { src: '/img/anni/anni-herringbone-02.jpg', alt: 'The herringbone throw folded, the whipped edge running along the fold.' },
          { src: '/img/anni/anni-herringbone-03.jpg', alt: 'The herringbone throw folded square, three faces of the chevron visible.' },
          { src: '/img/anni/anni-herringbone-04.jpg', alt: 'A folded corner of the herringbone cloth against its whipped edge in undyed yarn.' },
          { src: '/img/anni/anni-herringbone-05.jpg', alt: 'The herringbone cloth gathered into a spiral, the twill reversing along each fold.' },
          { src: '/img/anni/anni-herringbone-06.jpg', alt: 'A herringbone throw drawn across a red sofa in a grey panelled room.' },
        ] },
      { id: 'rosepath', name: 'Rosepath',
        character: 'Paired warp and weft floats forming a woven grid. The most tactile of the three and the softest hand.',
        lead: '/img/anni/anni-rosepath-01.jpg',
        leadAlt: 'A Rosepath throw hung over the arm of a red sofa.',
        shots: [
          { src: '/img/anni/anni-rosepath-02.jpg', alt: 'The Rosepath throw folded, the cell structure catching the light.' },
          { src: '/img/anni/anni-rosepath-03.jpg', alt: 'The Rosepath throw folded square, showing the depth of the cell.' },
          { src: '/img/anni/anni-rosepath-04.jpg', alt: 'A folded corner of the Rosepath cloth against its whipped edge.' },
          { src: '/img/anni/anni-rosepath-05.jpg', alt: 'The Rosepath cloth gathered into a spiral, the grid holding through the folds.' },
        ] },
      { id: 'houndstooth', name: 'Houndstooth',
        character: 'The broken check enlarged until it turns graphic. Drawn to any scale you ask for, from shirting to the full 300 cm width.',
        lead: '/img/anni/anni-houndstooth-01.jpg',
        leadAlt: 'A houndstooth throw drawn across a red sofa and onto the floor.',
        shots: [
          { src: '/img/anni/anni-houndstooth-02.jpg', alt: 'The houndstooth throw folded, the check enlarged to blanket scale.' },
          { src: '/img/anni/anni-houndstooth-03.jpg', alt: 'The houndstooth throw folded square, the check running to the whipped edge.' },
          { src: '/img/anni/anni-houndstooth-04.jpg', alt: 'A folded corner of the houndstooth cloth, showing both faces of the check.' },
          { src: '/img/anni/anni-houndstooth-05.jpg', alt: 'The houndstooth cloth gathered into a spiral.' },
          { src: '/img/anni/anni-houndstooth-06.jpg', alt: 'A houndstooth throw folded over the seat of a red sofa.' },
        ] },
    ],
    patternsNoteLabel: 'Also available',
    patternsNote: 'Thirty more structures from the same two books are drawn and ready to weave. Tell us what you are making and we will send the ones that suit it.',
    clothLabel: 'Fabric',
    cloth: [
      ['Warp', '50% alpaca / 50% wool. Natural white, undyed.'],
      ['Weft', '100% wool. Grey. Other weft colours on request.'],
      ['Fibre content', '75% wool / 25% alpaca by mass.'],
      ['Spun', 'Alberta and Qu\u00e9bec'],
      ['Woven', 'Val-des-Sources, Qu\u00e9bec \u2014 Product of Canada. Costed bill of materials available to buyers on request.'],
      ['Flammability', 'CAN/CGSB-4.2 No. 27.5-2023, 45\u00b0 angle, one-second flame impingement \u2014 the method under Canada\u2019s Textile Flammability Regulations. Tested 4 September 2026 by Groupe CTT, Saint-Hyacinthe, accredited to ISO/IEC 17025 (SCC no. 40). Result: does not ignite (DNI), every specimen, in all three stock patterns. Reports 7207-002T-1A (Herringbone), -2A (Rosepath) and -3A (Houndstooth) to specifiers on request. Contract flame-spread testing is quoted separately.'],
      ['Loom', 'Picanol Ultimax, 300 cm beam, Bonas Jacquard head: 3,540 hook positions, 1,770 engaged'],
      ['Care', 'Air in sunlight to refresh. Hand wash lukewarm if needed; dry flat, blocked to shape. Bilingual care card with every unit.'],
    ],
    sizesLabel: 'Blanket sizes',
    sizes: [
      ['Throw \u00b7 in stock', '130 \u00d7 180 cm (51 \u00d7 71 in)'],
      ['Twin', '170 \u00d7 240 cm (67 \u00d7 94 in)'],
      ['Queen', '230 \u00d7 250 cm (91 \u00d7 98 in)'],
      ['King \u00b7 bespoke', 'to 300 cm wide, seamless'],
    ],
    sizesNote: 'Stock is held in the throw size, in the three patterns above. The other sizes are woven to order, any dimension up to 300 cm finished width. Wool is a natural product; finished dimensions vary by up to 3%. Pricing on request.',
    orderLabel: 'Ordering',
    ordering: [
      ['Availability', 'Throws in stock now, in Herringbone, Rosepath and Houndstooth'],
      ['Lead time', '4 weeks from approved handloom for everything woven to order'],
      ['Minimum order (opening)', '4 units, any mix of pattern and size'],
      ['Reorder', '2 units'],
      ['Freight', 'FOB Val-des-Sources for Canadian accounts. DDP for United States accounts.'],
      ['Payment', 'Prepayment or credit card on the first order. Net 30 on approved credit thereafter.'],
      ['Stockist protection', 'Within a 2.5 mile driving radius, lapsing 12 months after the last order.'],
      ['Prices', 'Trade price list and full spec sheet on request \u2014 ask below.'],
      ['HS tariff code', '6301.20 \u2014 blankets and travelling rugs of wool'],
    ],
    seeLabel: 'See the fabric',
    seeH2: 'Three ways to see it before you order.',
    seeIntro: 'Wool is hard to judge from a photograph. Pick whichever suits where you are in the decision \u2014 a swatch, a panel at something close to blanket scale, or the finished blankets in the room with you.',
    see: [
      { id: 'sample', tag: 'Free', h: 'Swatches',
        b: 'About 10 \u00d7 10 cm in the three stock patterns, plus structures from the wider library chosen against your project. One set per trade account, posted anywhere in Canada or the United States.',
        cta: 'Request swatches \u2192' },
      { id: 'panel', tag: 'On deposit', h: 'A third-scale blanket',
        b: 'A woven panel about a third of a throw, whipped edge included, so the hand, the drape, and the weight can be judged close to full size. Send it back and the deposit comes back. Keep it and the deposit comes off your first order.',
        cta: 'Request a panel \u2192' },
      { id: 'visit', tag: 'By appointment', h: 'The blankets, in person',
        b: 'Finished blankets in all three patterns, and the thirty structures drawn and ready to weave, with Liz and the team in Montr\u00e9al. We confirm the place when we set the time. If you cannot get here, the same review works over video.',
        cta: 'Book a viewing \u2192' },
    ],
    formLabel: 'Request',
    formH2: 'Tell us what you are making.',
    sampleTerms: 'We work B2B only. If you are in design, retail or hospitality and \u201csmall batch, Canadian supply chain, technically unusual\u201d describes your project, we should talk.',
    form: {
      select: 'Select\u2026',
      ask: 'What would you like?',
      asks: ['Swatches', 'A third-scale blanket sample', 'A viewing or a call', 'Prices and spec sheet'],
      name: 'Name', email: 'Business email', emailHelp: 'We reply from the mill, usually within a few business days.',
      company: 'Company or studio',
      channel: 'Channel',
      channels: ['Retail', 'Online retail', 'Hospitality', 'Design studio', 'Artist or maker', 'Other'],
      project: 'What\u2019s the project?', projectHelp: 'What you\u2019re making, stocking, or specifying. Two sentences is enough. NDAs are fine; be vague if you need to.',
      want: 'Which patterns?', wants: ['All three stock patterns', 'Herringbone', 'Rosepath', 'Houndstooth', 'Something from the wider library', 'Not sure \u2014 advise me'],
      address: 'Shipping address', addressHelp: 'Where we should send it.',
      meet: 'How should we meet?', meets: ['In person in Montr\u00e9al', 'Video call'],
      when: 'When suits you?', whenHelp: 'A week or two that works, and we will come back with times.',
      depositNote: 'We confirm the deposit and the return terms in writing before anything ships.',
      ctaSample: 'Send my swatches \u2192', ctaPanel: 'Send my request \u2192', ctaVisit: 'Request a time \u2192', ctaSpec: 'Send my request \u2192',
      required: '* Required field',
      failed: 'That didn\u2019t send. Write to info@lainepierre.com and we will pick it up there.',
      confirmTitle: 'Received.',
      confirmSample: 'Your swatch request goes to Liz directly. Expect a reply within a few business days.',
      confirmPanel: 'Your request goes to Liz directly. She will confirm the deposit and the return terms before the panel ships.',
      confirmVisit: 'Your note goes to Liz directly. Expect a reply within a few business days with times.',
      confirmSpec: 'Your request goes to Liz directly. Expect the trade price list and the full spec sheet within a few business days.',
    },
  },
  home: {
    eyebrow: 'Centre for Excellence in Textile Innovation',
    heroImageAlt: 'The Jacquard loom at Val-des-Sources: an orange warp running down into the reed, with woven cloth on the beam below.',
    h1: 'We are weaving something new.',
    heroBody: 'Laine Pierre is a centre for excellence in textile innovation in Val-des-Sources, Québec. Ours is the only 300 cm full-width digital Jacquard loom in production in North America.',
    badges: ['100% Canadian fibre', '100% woman-owned', '100% made in Canada'],
    ctaWork: 'Work with us →',
    ctaStudy: 'The Canadian Wool Study →',
    mill: {
      label: 'The Mill',
      paras: [
        "Canada produces 1.6 million kilograms of wool a year. Almost none of it is spun, woven, and finished here at premium scale. That's the gap this mill was built to close.",
        'The loom weaves three hundred centimetres wide, on a Bonas Jacquard head of three thousand five hundred and forty positions, seventeen hundred and seventy of them engaged. Around it sit an on-site spinning line and a finishing lab. Sheep to blanket, one building, one province.',
        "We work B2B with designers, makers, and textile professionals: studios, brands, hospitality buyers, and the researchers and producers rebuilding Canada's wool supply chain.",
      ],
    },
    research: {
      label: 'Our Research',
      intro: 'Production is half of what happens at Laine Pierre. The other half is R&D.',
      body: "We prototype finishing techniques for Quebec's textile sector, including water and temperature finishing developed with TechniTextile Québec. We run breed-specific trials on Canadian wool (Shetland, Border Leicester, Dorset, Romanov, Cheviot and F1 Canadian breedstock) to learn what each fibre can do on industrial equipment. And we keep a warp on the loom reserved for experiments.",
      provText: 'Every textile that leaves our building is traceable to the breed, the farm, and the mill. We call it provenance as product. The first standing collection names each fabric after a woman who changed how textiles are made or read.',
      signupLabel: 'When the next cloth lands',
      signupPlaceholder: 'Email address',
      signupCta: 'Tell me',
      signupConfirm: 'You\u2019re on the list. We write when new cloth comes off the loom, and no more often than that.',
    },
    anni: {
      eyebrow: 'Series One \u00b7 Anni',
      name: 'Anni',
      h2: 'The first collection is off the loom.',
      body: 'Wool blankets and throws. Three patterns in stock in the throw size, thirty more drawn and ready to weave. See them in Montr\u00e9al, or ask for swatches.',
      ctaSee: 'See Anni \u2192',
      image: '/img/anni/anni-teaser.jpg',
      imageAlt: 'Anni herringbone cloth in a loose drape, the chevron running across the fold.',
    },
    liz: {
      label: 'Liz Pead',
      portraitAlt: 'Liz Pead standing in a hayfield at dusk, wrapped in a Laine Pierre blanket.',
      portraitCaption: 'Liz Pead, founder — Val-des-Sources, Québec',
      bio1: "Liz has spent thirty years in Canadian textiles. She holds diplomas in fabric surface design and weaving from the New Brunswick College of Craft and Design and a BFA from OCAD University, where she took the OCAD Medal in Painting and Drawing exploring the intersection of textiles and painting using oil paint and recycled hockey gear. Liz is the first woman ever certified as a BONAS Jacquard mechanic, trained at Picanol and Vandewiele in Belgium, the same makers whose machines run on the Val-des-Sources mill floor. She has held residencies in Iceland and at Batoche for Parks Canada; her work has been featured in The New York Times and sits in collections from the Canadian Embassy in Iceland to the University of Toronto, The Donovan Collection and several corporate collections in Toronto.",
      quote: 'Her works reflect a contemporary…take on the traditional…',
      quoteAttr: 'Canadian Art Junkie',
      quoteSource: 'canadianartjunkie.com',
      afterQuote: 'She consults on fibre selection, technical properties, and production feasibility for anyone who is serious about Canadian wool. Even her dyeing runs on a Solera-type system, as concerned with conserving water as it is with the sophistication of the colour.',
      instagramLead: 'She makes reels from the mill floor, and writes at longer length about the questions the medium raises.',
      instagramCta: 'Follow @lizpead on Instagram',
      instagramHandle: '@lizpead',
      instagramUrl: 'https://www.instagram.com/lizpead',
      substackCta: 'Read her Substack',
      substackUrl: 'https://lizpead.substack.com/',
    },
    closing: {
      h2: 'The loom is running.',
      body: "If you're building something in textiles and Canadian wool should be part of it, talk to us now, while the calendar is still open.",
      ctaCollab: 'Collaborate →',
      ctaStudy: 'Canadian Wool Study →',
    },
  },
  collaborate: {
    eyebrow: 'Collaborate',
    h1: 'Start the conversation.',
    intro: 'Some arrive with an image they want woven. Others arrive with a harder question: will wool survive this finishing process, or can a 25-unit run actually be produced domestically?',
    introLine2: "Either way, you're in the right place.",
    whatLabel: 'What happens here',
    services: [
      ['Custom woven development', ': your design, developed and woven on digital Jacquard at 300cm. Blankets, throws, scarves, shawls, upholstery cloth. Editions from 20 units, each fully traceable by breed, farm, and the mill.'],
      ['Textile R&D', ': prototyping, breed-specific fibre trials, and finishing experiments on production equipment, not lab benches.'],
      ['Wool consulting', ': Liz advises on fibre selection, technical properties, sourcing, and production feasibility. Thirty years of wool knowledge, available by the hour.'],
      ['Artist collaborations', ': limited editions woven from your work, with your name on the label.'],
      ['Hospitality & white-label', ': co-branded and private-label programs for hotels, lodges, and camps. Flammability testing is done; the report is available to specifiers on request.'],
    ],
    b2b: 'We work B2B only. Retailers are asking for traceable Canadian product right now; we run the only 300 cm full-width digital Jacquard loom in production in North America. If you\u2019re in design or textiles and \u201Csmall batch, Canadian supply chain, technically unusual\u201D describes your project, we should talk.',
    formLabel: 'Write to the mill',
    fields: {
      name: 'Name', email: 'Email', studio: 'Studio / company',
      about: 'This is about',
      aboutOptions: ['Weaving a design', 'R&D or prototyping', 'Wool consulting', 'Hospitality or white-label', 'Not sure yet'],
      project: 'The project',
      projectPlaceholder: 'What are you trying to make, or find out?',
      projectHelper: 'Two sentences is enough. NDAs are fine; be vague if you need to.',
      timeline: 'Timeline',
      timelineOptions: ['This quarter', 'This year', 'Exploring'],
    },
    submit: 'Send to the mill',
    confirmTitle: 'Received.',
    confirmBody: 'Your note goes to Liz directly. Expect a reply within a few business days.',
  },
  woolStudy: {
    eyebrow: 'The Canadian Wool Study',
    h1: 'Every breed in Canada. One loom.',
    intro1: 'Canada raises over 800,000 sheep and produces 1.6 million kilograms of wool a year, yet almost none of it is spun, woven, and finished domestically at premium scale. Nobody has systematically documented what that wool can do. The Canadian Wool Study is our attempt to fix both.',
    intro2: 'Laine Pierre operates as a working laboratory for Canadian wool research. We\u2019re conducting a breed study to map the characteristics of Canadian wool across breeds and regions, building a data set that will let us identify which fleeces perform best for specific end uses: rug weaving, semi-worsted fabric, woollen blankets, warp yarns, weft yarns, and more. Part of the study is also investigating terroir: whether the influence of land, climate, and region on fibre produces measurable differences between flocks of the same breed raised in different parts of the country.',
    howLabel: 'How it works, in brief',
    how: [
      "You send a skirted sample of 3–5 kg from a single animal: a snapshot of that sheep's life at a particular moment in time. Scoured is greatly appreciated; we can't accept unskirted fleece.",
      'In return, Laine Pierre sends a small selection of finished wool products (yarn, roving, or similar) roughly equal in value to your shipping cost. Direct shipping reimbursement available on request.',
      "Your data joins the Canadian wool data set, breed by breed. This form isn't a test; there are no wrong answers.",
    ],
    notProducerPre: 'Not a producer? Designers, buyers, and researchers can start on the ',
    notProducerLink: 'Collaborate',
    notProducerPost: ' page.',
    formLabel: 'Producer welcome form',
    submit: 'Join the study',
    confirmBody: "Thank you for your contribution to Canadian wool research. Every submission is reviewed by Liz and assigned a submission number. You'll hear from us within a week with sample shipping instructions. Questions? Call the mill: (819) 346-1949.",
    uploadPrompt: 'Drag files here or click to upload',
    uploadSub: 'Photos may be the only breed-ID guide; the more, the better.',
    photoShots: ['Sheep on pasture', 'Skirted fleece', 'Side view', 'Fleece close-up', 'Staple detail', 'Face / head detail'],
    steps: [
      { title: 'Producer information', fields: [
        { label: 'Producer name', required: true }, { label: 'Farm name', required: true },
        { label: 'Street address', required: true },
        { label: 'Province', required: true, type: 'select', options: PROVINCES },
        { label: 'Region' }, { label: 'Postal code', required: true }, { label: 'Email', required: true, type: 'email' },
        { label: 'Phone' }, { label: 'Website' }, { label: 'Social handle' },
      ]},
      { title: 'The flock', fields: [
        { label: 'Breeds', type: 'textarea', rows: 3, placeholder: 'Breed / heads / kg per fleece / total kg greasy / end use', helper: 'One row per breed. Not sure of the breed? The photos step can help us identify it.' },
        { label: 'Lineage & flock history', type: 'textarea', rows: 2 },
        { label: 'Primary flock purpose', type: 'select', options: ['Wool', 'Meat', 'Dual purpose', 'Breeding stock', 'Other'] },
      ]},
      { title: 'Breeding & lambing', fields: [
        { label: 'Lambing schedule', placeholder: 'e.g. Spring, single annual' },
        { label: 'Accelerated program', type: 'select', options: YESNO_EN },
        { label: 'Accelerated cycle', placeholder: 'If yes, describe the cycle' },
        { label: 'Other notes', type: 'textarea', rows: 2 },
      ]},
      { title: 'The wool', fields: [
        { label: 'Shearing frequency & seasons' }, { label: 'Which clip this represents' },
        { label: 'Shearing dates' }, { label: 'Staple length', placeholder: 'cm' },
        { label: 'Micron range', placeholder: 'µm' }, { label: 'Coats used', type: 'select', options: YESNO_EN },
        { label: 'Fleece condition at delivery', type: 'select', options: ['Skirted & scoured', 'Skirted, greasy', 'Lightly skirted'] },
        { label: 'Known issues', placeholder: 'VM, cotting, staining…' },
        { label: 'Notes', type: 'textarea', rows: 2 },
      ]},
      { title: 'Husbandry', fields: [
        { label: 'Feeding & pasture', type: 'textarea', rows: 2 },
        { label: 'Supplementary feeds', type: 'select', options: YESNO_EN },
        { label: 'Mineral supplementation', placeholder: 'Y/N + reason' },
        { label: 'Climate conditions' },
      ]},
      { title: 'End use & market interest', helper: 'Research only. Not soliciting processing work.', fields: [
        { label: 'Suited end uses', type: 'checks', options: ['Rug weaving', 'Semi-worsted fabric', 'Woollen blankets', 'Warp yarns', 'Weft yarns', 'Felting', 'Knitting yarn', 'Other'] },
        { label: 'Other thoughts', type: 'textarea', rows: 2 },
        { label: 'Product & market suggestions', type: 'textarea', rows: 2 },
      ]},
      { title: 'Sample & pricing research', fields: [
        { label: 'Compensation preference', type: 'select', options: ['Finished wool products (yarn / roving)', 'Shipping reimbursement', 'Either'] },
        { label: 'Current fleece price', placeholder: 'Optional · $/kg' },
        { label: 'Lowest fleece price', placeholder: 'Optional · $/kg' },
        { label: 'Ideal fleece price', placeholder: 'Optional · $/kg' },
        { label: 'Pricing context', type: 'textarea', rows: 2 },
        { label: 'Delivery method', type: 'select', options: ['Ship to mill', 'Drop off', 'Arrange pickup'] },
        { label: 'Logistics notes', type: 'textarea', rows: 2 },
      ]},
      { title: 'Photos', type: 'upload' },
    ],
  },
};

const fr = {
  code: 'FR',
  common: { select: 'Choisir…', back: '← Retour', next: 'Suivant →', stepOf: (n, t) => `Étape ${n} / ${t}`, requiredNote: '* Champ obligatoire', backToTop: 'Haut de page', skipToContent: 'Aller au contenu' },
  nav: {
    cta: 'Voir le tissu', contact: 'Nous joindre', menu: 'Menu', close: 'Fermer',
    overview: 'Aper\u00e7u', anni: 'Anni', collaborate: 'Collaborer', woolStudy: '\u00c9tude sur la laine canadienne',
    groups: [
      { key: 'cloth', label: 'Tissus', items: [
        { id: 'anni', label: 'Anni \u00b7 S\u00e9rie Un', note: 'Trois motifs en stock, trente autres sur demande' },
        { id: 'anni', anchor: 'anni-see', label: 'Voir le tissu', note: '\u00c9chantillons, un panneau au tiers, ou les couvertures en personne' },
        { id: 'collaborate', label: 'D\u00e9veloppement tiss\u00e9 sur mesure', note: 'Votre design, \u00e9ditions \u00e0 partir de 20 unit\u00e9s' },
      ] },
      { key: 'farmers', label: '\u00c9leveur\u00b7euse\u00b7s', items: [
        { id: 'wool-study', label: 'L\u2019\u00c9tude sur la laine canadienne', note: 'Une \u00e9tude des races de laine canadienne' },
        { id: 'faq-farmers', label: 'FAQ pour les \u00e9leveur\u00b7euse\u00b7s', note: 'Ce que nous prenons, et ce qui revient' },
        { id: 'faq-wool-study', label: 'FAQ \u00b7 l\u2019\u00e9tude', note: 'Le parcours d\u2019un \u00e9chantillon \u00e0 la filature' },
      ] },
      { key: 'mill', label: 'La filature', items: [
        { id: 'home', label: 'Ce que nous faisons', note: 'Une filature Jacquard num\u00e9rique \u00e0 Val-des-Sources' },
        { id: 'home', anchor: 'founder', label: 'Liz Pead, fondatrice', note: 'Trente ans dans le textile canadien' },
        { id: 'contact', label: 'Nous trouver', note: '50, rue Doyon, sur rendez-vous' },
      ] },
    ],
  },
  footer: {
    region: 'Val-des-Sources, Québec',
    address: '50, rue Doyon, Val-des-Sources (Québec) J1T 1H7',
    badges: ['100 % fibre canadienne', '100 % propriété féminine', '100 % fabriqué au Canada'],
    email: 'info@lainepierre.com',
    phone: '(418) 655-3796',
    phoneHref: 'tel:+14186553796',
    addressStreet: '50, rue Doyon',
    addressCity: 'Val-des-Sources (Québec) J1T 1H7',
    visitLabel: 'Nous trouver',
    visitNote: 'Sur rendez-vous.',
    contactLabel: 'Coordonnées',
    policyLabel: 'Liens du site',
    legal: 'Laine Pierre',
    formFailed: 'L\u2019envoi a \u00e9chou\u00e9. \u00c9crivez \u00e0 info@lainepierre.com et nous prendrons le relais.',
    socialLabel: 'Suivre la filature',
    social: [
      { id: 'instagram', label: 'Instagram', handle: '@filaturelainepierre', url: 'https://www.instagram.com/filaturelainepierre/' },
      { id: 'linkedin', label: 'LinkedIn', handle: 'Liz Pead', url: 'https://www.linkedin.com/in/liz-pead-66351110/' },
    ],
    links: { faqFarmers: 'FAQ pour les éleveur·euse·s', faqWoolStudy: 'FAQ · Étude sur la laine', contact: 'Nous joindre', privacy: 'Politique de confidentialité' },
  },



  contact: {
    eyebrow: 'Nous joindre',
    h1: 'Joindre la filature.',
    standfirst: 'Laine Pierre tient dans un seul b\u00e2timent \u00e0 Val-des-Sources \u2014 la ligne de filage, le m\u00e9tier, le laboratoire de finition et Liz. Un message envoy\u00e9 ici lui parvient directement. Comptez quelques jours ouvrables pour la r\u00e9ponse.',
    directLabel: 'Coordonn\u00e9es',
    direct: [
      { k: 'Courriel', v: 'info@lainepierre.com', href: 'mailto:info@lainepierre.com' },
      { k: 'T\u00e9l\u00e9phone', v: '(418) 655-3796', href: 'tel:+14186553796' },
      { k: 'Filature', v: '50, rue Doyon, Val-des-Sources (Qu\u00e9bec) J1T 1H7' },
      { k: 'Visites', v: 'Le plancher est un plancher de production. Sur rendez-vous.' },
    ],
    formLabel: '\u00c9crire \u00e0 la filature',
    form: {
      intro: 'Si aucune des trois voies ci-dessous ne convient tout \u00e0 fait, \u00e9crivez ici et Liz vous orientera.',
      name: 'Votre nom', email: 'Courriel', org: 'Entreprise ou atelier',
      subject: 'De quoi s\u2019agit-il ?',
      subjects: ['Acheter du tissu', 'Tissage sur mesure', 'Vendre de la laine', 'Presse ou recherche', 'Autre chose'],
      message: 'Votre message',
      messageHelp: 'Une ou deux phrases suffisent. Nous r\u00e9pondons depuis la filature, g\u00e9n\u00e9ralement en quelques jours ouvrables.',
      submit: 'Envoyer \u2192',
      confirmTitle: 'Re\u00e7u.',
      confirmBody: 'Votre message est arriv\u00e9 \u00e0 la filature. Liz les lit elle-m\u00eame ; comptez quelques jours ouvrables plut\u00f4t qu\u2019une r\u00e9ponse imm\u00e9diate.',
    },
    routesLabel: 'Par o\u00f9 commencer',
    routes: [
      { title: 'Acheter du tissu', body: 'Anni est tiss\u00e9e sur commande, avec trois motifs gard\u00e9s en stock en format jet\u00e9. Les \u00e9chantillons sont gratuits pour les acheteurs admissibles ; les quantit\u00e9s plus importantes font l\u2019objet d\u2019une soumission. Pour faire tisser un design \u00e0 vous, c\u2019est le d\u00e9veloppement tiss\u00e9 sur mesure, \u00e0 partir de 20 unit\u00e9s.', cta: 'Demander des \u00e9chantillons \u2192', id: 'anni', anchor: 'anni-see' },
      { title: 'Vendre de la laine', body: 'L\u2019\u00c9tude sur la laine canadienne demande un \u00e9chantillon d\u00e9saffleur\u00e9 de 3 \u00e0 5 kg provenant d\u2019un seul animal, lav\u00e9 si vous le pouvez. En retour, vous recevez des produits de laine finis d\u2019une valeur \u00e0 peu pr\u00e8s \u00e9gale \u00e0 vos frais d\u2019exp\u00e9dition, ou un remboursement direct si vous pr\u00e9f\u00e9rez.', cta: 'L\u2019\u00c9tude sur la laine canadienne \u2192', id: 'wool-study' },
      { title: 'Presse, recherche et partenariats', body: 'M\u00eame adresse, en le pr\u00e9cisant d\u00e8s la premi\u00e8re ligne. Nous travaillons en B2B seulement : nous vous dirons franchement si ce n\u2019est pas la bonne filature pour ce qu\u2019il vous faut.', cta: '\u00c9crire \u00e0 la filature \u2192', id: 'collaborate' },
    ],
  },

  privacy: {
    eyebrow: 'Confidentialit\u00e9',
    h1: 'Comment Laine Pierre traite les renseignements personnels',
    standfirst: 'Cette politique explique ce que nous recueillons par ce site, pourquoi, qui y a acc\u00e8s, et ce que vous pouvez nous demander. Elle est publi\u00e9e en vertu de l\u2019article 8.2 de la Loi sur la protection des renseignements personnels dans le secteur priv\u00e9.',
    updated: 'Derni\u00e8re mise \u00e0 jour : 17 septembre 2026',
    body: [
      { h: 'Ce que nous recueillons, et comment' },
      { p: 'Nous ne recueillons des renseignements personnels que lorsque vous nous les transmettez. Il n\u2019y a aucun compte \u00e0 cr\u00e9er ni aucune session \u00e0 ouvrir.' },
      { list: [
        'Le formulaire Collaborer : votre nom, votre courriel, votre entreprise ou atelier, et ce que vous nous dites de votre projet.',
        'La demande d\u2019\u00e9chantillons Anni : les m\u00eames \u00e9l\u00e9ments, plus votre adresse de livraison et les armures souhait\u00e9es.',
        'Le formulaire de l\u2019\u00c9tude sur la laine canadienne : vos coordonn\u00e9es et des renseignements sur votre ferme et votre troupeau.',
        'La liste d\u2019envoi S\u00e9rie Un : votre courriel, si vous choisissez de le donner.',
        'Les courriels que vous nous envoyez directement.',
      ] },
      { h: 'Pourquoi nous les recueillons' },
      { p: 'Pour vous r\u00e9pondre, envoyer les \u00e9chantillons demand\u00e9s, traiter et suivre les commandes et, pour l\u2019\u00c9tude sur la laine canadienne, constituer le jeu de donn\u00e9es sur les races et les fibres que l\u2019\u00e9tude existe pour produire. Nous ne vendons aucun renseignement personnel et ne nous en servons pas pour vous faire de la publicit\u00e9.' },
      { h: 'Mesure de fr\u00e9quentation' },
      { p: 'Nous mesurons la fr\u00e9quentation du site avec Plausible Analytics, fourni par notre h\u00e9bergeur. Aucun t\u00e9moin (cookie) n\u2019est d\u00e9pos\u00e9 et aucun identifiant persistant n\u2019est conserv\u00e9. Sont enregistr\u00e9s : pages vues, sites r\u00e9f\u00e9rents, pays, type d\u2019appareil et navigateur. Le suivi d\u2019un appareil \u00e0 l\u2019autre ou d\u2019un site \u00e0 l\u2019autre est impossible. Rien sur ce site ne vous identifie, ne vous localise ni ne vous profile : il n\u2019y a donc rien \u00e0 d\u00e9sactiver.' },
      { h: 'Qui y a acc\u00e8s' },
      { p: '\u00c0 la filature, Liz Pead et les personnes qu\u2019elle autorise \u00e0 traiter les demandes et les commandes. \u00c0 l\u2019ext\u00e9rieur, seulement les fournisseurs qui font fonctionner le site :' },
      { rows: [
        ['Formspree', 'Re\u00e7oit et achemine les envois de formulaires. Serveurs aux \u00c9tats-Unis.'],
        ['Buttondown', 'H\u00e9berge la liste d\u2019envoi S\u00e9rie Un, le cas \u00e9ch\u00e9ant. Serveurs aux \u00c9tats-Unis.'],
        ['Tiiny.host', 'H\u00e9berge ce site et fournit la mesure Plausible d\u00e9crite ci-dessus.'],
        ['Secret Agents', 'Notre partenaire en communications, qui con\u00e7oit et entretient ce site.'],
      ] },
      { p: 'Comme ces fournisseurs op\u00e8rent \u00e0 l\u2019ext\u00e9rieur du Qu\u00e9bec, les renseignements transmis par ce site sont conserv\u00e9s hors du Qu\u00e9bec. Nous ne communiquons aucun renseignement personnel autrement, sauf si la loi l\u2019exige.' },
      { h: 'Dur\u00e9e de conservation' },
      { p: 'Les demandes et les demandes d\u2019\u00e9chantillons sont conserv\u00e9es tant que la relation d\u2019affaires est active, puis sept ans \u00e0 des fins fiscales et comptables. Les soumissions \u00e0 l\u2019\u00c9tude sont conserv\u00e9es pour la dur\u00e9e de l\u2019\u00e9tude. Vous pouvez demander la suppression des v\u00f4tres avant ce terme.' },
      { h: 'Comment nous les prot\u00e9geons' },
      { p: 'Le site est servi en HTTPS. L\u2019acc\u00e8s aux envois de formulaires et \u00e0 la liste d\u2019envoi est limit\u00e9 aux personnes nomm\u00e9es ci-dessus et prot\u00e9g\u00e9 par des comptes individuels. Nous tenons un registre des incidents de confidentialit\u00e9, comme la Loi l\u2019exige.' },
      { h: 'Vos droits' },
      { p: 'Vous pouvez demander \u00e0 consulter les renseignements personnels que nous d\u00e9tenons \u00e0 votre sujet, \u00e0 les faire corriger s\u2019ils sont inexacts, \u00e0 les faire supprimer, ou \u00e0 les recevoir dans un format portable. Vous pouvez retirer votre consentement \u00e0 la liste d\u2019envoi \u00e0 tout moment par le lien de d\u00e9sabonnement. Nous r\u00e9pondons dans les 30 jours.' },
      { p: 'Si notre r\u00e9ponse ne vous satisfait pas, vous pouvez porter plainte \u00e0 la Commission d\u2019acc\u00e8s \u00e0 l\u2019information du Qu\u00e9bec.' },
      { h: 'Qui joindre' },
      { p: 'Liz Pead, responsable de la protection des renseignements personnels, Laine Pierre, 50 rue Doyon, Val-des-Sources (Québec) J1T 1H7. Courriel : info@lainepierre.com · Téléphone : 418-655-3796' },
      { h: 'Modifications' },
      { p: 'Toute modification de cette politique sera publi\u00e9e ici, avec la date mise \u00e0 jour en t\u00eate.' },
    ],
  },
  anni: {
    eyebrow: 'S\u00e9rie Un \u00b7 Anni',
    h1: 'Anni',
    standfirst: 'Des couvertures et des jet\u00e9s de laine, tiss\u00e9s \u00e0 Val-des-Sources sur un m\u00e9tier de 300 cm \u2014 assez large pour une couverture grand lit sans couture centrale. Trois motifs sont gard\u00e9s en stock en format jet\u00e9. Tout le reste est tiss\u00e9 sur commande, dans toute dimension jusqu\u2019\u00e0 300 cm de largeur finie.',
    badges: ['Couvertures et jet\u00e9s de laine', 'En stock, exp\u00e9dition imm\u00e9diate', 'Trente autres motifs sur demande'],
    heroCta: 'Voir le tissu \u2192',
    heroCta2: 'Prix et fiche technique \u2192',
    provLabel: 'Provenance',
    prov: [
      ['Fibre', 'Laine produite au Canada. Fil\u00e9e en Alberta et au Qu\u00e9bec.'],
      ['Tiss\u00e9', 'Val-des-Sources (Qu\u00e9bec). Un m\u00e9tier, une op\u00e9ratrice.'],
      ['Largeur', '300 cm sur l\u2019ensouple. Une couverture grand lit en sort sans couture centrale.'],
      ['Le m\u00e9tier', 'Le seul m\u00e9tier Jacquard num\u00e9rique de 300 cm pleine largeur en production en Am\u00e9rique du Nord.'],
      ['La filature', 'La premi\u00e8re filature de laine construite au Qu\u00e9bec en quatre-vingt-dix ans. Anni est la premi\u00e8re collection sortie de son m\u00e9tier.'],
      ['Inflammabilit\u00e9', 'Ne s\u2019enflamme pas \u2014 tous les sp\u00e9cimens, les trois motifs. CAN/CGSB-4.2 n\u00ba 27.5-2023, essai du 4 septembre 2026.'],
    ],
    hero: '/img/anni/anni-hero.jpg',
    heroAlt: 'Tissu Anni \u00e0 chevron bris\u00e9 en drap\u00e9 l\u00e2che, le chevron courant en travers du pli.',
    storyLabel: 'La collection',
    story: [
      'Laine Pierre est la premi\u00e8re nouvelle filature de laine construite au Qu\u00e9bec depuis quatre-vingt-dix ans. Anni est la premi\u00e8re collection sortie de son m\u00e9tier.',
      'Ce m\u00e9tier est le seul m\u00e9tier Jacquard num\u00e9rique de 300 cm pleine largeur en production en Am\u00e9rique du Nord. C\u2019est pourquoi ce tissu sort de l\u2019ensouple assez large pour une couverture king sans couture centrale, et pourquoi une armure dessin\u00e9e pour la chemiserie en 1895 peut \u00eatre agrandie \u00e0 l\u2019\u00e9chelle d\u2019un lit sans redessiner un seul fil.',
      'Anni tire ses armures de deux recueils de tissage europ\u00e9ens historiques : le Large Book of Textile Designs de Franz Donat (Allemagne, 1895) et l\u2019Atlas d\u2019Armures Textiles de B. Fressinet (France, 1905), qui compte 2 904 mises en carte.',
      'Ce sont des constructions complexes con\u00e7ues pour la chemiserie fine, dessin\u00e9es \u00e0 l\u2019\u00e9chelle du fil au pouce. Agrandie et tiss\u00e9e en laine canadienne \u00e0 l\u2019\u00e9chelle de la couverture, la g\u00e9om\u00e9trie qui se lisait comme une texture devient le motif lui-m\u00eame. Rien ici n\u2019est imprim\u00e9. Le motif, c\u2019est la fa\u00e7on dont les fils se croisent.',
      'La S\u00e9rie Un porte les noms de femmes qui ont chang\u00e9 la fa\u00e7on dont les textiles se font ou se lisent. La premi\u00e8re est Anni Albers, qui a pass\u00e9 sa carri\u00e8re \u00e0 soutenir que l\u2019armure n\u2019est pas un d\u00e9cor appliqu\u00e9 sur le tissu, mais ce dont le tissu est fait. Voici la collection qui porte son nom, et la premi\u00e8re \u00e0 \u00eatre exp\u00e9di\u00e9e.',
    ],
    patternsLabel: 'En stock',
    patternsIntro: 'Trois armures, gard\u00e9es en format jet\u00e9 et pr\u00eates \u00e0 exp\u00e9dier.',
    galleryHint: 'Choisir une image pour l\u2019agrandir',
    patterns: [
      { id: 'herringbone', name: 'Chevron bris\u00e9',
        character: 'Serg\u00e9 bris\u00e9 s\u2019inversant \u00e0 intervalles. La plus discr\u00e8te des trois, et celle qui part en premier dans la plupart des gammes.',
        lead: '/img/anni/anni-herringbone-01.jpg',
        leadAlt: 'Un jet\u00e9 \u00e0 chevron bris\u00e9 repli\u00e9 sur l\u2019accoudoir d\u2019un canap\u00e9 rouge, le chevron suivant le drap\u00e9.',
        shots: [
          { src: '/img/anni/anni-herringbone-02.jpg', alt: 'Le jet\u00e9 \u00e0 chevron bris\u00e9 pli\u00e9, la lisi\u00e8re surjet\u00e9e courant le long du pli.' },
          { src: '/img/anni/anni-herringbone-03.jpg', alt: 'Le jet\u00e9 \u00e0 chevron bris\u00e9 pli\u00e9 en carr\u00e9, trois faces du chevron visibles.' },
          { src: '/img/anni/anni-herringbone-04.jpg', alt: 'Un coin pli\u00e9 du tissu \u00e0 chevron bris\u00e9 contre sa lisi\u00e8re surjet\u00e9e en fil \u00e9cru.' },
          { src: '/img/anni/anni-herringbone-05.jpg', alt: 'Le tissu \u00e0 chevron bris\u00e9 enroul\u00e9 en spirale, le serg\u00e9 s\u2019inversant \u00e0 chaque pli.' },
          { src: '/img/anni/anni-herringbone-06.jpg', alt: 'Un jet\u00e9 \u00e0 chevron bris\u00e9 pos\u00e9 sur un canap\u00e9 rouge dans une pi\u00e8ce \u00e0 moulures grises.' },
        ] },
      { id: 'rosepath', name: 'Rosepath',
        character: 'Des flott\u00e9s de cha\u00eene et de trame appari\u00e9s formant une grille tiss\u00e9e. La plus tactile des trois et la plus douce au toucher.',
        lead: '/img/anni/anni-rosepath-01.jpg',
        leadAlt: 'Un jet\u00e9 Rosepath pos\u00e9 sur l\u2019accoudoir d\u2019un canap\u00e9 rouge.',
        shots: [
          { src: '/img/anni/anni-rosepath-02.jpg', alt: 'Le jet\u00e9 Rosepath pli\u00e9, la structure alv\u00e9olaire accrochant la lumi\u00e8re.' },
          { src: '/img/anni/anni-rosepath-03.jpg', alt: 'Le jet\u00e9 Rosepath pli\u00e9 en carr\u00e9, montrant la profondeur de l\u2019alv\u00e9ole.' },
          { src: '/img/anni/anni-rosepath-04.jpg', alt: 'Un coin pli\u00e9 du tissu Rosepath contre sa lisi\u00e8re surjet\u00e9e.' },
          { src: '/img/anni/anni-rosepath-05.jpg', alt: 'Le tissu Rosepath enroul\u00e9 en spirale, la grille tenant \u00e0 travers les plis.' },
        ] },
      { id: 'houndstooth', name: 'Pied-de-poule',
        character: 'Le damier bris\u00e9 agrandi jusqu\u2019\u00e0 devenir graphique. Dessin\u00e9 \u00e0 l\u2019\u00e9chelle que vous demandez, de la chemiserie jusqu\u2019\u00e0 la pleine largeur de 300 cm.',
        lead: '/img/anni/anni-houndstooth-01.jpg',
        leadAlt: 'Un jet\u00e9 pied-de-poule pos\u00e9 sur un canap\u00e9 rouge et retombant au sol.',
        shots: [
          { src: '/img/anni/anni-houndstooth-02.jpg', alt: 'Le jet\u00e9 pied-de-poule pli\u00e9, le damier agrandi \u00e0 l\u2019\u00e9chelle de la couverture.' },
          { src: '/img/anni/anni-houndstooth-03.jpg', alt: 'Le jet\u00e9 pied-de-poule pli\u00e9 en carr\u00e9, le damier courant jusqu\u2019\u00e0 la lisi\u00e8re surjet\u00e9e.' },
          { src: '/img/anni/anni-houndstooth-04.jpg', alt: 'Un coin pli\u00e9 du tissu pied-de-poule, montrant les deux faces du damier.' },
          { src: '/img/anni/anni-houndstooth-05.jpg', alt: 'Le tissu pied-de-poule enroul\u00e9 en spirale.' },
          { src: '/img/anni/anni-houndstooth-06.jpg', alt: 'Un jet\u00e9 pied-de-poule repli\u00e9 sur l\u2019assise d\u2019un canap\u00e9 rouge.' },
        ] },
    ],
    patternsNoteLabel: 'Aussi offert',
    patternsNote: 'Trente autres armures tir\u00e9es des m\u00eames recueils sont dessin\u00e9es et pr\u00eates \u00e0 tisser. Dites-nous ce que vous fabriquez et nous vous enverrons celles qui conviennent.',
    clothLabel: 'Tissu',
    cloth: [
      ['Cha\u00eene', '50 % alpaga / 50 % laine. Blanc naturel, non teint.'],
      ['Trame', '100 % laine. Gris. Autres couleurs de trame sur demande.'],
      ['Composition', '75 % laine / 25 % alpaga en masse.'],
      ['Fil\u00e9', 'Alberta et Qu\u00e9bec'],
      ['Tiss\u00e9', 'Val-des-Sources (Qu\u00e9bec) \u2014 Produit du Canada. Nomenclature chiffr\u00e9e disponible sur demande pour les acheteurs.'],
      ['Inflammabilit\u00e9', 'CAN/CGSB-4.2 n\u00ba 27.5-2023, angle de 45\u00b0, application de flamme d\u2019une seconde \u2014 la m\u00e9thode pr\u00e9vue au R\u00e8glement sur l\u2019inflammabilit\u00e9 des textiles. Essai du 4 septembre 2026 par le Groupe CTT, Saint-Hyacinthe, accr\u00e9dit\u00e9 ISO/CEI 17025 (CCN n\u00ba 40). R\u00e9sultat : ne s\u2019enflamme pas (DNI), pour tous les sp\u00e9cimens, dans les trois motifs en stock. Rapports 7207-002T-1A (chevron bris\u00e9), -2A (Rosepath) et -3A (pied-de-poule) sur demande pour les prescripteurs. Les essais de propagation de flamme pour le march\u00e9 contractuel sont soumissionn\u00e9s s\u00e9par\u00e9ment.'],
      ['M\u00e9tier', 'Picanol Ultimax, ensouple de 300 cm, m\u00e9canique Jacquard Bonas : 3 540 positions de crochet, 1 770 en service'],
      ['Entretien', 'A\u00e9rer au soleil pour rafra\u00eechir. Laver \u00e0 la main \u00e0 l\u2019eau ti\u00e8de au besoin ; s\u00e9cher \u00e0 plat, remis en forme. Carte d\u2019entretien bilingue avec chaque pi\u00e8ce.'],
    ],
    sizesLabel: 'Dimensions des couvertures',
    sizes: [
      ['Jet\u00e9 \u00b7 en stock', '130 \u00d7 180 cm (51 \u00d7 71 po)'],
      ['Simple', '170 \u00d7 240 cm (67 \u00d7 94 po)'],
      ['Queen', '230 \u00d7 250 cm (91 \u00d7 98 po)'],
      ['King \u00b7 sur mesure', 'jusqu\u2019\u00e0 300 cm de large, sans couture'],
    ],
    sizesNote: 'Le stock est gard\u00e9 en format jet\u00e9, dans les trois motifs ci-dessus. Les autres dimensions sont tiss\u00e9es sur commande, jusqu\u2019\u00e0 300 cm de largeur finie. La laine est un produit naturel ; les dimensions finies varient jusqu\u2019\u00e0 3 %. Prix sur demande.',
    orderLabel: 'Commander',
    ordering: [
      ['Disponibilit\u00e9', 'Jet\u00e9s en stock maintenant, en chevron bris\u00e9, Rosepath et pied-de-poule'],
      ['D\u00e9lai', '4 semaines apr\u00e8s approbation du tissage d\u2019essai pour tout ce qui est sur commande'],
      ['Commande minimale (ouverture)', '4 pi\u00e8ces, tous motifs et dimensions confondus'],
      ['R\u00e9assort', '2 pi\u00e8ces'],
      ['Transport', 'FAB Val-des-Sources pour les comptes canadiens. DDP pour les comptes am\u00e9ricains.'],
      ['Paiement', 'Paiement d\u2019avance ou carte de cr\u00e9dit \u00e0 la premi\u00e8re commande. Net 30 sur cr\u00e9dit approuv\u00e9 par la suite.'],
      ['Protection du d\u00e9taillant', 'Dans un rayon routier de 4 km, \u00e9chu 12 mois apr\u00e8s la derni\u00e8re commande.'],
      ['Prix', 'Liste de prix de gros et fiche technique compl\u00e8te sur demande \u2014 demandez-les ci-dessous.'],
      ['Code tarifaire SH', '6301.20 \u2014 couvertures et plaids de laine'],
    ],
    seeLabel: 'Voir le tissu',
    seeH2: 'Trois fa\u00e7ons de le voir avant de commander.',
    seeIntro: 'La laine se juge mal en photo. Choisissez ce qui convient \u00e0 votre \u00e9tape \u2014 un \u00e9chantillon, un panneau proche de l\u2019\u00e9chelle d\u2019une couverture, ou les couvertures finies devant vous.',
    see: [
      { id: 'sample', tag: 'Gratuit', h: '\u00c9chantillons',
        b: 'Environ 10 \u00d7 10 cm dans les trois motifs en stock, plus des armures du reste du r\u00e9pertoire choisies en fonction de votre projet. Une s\u00e9rie par compte commercial, post\u00e9e partout au Canada et aux \u00c9tats-Unis.',
        cta: 'Demander des \u00e9chantillons \u2192' },
      { id: 'panel', tag: 'Sur d\u00e9p\u00f4t', h: 'Une couverture au tiers',
        b: 'Un panneau tiss\u00e9 d\u2019environ un tiers de jet\u00e9, lisi\u00e8re surjet\u00e9e comprise, pour juger la main, le tomb\u00e9 et le poids presque \u00e0 taille r\u00e9elle. Retournez-le et le d\u00e9p\u00f4t vous est remis. Gardez-le et le d\u00e9p\u00f4t s\u2019applique \u00e0 votre premi\u00e8re commande.',
        cta: 'Demander un panneau \u2192' },
      { id: 'visit', tag: 'Sur rendez-vous', h: 'Les couvertures, en personne',
        b: 'Les couvertures finies dans les trois motifs, et les trente armures dessin\u00e9es et pr\u00eates \u00e0 tisser, avec Liz et l\u2019\u00e9quipe \u00e0 Montr\u00e9al. Nous confirmons le lieu au moment de fixer la rencontre. Si vous ne pouvez pas venir, le m\u00eame tour d\u2019horizon se fait par vid\u00e9o.',
        cta: 'R\u00e9server une visite \u2192' },
    ],
    formLabel: 'Demande',
    formH2: 'Dites-nous ce que vous fabriquez.',
    sampleTerms: 'Nous travaillons en B2B seulement. Si vous \u0153uvrez en design, en d\u00e9tail ou en h\u00f4tellerie et que \u00ab petite s\u00e9rie, cha\u00eene d\u2019approvisionnement canadienne, techniquement inhabituel \u00bb d\u00e9crit votre projet, parlons-nous.',
    form: {
      select: 'Choisir\u2026',
      ask: 'Que souhaitez-vous ?',
      asks: ['Des \u00e9chantillons', 'Une couverture au tiers', 'Une visite ou un appel', 'Prix et fiche technique'],
      name: 'Nom', email: 'Courriel professionnel', emailHelp: 'Nous r\u00e9pondons depuis la filature, g\u00e9n\u00e9ralement en quelques jours ouvrables.',
      company: 'Entreprise ou atelier',
      channel: 'Canal',
      channels: ['D\u00e9tail', 'D\u00e9tail en ligne', 'H\u00f4tellerie', 'Studio de design', 'Artiste ou artisan', 'Autre'],
      project: 'Quel est le projet ?', projectHelp: 'Ce que vous fabriquez, ce que vous vendez, ou ce que vous prescrivez. Deux phrases suffisent. Les ententes de confidentialit\u00e9 ne posent pas probl\u00e8me ; restez vague au besoin.',
      want: 'Quels motifs ?', wants: ['Les trois motifs en stock', 'Chevron bris\u00e9', 'Rosepath', 'Pied-de-poule', 'Autre chose dans le r\u00e9pertoire', 'Je ne sais pas \u2014 conseillez-moi'],
      address: 'Adresse de livraison', addressHelp: 'O\u00f9 l\u2019envoyer.',
      meet: 'Comment nous rencontrer ?', meets: ['En personne \u00e0 Montr\u00e9al', 'Appel vid\u00e9o'],
      when: 'Quelles dates vous conviennent ?', whenHelp: 'Une semaine ou deux qui fonctionnent, et nous revenons avec des disponibilit\u00e9s.',
      depositNote: 'Nous confirmons par \u00e9crit le d\u00e9p\u00f4t et les conditions de retour avant tout envoi.',
      ctaSample: 'Envoyer mes \u00e9chantillons \u2192', ctaPanel: 'Envoyer ma demande \u2192', ctaVisit: 'Demander une date \u2192', ctaSpec: 'Envoyer ma demande \u2192',
      required: '* Champ obligatoire',
      failed: 'L\u2019envoi a \u00e9chou\u00e9. \u00c9crivez \u00e0 info@lainepierre.com et nous prendrons le relais.',
      confirmTitle: 'Re\u00e7u.',
      confirmSample: 'Votre demande d\u2019\u00e9chantillons va directement \u00e0 Liz. Comptez quelques jours ouvrables pour la r\u00e9ponse.',
      confirmPanel: 'Votre demande va directement \u00e0 Liz. Elle confirmera le d\u00e9p\u00f4t et les conditions de retour avant l\u2019envoi du panneau.',
      confirmVisit: 'Votre message va directement \u00e0 Liz. Comptez quelques jours ouvrables pour la r\u00e9ponse avec des disponibilit\u00e9s.',
      confirmSpec: 'Votre demande va directement \u00e0 Liz. Comptez quelques jours ouvrables pour recevoir la liste de prix et la fiche technique compl\u00e8te.',
    },
  },
  home: {
    eyebrow: "Centre d'excellence en innovation textile",
    heroImageAlt: "Le m\u00e9tier Jacquard de Val-des-Sources : une cha\u00eene orange descendant vers le peigne, et le tissu tiss\u00e9 sur l'ensouple en dessous.",
    h1: 'Nous tissons quelque chose de nouveau.',
    heroBody: "Laine Pierre est un centre d'excellence en innovation textile situé à Val-des-Sources, au Québec. Le nôtre est le seul métier Jacquard numérique de 300 cm pleine largeur en production en Amérique du Nord.",
    badges: ['100 % fibre canadienne', '100 % propriété féminine', '100 % fabriqué au Canada'],
    ctaWork: 'Travailler avec nous →',
    ctaStudy: "L'Étude sur la laine canadienne →",
    mill: {
      label: 'La Filature',
      paras: [
        "Le Canada produit 1,6 million de kilogrammes de laine par année. Presque rien n'est filé, tissé et fini ici à l'échelle haut de gamme. C'est ce vide que cette filature a été conçue pour combler.",
        'Le métier tisse sur trois cents centimètres de largeur, sur une tête Jacquard Bonas de trois mille cinq cent quarante positions, dont mille sept cent soixante-dix sont engagées. Autour de lui se trouvent une ligne de filage sur place et un laboratoire de finition. De la brebis à la couverture, un seul bâtiment, une seule province.',
        "Nous travaillons en B2B avec des designers, des artisans et des professionnels du textile : ateliers, marques, acheteurs du secteur hôtelier, ainsi que les chercheurs et producteurs qui reconstruisent la chaîne d'approvisionnement en laine du Canada.",
      ],
    },
    research: {
      label: 'Notre Recherche',
      intro: "La production ne représente que la moitié de ce qui se passe chez Laine Pierre. L'autre moitié, c'est la R-D.",
      body: "Nous mettons au point des techniques de finition pour le secteur textile québécois, notamment la finition à l'eau et à la température développée avec TechniTextile Québec. Nous menons des essais par race sur la laine canadienne (Shetland, Border Leicester, Dorset, Romanov, Cheviot et cheptel reproducteur canadien F1) afin de découvrir ce que chaque fibre peut accomplir sur de l'équipement industriel. Et nous réservons toujours une chaîne sur le métier pour les expérimentations.",
      provText: 'Chaque textile qui sort de notre b\u00e2timent est tra\u00e7able jusqu\u2019\u00e0 la race, la ferme et la filature. Nous appelons cela la provenance comme produit. La premi\u00e8re collection permanente nomme chaque tissu d\u2019apr\u00e8s une femme qui a chang\u00e9 la fa\u00e7on dont les textiles se font ou se lisent.',
      signupLabel: 'Quand le prochain tissu arrive',
      signupPlaceholder: 'Adresse courriel',
      signupCta: 'Pr\u00e9venez-moi',
      signupConfirm: 'Vous \u00eates sur la liste. Nous \u00e9crivons quand un nouveau tissu sort du m\u00e9tier, pas plus souvent que \u00e7a.',
    },
    anni: {
      eyebrow: 'S\u00e9rie Un \u00b7 Anni',
      name: 'Anni',
      h2: 'La premi\u00e8re collection est sortie du m\u00e9tier.',
      body: 'Couvertures et jet\u00e9s de laine. Trois motifs en stock en format jet\u00e9, trente autres dessin\u00e9s et pr\u00eats \u00e0 tisser. Voyez-les \u00e0 Montr\u00e9al, ou demandez des \u00e9chantillons.',
      ctaSee: 'Voir Anni \u2192',
      image: '/img/anni/anni-teaser.jpg',
      imageAlt: 'Tissu Anni \u00e0 chevron bris\u00e9 en drap\u00e9 l\u00e2che, le chevron courant en travers du pli.',
    },
    liz: {
      label: 'Liz Pead',
      portraitAlt: 'Liz Pead dans un champ de foin au crépuscule, enveloppée dans une couverture Laine Pierre.',
      portraitCaption: 'Liz Pead, fondatrice — Val-des-Sources, Québec',
      bio1: "Liz a passé trente ans dans le milieu du textile canadien. Elle détient des diplômes en design de surface textile et en tissage du New Brunswick College of Craft and Design, ainsi qu'un baccalauréat en beaux-arts (BFA) de l'Université OCAD, où elle a reçu la médaille OCAD en peinture et dessin pour une exploration de l'intersection du textile et de la peinture, à l'aide de peinture à l'huile et d'équipement de hockey recyclé. Liz est la première femme à être certifiée mécanicienne Jacquard BONAS, formée chez Picanol et Vandewiele, en Belgique, les mêmes fabricants dont les machines équipent le plancher de la filature de Val-des-Sources. Elle a réalisé des résidences en Islande et à Batoche pour Parcs Canada ; son travail a été présenté dans le New York Times et figure dans des collections allant de l'ambassade du Canada en Islande à l'Université de Toronto, en passant par la collection Donovan et plusieurs collections d'entreprise à Toronto.",
      quote: 'Ses œuvres offrent une relecture contemporaine…de la tradition…',
      quoteAttr: 'Canadian Art Junkie',
      quoteSource: 'canadianartjunkie.com',
      afterQuote: "Elle offre des conseils sur la sélection des fibres, les propriétés techniques et la faisabilité de production à quiconque prend au sérieux la laine canadienne. Même sa teinture fonctionne selon un système de type Solera, aussi soucieux de la conservation de l'eau que de la sophistication de la couleur.",
      instagramLead: "Elle réalise des reels depuis le plancher de la filature et écrit plus longuement sur les questions que soulève le médium.",
      instagramCta: 'Suivre @lizpead sur Instagram',
      instagramHandle: '@lizpead',
      instagramUrl: 'https://www.instagram.com/lizpead',
      substackCta: 'Lire son Substack',
      substackUrl: 'https://lizpead.substack.com/',
    },
    closing: {
      h2: 'Le métier est en marche.',
      body: 'Si vous créez quelque chose dans le textile et que la laine canadienne devrait en faire partie, parlez-nous maintenant, pendant que le calendrier est encore ouvert.',
      ctaCollab: 'Collaborer →',
      ctaStudy: 'Étude sur la laine canadienne →',
    },
  },
  collaborate: {
    eyebrow: 'Collaborer',
    h1: 'Amorcez la conversation.',
    intro: "Certains arrivent avec une image qu'ils veulent faire tisser. D'autres arrivent avec une question plus complexe : la laine survivra-t-elle à ce procédé de finition, ou une série de 25 unités peut-elle réellement être produite ici même ?",
    introLine2: "Dans un cas comme dans l'autre, vous êtes au bon endroit.",
    whatLabel: 'Ce qui se passe ici',
    services: [
      ['Développement tissé sur mesure', " : votre design, développé et tissé sur Jacquard numérique à 300 cm. Couvertures, jetés, foulards, châles, tissus d'ameublement. Éditions à partir de 20 unités, chacune entièrement traçable par race, ferme et filature."],
      ['R-D textile', ' : prototypage, essais de fibres par race et expérimentations de finition sur de l\u2019équipement de production, pas sur des paillasses de laboratoire.'],
      ['Conseil en laine', " : Liz conseille sur la sélection des fibres, les propriétés techniques, l'approvisionnement et la faisabilité de production. Trente ans de savoir sur la laine, offerts à l'heure."],
      ['Collaborations d\u2019artistes', ' : éditions limitées tissées à partir de votre œuvre, avec votre nom sur l\u2019étiquette.'],
      ['Hôtellerie et marque blanche', ' : programmes de comarquage et de marque privée pour hôtels, auberges et camps. Les essais d’inflammabilité sont faits ; le rapport est remis aux prescripteurs sur demande.'],
    ],
    b2b: 'Nous travaillons uniquement en B2B. Les détaillants réclament dès maintenant des produits canadiens traçables ; nous exploitons le seul métier Jacquard numérique de 300 cm pleine largeur en production en Amérique du Nord. Si vous œuvrez dans le design ou le textile et que \u00AB petites séries, chaîne d\u2019approvisionnement canadienne, techniquement inhabituel \u00BB décrit votre projet, nous devrions discuter.',
    formLabel: 'Écrivez à la filature',
    fields: {
      name: 'Nom', email: 'Courriel', studio: 'Atelier / entreprise',
      about: 'Objet de la demande',
      aboutOptions: ['Tisser un design', 'R-D ou prototypage', 'Conseil en laine', 'Hôtellerie ou marque blanche', 'Pas encore certain'],
      project: 'Le projet',
      projectPlaceholder: 'Qu\u2019essayez-vous de créer, ou de découvrir ?',
      projectHelper: 'Deux phrases suffisent. Les ententes de confidentialité sont acceptées ; restez vague au besoin.',
      timeline: 'Échéancier',
      timelineOptions: ['Ce trimestre', 'Cette année', 'À l\u2019exploration'],
    },
    submit: 'Envoyer à la filature',
    confirmTitle: 'Bien reçu.',
    confirmBody: "Votre message est transmis directement à Liz. Attendez-vous à une réponse d'ici quelques jours ouvrables.",
  },
  woolStudy: {
    eyebrow: 'L\u2019Étude sur la laine canadienne',
    h1: 'Toutes les races du Canada. Un seul métier.',
    intro1: "Le Canada élève plus de 800 000 moutons et produit 1,6 million de kilogrammes de laine par année, et pourtant presque rien n'est filé, tissé et fini ici à l'échelle haut de gamme. Personne n'a documenté systématiquement ce que cette laine peut faire. L'Étude sur la laine canadienne est notre tentative de corriger ces deux lacunes.",
    intro2: "Laine Pierre agit comme un laboratoire vivant pour la recherche sur la laine canadienne. Nous menons une étude par race afin de cartographier les caractéristiques de la laine canadienne selon les races et les régions, en constituant un ensemble de données qui nous permettra de déterminer quelles toisons offrent le meilleur rendement pour des usages précis : tissage de tapis, tissu semi-peigné, couvertures de laine, fils de chaîne, fils de trame, et plus encore. Une partie de l'étude porte aussi sur le terroir : à savoir si l'influence de la terre, du climat et de la région sur la fibre produit des différences mesurables entre des troupeaux d'une même race élevés dans différentes parties du pays.",
    howLabel: 'Comment ça fonctionne, en bref',
    how: [
      "Vous envoyez un échantillon paré de 3 à 5 kg provenant d'un seul animal : un instantané de la vie de ce mouton à un moment précis. La laine lavée (dégraissée) est grandement appréciée ; nous ne pouvons pas accepter de toison non parée.",
      "En retour, Laine Pierre envoie une petite sélection de produits de laine finis (fil, mèche \u00AB roving \u00BB ou similaire) d'une valeur approximativement égale à vos frais d'expédition. Un remboursement direct des frais d'expédition est possible sur demande.",
      "Vos données s'ajoutent à l'ensemble de données sur la laine canadienne, race par race. Ce formulaire n'est pas un examen ; il n'y a pas de mauvaises réponses.",
    ],
    notProducerPre: 'Vous n\u2019êtes pas producteur ? Les designers, acheteurs et chercheurs peuvent passer par la page ',
    notProducerLink: 'Collaborer',
    notProducerPost: '.',
    formLabel: 'Formulaire d\u2019accueil des producteurs',
    submit: 'Participer à l\u2019étude',
    confirmBody: 'Merci de votre contribution à la recherche sur la laine canadienne. Chaque soumission est examinée par Liz et se voit attribuer un numéro de soumission. Vous aurez de nos nouvelles d\u2019ici une semaine, avec les instructions d\u2019expédition de l\u2019échantillon. Des questions ? Appelez la filature : (819) 346-1949.',
    uploadPrompt: 'Glissez les fichiers ici ou cliquez pour téléverser',
    uploadSub: 'Les photos peuvent être le seul repère d\u2019identification de la race ; plus il y en a, mieux c\u2019est.',
    photoShots: ['Mouton au pâturage', 'Toison parée', 'Vue de côté', 'Gros plan de la toison', 'Détail du brin', 'Détail du visage / de la tête'],
    steps: [
      { title: 'Renseignements sur le producteur', fields: [
        { label: 'Nom du producteur', required: true }, { label: 'Nom de la ferme', required: true },
        { label: 'Adresse (rue)', required: true },
        { label: 'Province', required: true, type: 'select', options: PROVINCES },
        { label: 'Région' }, { label: 'Code postal', required: true }, { label: 'Courriel', required: true, type: 'email' },
        { label: 'Téléphone' }, { label: 'Site Web' }, { label: 'Identifiant de réseau social' },
      ]},
      { title: 'Le troupeau', fields: [
        { label: 'Races', type: 'textarea', rows: 3, placeholder: 'Race / nombre de têtes / kg par toison / kg total en suint / usage final', helper: 'Une ligne par race. Vous ne connaissez pas la race ? L\u2019étape des photos peut nous aider à l\u2019identifier.' },
        { label: 'Lignée et historique du troupeau', type: 'textarea', rows: 2 },
        { label: 'Vocation principale du troupeau', type: 'select', options: ['Laine', 'Viande', 'Double usage', 'Reproduction', 'Autre'] },
      ]},
      { title: 'Reproduction et agnelage', fields: [
        { label: 'Calendrier d\u2019agnelage', placeholder: 'p. ex. printemps, une fois par an' },
        { label: 'Programme accéléré', type: 'select', options: YESNO_FR },
        { label: 'Cycle accéléré', placeholder: 'Si oui, décrivez le cycle' },
        { label: 'Autres notes', type: 'textarea', rows: 2 },
      ]},
      { title: 'La laine', fields: [
        { label: 'Fréquence et saisons de tonte' }, { label: 'Quelle tonte cet échantillon représente' },
        { label: 'Dates de tonte' }, { label: 'Longueur de brin', placeholder: 'cm' },
        { label: 'Plage de microns', placeholder: 'µm' }, { label: 'Couvertures (coats) utilisées', type: 'select', options: YESNO_FR },
        { label: 'État de la toison à la livraison', type: 'select', options: ['Parée et lavée', 'Parée, en suint', 'Légèrement parée'] },
        { label: 'Problèmes connus', placeholder: 'MV, feutrage, taches…' },
        { label: 'Notes', type: 'textarea', rows: 2 },
      ]},
      { title: 'Élevage', fields: [
        { label: 'Alimentation et pâturage', type: 'textarea', rows: 2 },
        { label: 'Aliments d\u2019appoint', type: 'select', options: YESNO_FR },
        { label: 'Supplémentation minérale', placeholder: 'O/N + raison' },
        { label: 'Conditions climatiques' },
      ]},
      { title: 'Usage final et intérêt commercial', helper: 'Recherche seulement. Nous ne sollicitons pas de travail de transformation.', fields: [
        { label: 'Usages finaux appropriés', type: 'checks', options: ['Tissage de tapis', 'Tissu semi-peigné', 'Couvertures de laine', 'Fils de chaîne', 'Fils de trame', 'Feutrage', 'Fil à tricoter', 'Autre'] },
        { label: 'Autres réflexions', type: 'textarea', rows: 2 },
        { label: 'Suggestions de produits et de marchés', type: 'textarea', rows: 2 },
      ]},
      { title: 'Échantillon et recherche sur les prix', fields: [
        { label: 'Préférence de compensation', type: 'select', options: ['Produits de laine finis (fil / mèche)', 'Remboursement des frais', 'L\u2019un ou l\u2019autre'] },
        { label: 'Prix actuel de la toison', placeholder: 'Facultatif · $/kg' },
        { label: 'Prix plancher de la toison', placeholder: 'Facultatif · $/kg' },
        { label: 'Prix idéal de la toison', placeholder: 'Facultatif · $/kg' },
        { label: 'Contexte de prix', type: 'textarea', rows: 2 },
        { label: 'Mode de livraison', type: 'select', options: ['Expédier à la filature', 'Déposer', 'Organiser une cueillette'] },
        { label: 'Notes logistiques', type: 'textarea', rows: 2 },
      ]},
      { title: 'Photos', type: 'upload' },
    ],
  },
};

/* ---------- FAQ pages (added Sept 2026) ----------
   Copy is VERBATIM from the approved FAQ documents (EN + FR).
   Inline markup in answers: **bold**, [link text](#question-id). */
en.faqFarmers = {
  eyebrow: 'FAQ · For Farmers',
  h1: 'Frequently asked questions for farmers.',
  preamble: 'Thank you for your interest in working with Laine Pierre. Before completing our form with your personal information, read these **Frequently Asked Questions** to see if working with Laine Pierre is right for you.',
  items: [
    { id: 'can-i-work', q: 'Can I work with Laine Pierre?', a: [
      'We currently accept wool of all breeds, Canada-wide, and will become more selective over time.',
    ]},
    { id: 'do-you-buy', q: 'Do you buy wool?', a: [
      'No. Laine Pierre does not buy wool commercially. What comes to the mill is a sample — for the Canadian Wool Study, or for a project with a signed agreement — on the terms set out above.',
      'If you have a full clip to sell, that is a different market and we are not in it. Ask us anyway if you are unsure; the answer will be quick.',
    ]},
    { id: 'hobby-commercial', q: 'Are hobby farms and commercial flocks welcome?', a: [
      'For production reasons we prefer to work with commercial sized flocks. Unsure? Get in touch.',
    ]},
    { id: 'first-step', q: 'What’s the first step to working with Laine Pierre?', a: [
      'It all starts with a wool sample – 3–5 kg of raw, skirted wool and information about your farm. One breed per submission. We also ask for shearing info: When; what season; the weather conditions; how often; as well as your shearer’s name & contact details – if possible.',
      'No second clip or lamb’s wool, please. It’s too short for our needs.',
      '**NOTE**: Laine Pierre requires a completed project agreement before accepting any wool. Please DO NOT send us (or drop by with) wool samples without a completed project agreement. Merci!',
    ]},
    { id: 'lead-time', q: 'What is a typical project’s lead time?', a: [
      'This depends on many factors, including: your time of shearing; the size of your project; volume of wool and work; time for warping the loom; as well as the number of clients ahead of you in production.',
    ]},
    { id: 'prepare-wool', q: 'How must I prepare my wool for Laine Pierre projects?', a: [
      '**Laine Pierre does not accept wet or unskirted wool**. All wool must be submitted dry and skirted. Skirted means: Removal of belly, britch, neck, tags/dags, and all stained edges.',
      'The amount of Vegetable Matter or VM (hay, burrs, straw from barn raising, etc.) must be Low-to-Medium. Our dags and manure tolerance is Low-to-NONE.',
    ]},
    { id: 'right-kind', q: 'Is my wool the right kind?', a: [
      'We accept wool of all breeds, Canada-wide. We like wool of all colours and all micron ranges. However, we need staple length minimums of 2 to 3 inches (5 to 7.5 cm) and a maximum of 6 inches (15 cm).',
    ]},
    { id: 'pack-label', q: 'How should I pack and label my wool?', a: [
      'Pack your dry wool in clear plastic bags appropriate for the amount of wool you’re sending.',
      'DO NOT USE feed bags or fertilizer bags to package your wool.',
    ]},
    { id: 'information', q: 'What information do I have to give you?', a: [
      'Your name and the name of your farm; your address and contact details; the identification number of your flock or site; the breed(s) and number of sheep; the date of shearing and the name of your shearer; the distribution between ewes, rams and lambs; as well as any treatments, parasiticide baths or medications administered.',
    ]},
    { id: 'deposit', q: 'Do I have to give Laine Pierre a Deposit?', a: [
      'A non-refundable deposit of 50% of your project’s value is required upon delivery of materials to Laine Pierre and to reserve your slot in the Mill’s production schedule.',
      'The remaining 50% is paid when your project is complete (design fees and custom finishings are additional to processing fees). Delivery of the final product(s) is made after final payment is received.',
    ]},
    { id: 'cant-be-processed', q: 'What if my wool can’t be processed?', a: [
      'Farmers will always be notified if their wool is rejected and told why.',
      'Liz has the final say about whether submitted wool is of good enough quality for use in a project. We do not accept wet or unskirted wool. Please refer to “[How must I prepare my wool](#prepare-wool)?” for details.',
      'There are no reimbursements or compensation of any kind for wool that is rejected. Please skirt your wool!',
    ]},
  ],
  ctaLabel: 'Ready to get in touch?',
  ctaBody: 'Write to the mill through the Collaborate page and tell us about your flock.',
  cta: 'Write to the mill →',
  ctaRoute: 'collaborate',
};

fr.faqFarmers = {
  eyebrow: 'FAQ · Pour les éleveur·euse·s',
  h1: 'Foire aux questions pour les éleveur·euse·s.',
  preamble: 'Merci de votre intérêt à travailler avec Laine Pierre. Avant de remplir notre formulaire avec vos renseignements personnels, lisez cette **Foire aux questions** pour voir si travailler avec Laine Pierre vous convient.',
  items: [
    { id: 'can-i-work', q: 'Puis-je travailler avec Laine Pierre?', a: [
      'Nous acceptons présentement la laine de toutes les races, partout au Canada, et nous deviendrons plus sélectifs avec le temps.',
    ]},
    { id: 'do-you-buy', q: 'Achetez-vous de la laine ?', a: [
      'Non. Laine Pierre n’achète pas de laine commercialement. Ce qui arrive à la filature est un échantillon — pour l’Étude sur la laine canadienne, ou pour un projet avec une entente signée — selon les conditions ci-dessus.',
      'Si vous avez une toison entière à vendre, c’est un autre marché et nous n’y sommes pas. Demandez-nous quand même si vous hésitez ; la réponse sera rapide.',
    ]},
    { id: 'hobby-commercial', q: 'Les fermes d’agrément et les troupeaux commerciaux sont-ils les bienvenus?', a: [
      'Pour des raisons de production, nous préférons travailler avec des troupeaux de taille commerciale. Vous n’êtes pas certain·e? Contactez-nous.',
    ]},
    { id: 'first-step', q: 'Quelle est la première étape pour travailler avec Laine Pierre?', a: [
      'Tout commence par un échantillon de laine – 3 à 5 kg de laine brute et triée *(skirted)*, ainsi que des renseignements sur votre ferme. Une seule race par envoi. Nous demandons aussi des renseignements sur la tonte : quand; à quelle saison; les conditions météo; à quelle fréquence; ainsi que le nom et les coordonnées de votre tondeur·euse – si possible.',
      'Pas de deuxième tonte ni de laine d’agneau, s’il vous plaît. C’est trop court pour nos besoins.',
      '**NOTE** : Laine Pierre exige une entente de projet dûment remplie avant d’accepter toute laine. S’il vous plaît, NE NOUS ENVOYEZ PAS (et ne venez pas nous porter) d’échantillons de laine sans entente de projet dûment remplie. Merci!',
    ]},
    { id: 'lead-time', q: 'Quel est le délai typique d’un projet?', a: [
      'Cela dépend de plusieurs facteurs, dont : le moment de votre tonte; l’ampleur de votre projet; le volume de laine et de travail; le temps d’ourdissage du métier à tisser; ainsi que le nombre de client·e·s devant vous dans la production.',
    ]},
    { id: 'prepare-wool', q: 'Comment dois-je préparer ma laine pour les projets de Laine Pierre?', a: [
      '**Laine Pierre n’accepte pas la laine mouillée ou non triée**. Toute la laine doit être remise sèche et triée. Trier signifie : retirer le ventre, les cuisses, le cou, les crottes et toutes les bordures tachées.',
      'La quantité de matières végétales (foin, bardanes, paille de litière, etc.) doit être faible à moyenne. Notre tolérance aux crottes et au fumier est faible à NULLE.',
    ]},
    { id: 'right-kind', q: 'Ma laine est-elle du bon type?', a: [
      'Nous acceptons la laine de toutes les races, partout au Canada. Nous aimons la laine de toutes les couleurs et de toutes les finesses (en microns). Par contre, il nous faut une longueur de mèche minimale de 5 à 7,5 cm (2 à 3 po) et maximale de 15 cm (6 po).',
    ]},
    { id: 'pack-label', q: 'Comment dois-je emballer et étiqueter ma laine?', a: [
      'Emballez votre laine sèche dans des sacs de plastique transparents adaptés à la quantité de laine que vous envoyez.',
      'N’UTILISEZ PAS de sacs de moulée ou de sacs d’engrais pour emballer votre laine.',
    ]},
    { id: 'information', q: 'Quels renseignements dois-je vous fournir?', a: [
      'Votre nom et le nom de votre ferme; votre adresse et vos coordonnées; le numéro d’identification de votre troupeau ou de votre site; la ou les races et le nombre de moutons; la date de la tonte et le nom de votre tondeur·euse; la répartition entre brebis, béliers et agneaux; ainsi que tout traitement, bain parasiticide ou médicament administré.',
    ]},
    { id: 'deposit', q: 'Dois-je verser un dépôt à Laine Pierre?', a: [
      'Un dépôt non remboursable de 50 % de la valeur de votre projet est exigé à la livraison des matériaux à Laine Pierre et pour réserver votre place au calendrier de production de l’usine.',
      'Le 50 % restant est payable une fois votre projet terminé (les frais de conception et les finitions sur mesure s’ajoutent aux frais de transformation). La livraison du ou des produits finaux se fait après réception du paiement final.',
    ]},
    { id: 'cant-be-processed', q: 'Et si ma laine ne peut pas être transformée?', a: [
      'Les éleveur·euse·s seront toujours avisé·e·s si leur laine est refusée, et on leur en expliquera la raison.',
      'Liz a le dernier mot sur la qualité de la laine reçue et sur son admissibilité à un projet. Nous n’acceptons pas la laine mouillée ou non triée. Consultez « [Comment dois-je préparer ma laine](#prepare-wool)? » pour les détails.',
      'Aucun remboursement ni aucune compensation ne sont offerts pour la laine refusée. Triez votre laine, s’il vous plaît!',
    ]},
  ],
  ctaLabel: 'Prêt·e à nous contacter?',
  ctaBody: 'Écrivez à la filature par la page Collaborer et parlez-nous de votre troupeau.',
  cta: 'Écrire à la filature →',
  ctaRoute: 'collaborate',
};

en.faqWoolStudy = {
  eyebrow: 'FAQ · The Canadian Wool Study',
  h1: 'Frequently asked questions about the study.',
  preamble: 'Thank you for your interest in joining the Laine Pierre Canadian Wool Study. Before completing our form with your personal information, read these **Frequently Asked Questions** to see if the study is right for you.',
  items: [
    { id: 'eligible', q: 'Am I eligible to participate in the Laine Pierre Canadian Wool Study?', a: [
      'We are currently accepting wool of all breeds, Canada-wide, and will become more selective over time.',
    ]},
    { id: 'membership', q: 'Do I need to be a member of *Les Éleveurs d’ovins du Québec* or the *Canadian Cooperative Wool Growers* to take part in the Laine Pierre Canadian Wool Study?', a: [
      'No, but do let us know if you are a member either, or another professional organization.',
    ]},
    { id: 'hobby-commercial', q: 'Are commercial farms and hobby flocks both welcome?', a: [
      'Commercial sized flocks are preferred.',
    ]},
    { id: 'how-much', q: 'How much wool do I need to send?', a: [
      'Samples should be a minimum of 3kg (6.5 lbs) to a maximum of 5kg (11lbs.). One breed per submission. No second clip or lamb’s wool, please. It’s too short for this study.',
      'Include shearing info: When; what season; weather conditions; how often; and your shearer’s name & contact details – if possible.',
    ]},
    { id: 'prepare-wool', q: 'How must I prepare my wool?', a: [
      'All wool must be submitted dry and skirted. **We cannot accept unskirted wool**. Skirted means: Removal of belly, britch, neck, tags/dags, and stained edges.',
      'The amount of vegetable matter (hay, burrs, straw from barn raising) must be Low-to-Medium and dags / manure must be skirted with a tolerance of Low to NONE.',
    ]},
    { id: 'right-kind', q: 'Is my wool the right kind?', a: [
      'We’re interested in all colours of wool and all micron ranges. Staple length minimums of 2 to 3 inches (5 – 7.5cm).',
    ]},
    { id: 'pack-label', q: 'How should I pack and label my wool?', a: [
      'Send your submission to the Laine Pierre Canadian Wool Study in a plastic bag. Use one bag per breed: minimum of 3kg (6.5 lbs) to a maximum of 5kg (11lbs) per bag.',
      '**DO NOT USE** feed bags or fertilizer bags for your submission.',
    ]},
    { id: 'information', q: 'What information do I have to give you?', a: [
      'The form asks you for: your name and the name of your farm, your address and contact details; the identification number of your flock or site; the breed(s) and number of sheep; the date of shearing and the name of the person who sheared; the distribution between ewes, rams and lambs; any treatment, parasiticide bath or medication administered; as well as your consent, on the data sharing form, to the publication of the study.',
    ]},
    { id: 'what-i-get', q: 'What do I get out of joining the study?', a: [
      'Participating farmers will receive their own fibre’s test results by email; their or their farm’s name is recognized in the study (we can also anonymise your participation).',
    ]},
    { id: 'not-make-cut', q: 'What if my wool doesn’t make the cut?', a: [
      'Liz makes all decisions about whether a submission is good enough to be studied. Please see “[How must I prepare my wool?](#prepare-wool)” for details.',
      'Farmers will be notified if wool is rejected and told why. There are no reimbursements or compensation of any kind for wool that gets rejected. Please skirt your wool!',
    ]},
    { id: 'rejected-wool', q: 'What happens to rejected wool?', a: [
      'Local recycling loves our rejected wool for compost.',
    ]},
  ],
  signoff: ['Thanks for your interest in the Laine Pierre Canadian Wool Study!', 'Best wishes,', 'The folks at Laine Pierre', 'The Centre for Excellence in Textile Innovation'],
  ctaLabel: 'Ready to join?',
  ctaBody: 'The producer welcome form takes about ten minutes. There are no wrong answers.',
  cta: 'Go to the study form →',
  ctaRoute: 'wool-study',
  otherFaqPre: 'Looking to have your wool processed instead? Read the ',
  otherFaqLink: 'FAQ for farmers',
  otherFaqPost: '.',
  otherFaqRoute: 'faq-farmers',
};

fr.faqWoolStudy = {
  eyebrow: 'FAQ · L’Étude sur la laine canadienne',
  h1: 'Foire aux questions sur l’étude.',
  preamble: 'Merci de l’intérêt que vous portez à l’Étude sur la laine canadienne de Laine Pierre. Avant de remplir le formulaire avec vos renseignements personnels, consultez notre **Foire aux questions** pour voir si l’étude vous convient.',
  items: [
    { id: 'eligible', q: 'Suis-je admissible à l’Étude sur la laine canadienne de Laine Pierre?', a: [
      'Nous acceptons présentement la laine de toutes les races, partout au Canada. Nos critères deviendront plus sélectifs avec le temps.',
    ]},
    { id: 'membership', q: 'Dois-je être membre des *Éleveurs d’ovins du Québec* ou de la *Canadian Cooperative Wool Growers* pour participer à l’Étude sur la laine canadienne de Laine Pierre?', a: [
      'Non. Dites-le-nous quand même si vous êtes membre de l’une ou l’autre, ou d’une autre organisation professionnelle.',
    ]},
    { id: 'hobby-commercial', q: 'Les fermes commerciales et les troupeaux d’agrément sont-ils tous les deux les bienvenus?', a: [
      'Nous privilégions les troupeaux de taille commerciale.',
    ]},
    { id: 'how-much', q: 'Quelle quantité de laine dois-je envoyer?', a: [
      'Les échantillons devraient peser au minimum 3 kg (6,5 lb) et au maximum 5 kg (11 lb). Une seule race par envoi. Pas de laine de deuxième tonte ni de laine d’agneau, s’il vous plaît : elle est trop courte pour cette étude.',
      'Joignez les renseignements sur la tonte : la date; la saison; les conditions météo; la fréquence des tontes; ainsi que le nom et les coordonnées de la personne qui a tondu, si possible.',
    ]},
    { id: 'prepare-wool', q: 'Comment dois-je préparer ma laine?', a: [
      'Toute la laine doit nous parvenir sèche et triée (*skirted*). **Nous ne pouvons pas accepter de laine non triée**. Trier veut dire : retirer le ventre, les cuisses, le cou, les crottes et les bordures tachées.',
      'La quantité de matières végétales (foin, bardanes, paille de litière) doit être faible à moyenne, et les crottes et le fumier doivent être retirés au triage, avec une tolérance de faible à AUCUNE.',
    ]},
    { id: 'right-kind', q: 'Ma laine est-elle du bon type?', a: [
      'Toutes les couleurs de laine nous intéressent, et toutes les finesses (en microns) aussi. La longueur de mèche doit être d’au moins 2 à 3 pouces (5 à 7,5 cm).',
    ]},
    { id: 'pack-label', q: 'Comment dois-je emballer et étiqueter ma laine?', a: [
      'Faites parvenir votre échantillon à l’Étude sur la laine canadienne de Laine Pierre dans un sac de plastique. Un sac par race : au minimum 3 kg (6,5 lb) et au maximum 5 kg (11 lb) par sac.',
      '**N’UTILISEZ PAS** de sacs de moulée ni de sacs d’engrais pour votre envoi.',
    ]},
    { id: 'information', q: 'Quels renseignements dois-je vous fournir?', a: [
      'Le formulaire vous demande : votre nom et celui de votre ferme, votre adresse et vos coordonnées; le numéro d’identification de votre troupeau ou de votre site; la ou les races et le nombre de moutons; la date de la tonte et le nom de la personne qui a tondu; la répartition entre brebis, béliers et agneaux; tout traitement, bain parasiticide ou médicament administré; ainsi que votre consentement, sur le formulaire de partage des données, à la publication de l’étude.',
    ]},
    { id: 'what-i-get', q: 'Qu’est-ce que ça me donne de participer à l’étude?', a: [
      'Les éleveurs et éleveuses qui participent recevront par courriel les résultats d’analyse de leur propre fibre, et leur nom ou celui de leur ferme sera mentionné dans l’étude (nous pouvons aussi rendre votre participation anonyme).',
    ]},
    { id: 'not-make-cut', q: 'Et si ma laine n’est pas retenue?', a: [
      'C’est Liz qui décide si un échantillon est d’assez bonne qualité pour l’étude. Voyez « [Comment dois-je préparer ma laine?](#prepare-wool) » pour les détails.',
      'Nous informerons les éleveurs et éleveuses dont la laine est refusée, et nous leur expliquerons pourquoi. Aucun remboursement ni aucune compensation d’aucune sorte n’est versé pour la laine refusée. Triez votre laine, s’il vous plaît!',
    ]},
    { id: 'rejected-wool', q: 'Qu’arrive-t-il à la laine refusée?', a: [
      'Le compostage local en raffole.',
    ]},
  ],
  signoff: ['Merci de votre intérêt pour l’Étude sur la laine canadienne de Laine Pierre!', 'Au plaisir,', 'L’équipe de Laine Pierre', 'Centre d’excellence en innovation textile'],
  ctaLabel: 'Prêt·e à participer?',
  ctaBody: 'Le formulaire d’accueil des producteurs prend une dizaine de minutes. Il n’y a pas de mauvaises réponses.',
  cta: 'Aller au formulaire de l’étude →',
  ctaRoute: 'wool-study',
  otherFaqPre: 'Vous souhaitez plutôt faire transformer votre laine? Consultez la ',
  otherFaqLink: 'FAQ pour les éleveur·euse·s',
  otherFaqPost: '.',
  otherFaqRoute: 'faq-farmers',
};

/* Cross-links used on existing pages + footer */
en.nav.faqFarmers = 'Farmers FAQ';
fr.nav.faqFarmers = 'FAQ éleveur·euse·s';
en.woolStudy.faqPre = 'Before you fill in the form, read the ';
en.woolStudy.faqLink = 'Canadian Wool Study FAQ';
en.woolStudy.faqPost = ' to make sure the study is right for you.';
fr.woolStudy.faqPre = 'Avant de remplir le formulaire, consultez la ';
fr.woolStudy.faqLink = 'FAQ de l’Étude sur la laine canadienne';
fr.woolStudy.faqPost = ' pour vérifier que l’étude vous convient.';
en.collaborate.faqPre = 'Farmer with wool to process? Read the ';
en.collaborate.faqLink = 'FAQ for farmers';
en.collaborate.faqPost = ' before you write.';
fr.collaborate.faqPre = 'Éleveur·euse avec de la laine à transformer? Consultez la ';
fr.collaborate.faqLink = 'FAQ pour les éleveur·euse·s';
fr.collaborate.faqPost = ' avant d’écrire.';
en.faqCommon = { indexLabel: 'Questions' };
fr.faqCommon = { indexLabel: 'Questions' };

/* ------------------------------------------------------------------
   Limited edition — the one consumer-facing surface on the site besides
   the care card. Checkout register: what it is, what it costs, what
   arrives, where it ships. No lifestyle copy.
   ------------------------------------------------------------------ */
en.edition = {
  eyebrow: 'Limited edition',
  h1: 'Fifty throws, direct from the mill.',
  standfirst: 'Anni is woven in Val-des-Sources on the only 300 cm full-width digital Jacquard loom in production in North America. Fifty throws from the first run are being sold direct, in the three patterns held in stock.',
  badges: ['50 throws', 'Three patterns', 'Ships within Canada'],
  by: 'Woven at Val-des-Sources by Laine Pierre',
  patternWord: 'Pattern',
  descLabel: 'Description',
  trust: [
    'Woven, finished and boxed at the mill in Val-des-Sources.',
    'Ships within Canada.',
    'The whole edition ships on 11 December, direct from the mill.',
  ],
  priceLabel: 'Price',
  price: '$597',
  currency: 'CAD',
  priceNote: 'Taxes and shipping calculated at checkout.',
  buyCta: 'Buy a throw →',
  buyNote: 'Checkout is handled by Stripe.',
  goneTitle: 'This pattern is gone.',
  goneBody: 'Its run is sold out. Choose another pattern above, or write to info@lainepierre.com to hear about the next weaving.',
  pendingTitle: 'The sale has not opened yet.',
  pendingBody: 'Write to info@lainepierre.com and we will tell you when it does.',
  patternsLabel: 'Choose at checkout',
  patternsNote: 'Herringbone, Rosepath and Houndstooth, each woven in its own short run from the edition of fifty. First come; when a pattern is gone it closes on its own.',
  galleryLabel: 'The fabric, up close',
  closeH2: 'Fifty, then the loom moves on.',
  closeBody: 'Each throw is woven, washed, finished and checked at Val-des-Sources before it is boxed. When the fifty are gone this page closes.',
  specLabel: 'What arrives',
  spec: [
    ['Size', 'Throw — 130 × 180 cm (51 × 71 in). Wool is a natural product; finished dimensions vary by up to 3%.'],
    ['Fibre content', '75% wool / 25% alpaca by mass'],
    ['Warp', '50% alpaca / 50% wool. Natural white, undyed.'],
    ['Weft', '100% wool. Grey.'],
    ['Origin', 'Wool grown in Canada. Scoured and spun in Alberta. Woven and finished in Val-des-Sources, Québec — Product of Canada.'],
    ['Loom', 'Picanol Ultimax, 300 cm beam, Bonas Jacquard head: 3,540 hook positions, 1,770 engaged'],
    ['Care', 'Air in sunlight to refresh. Hand wash lukewarm if needed; dry flat, blocked to shape. A bilingual care card ships with every throw.'],
    ['Flammability', 'Does not ignite — every specimen, all three patterns. CAN/CGSB-4.2 No. 27.5-2023, tested 4 September 2026.'],
  ],
  careLabel: 'Care',
  shipLabel: 'Shipping and returns',
  ship: [
    ['Ships to', 'Canada only'],
    ['Cost', 'Calculated at checkout by destination'],
    ['Dispatch', 'The whole edition ships direct from the mill at Val-des-Sources on 11 December, whenever it was ordered. You get a confirmation with tracking when your throw leaves.'],
    ['Returns', 'Unused and in its original packaging, within 30 days. Write to info@lainepierre.com before sending anything back.'],
  ],
  whyLabel: 'Why Canada only',
  why: 'Tariffs make a single throw expensive to send across a border and hard to price honestly once duty is added. Buyers outside Canada are better served through the trade route below.',
  tradeLead: 'Buying for a shop, a studio or a hotel?',
  tradeBody: 'Trade pricing, the full spec sheet, swatches and custom weaving all run through the Anni page.',
  tradeCta: 'Anni for trade →',
};

fr.edition = {
  eyebrow: 'Édition limitée',
  h1: 'Cinquante jetés, directement de la filature.',
  standfirst: 'Anni est tissé à Val-des-Sources sur le seul métier Jacquard numérique de 300 cm pleine largeur en production en Amérique du Nord. Cinquante jetés de la première série sont vendus directement, dans les trois motifs gardés en stock.',
  badges: ['50 jetés', 'Trois motifs', 'Livraison au Canada'],
  by: 'Tiss\u00e9 \u00e0 Val-des-Sources par Laine Pierre',
  patternWord: 'Motif',
  descLabel: 'Description',
  trust: [
    'Tiss\u00e9, fini et emball\u00e9 \u00e0 la filature de Val-des-Sources.',
    'Livraison au Canada.',
    'Toute l’édition part le 11 décembre, directement de la filature.',
  ],
  priceLabel: 'Prix',
  price: '597 $',
  currency: 'CA',
  priceNote: 'Taxes et livraison calculées à la caisse.',
  buyCta: 'Acheter un jeté →',
  buyNote: 'Le paiement est traité par Stripe.',
  goneTitle: 'Ce motif est épuisé.',
  goneBody: 'Sa série est vendue. Choisissez un autre motif ci-dessus, ou écrivez à info@lainepierre.com pour connaître le prochain tissage.',
  pendingTitle: 'La vente n’est pas encore ouverte.',
  pendingBody: 'Écrivez à info@lainepierre.com et nous vous préviendrons à l’ouverture.',
  patternsLabel: 'Choisir à la caisse',
  patternsNote: 'Chevron brisé, Rosepath et pied-de-poule, chacun tissé en courte série au sein de l’édition de cinquante. Premier arrivé, premier servi ; un motif épuisé ferme de lui-même.',
  galleryLabel: 'Le tissu, de pr\u00e8s',
  closeH2: 'Cinquante jet\u00e9s, puis le m\u00e9tier passe \u00e0 autre chose.',
  closeBody: 'Chaque jet\u00e9 est tiss\u00e9, lav\u00e9, fini et v\u00e9rifi\u00e9 \u00e0 Val-des-Sources avant d\u2019\u00eatre emball\u00e9. Les cinquante \u00e9coul\u00e9s, cette page ferme.',
  specLabel: 'Ce que vous recevez',
  spec: [
    ['Dimensions', 'Jeté — 130 × 180 cm (51 × 71 po). La laine est un produit naturel ; les dimensions finies varient jusqu’à 3 %.'],
    ['Composition', '75 % laine / 25 % alpaga en masse'],
    ['Chaîne', '50 % alpaga / 50 % laine. Blanc naturel, non teint.'],
    ['Trame', '100 % laine. Gris.'],
    ['Origine', 'Laine cultivée au Canada. Lavée et filée en Alberta. Tissée et finie à Val-des-Sources (Québec) — Produit du Canada.'],
    ['Métier', 'Picanol Ultimax, ensouple de 300 cm, tête Jacquard Bonas : 3 540 positions de crochet, 1 770 engagées'],
    ['Entretien', 'Aérer au soleil pour rafraîchir. Laver à la main à l’eau tiède au besoin ; sécher à plat, remis en forme. Une carte d’entretien bilingue accompagne chaque jeté.'],
    ['Inflammabilité', 'Ne s’enflamme pas — tous les spécimens, les trois motifs. CAN/CGSB-4.2 n° 27.5-2023, testé le 4 septembre 2026.'],
  ],
  careLabel: 'Entretien',
  shipLabel: 'Livraison et retours',
  ship: [
    ['Livraison', 'Canada seulement'],
    ['Coût', 'Calculé à la caisse selon la destination'],
    ['Expédition', 'Toute l’édition part directement de la filature de Val-des-Sources le 11 décembre, quelle que soit la date de commande. Vous recevez une confirmation avec suivi au départ de votre jeté.'],
    ['Retours', 'Non utilisé et dans son emballage d’origine, dans les 30 jours. Écrivez à info@lainepierre.com avant tout renvoi.'],
  ],
  whyLabel: 'Pourquoi le Canada seulement',
  why: 'Les tarifs douaniers rendent l’envoi d’un seul jeté coûteux à l’étranger et difficile à afficher honnêtement une fois les droits ajoutés. Les acheteurs hors Canada passent par la voie professionnelle ci-dessous.',
  tradeLead: 'Vous achetez pour une boutique, un atelier ou un hôtel ?',
  tradeBody: 'Les prix professionnels, la fiche technique, les échantillons et le tissage sur mesure passent tous par la page Anni.',
  tradeCta: 'Anni pour les professionnels →',
};

/* The limited edition leads the Cloth group while the sale is open. */
en.nav.groups[0].items.unshift({ id: 'edition', label: 'Limited edition', note: 'Fifty throws, direct from the mill' });
fr.nav.groups[0].items.unshift({ id: 'edition', label: 'Édition limitée', note: 'Cinquante jetés, directement de la filature' });
en.footer.links.edition = 'Limited edition';
fr.footer.links.edition = 'Édition limitée';


/* ------------------------------------------------------------------
   Scarves — the second consumer surface. Same cloth as Anni, cut from
   warp ends too short for a blanket, so the copy borrows the throw's
   spec rather than inventing a second story. Checkout register.

   patterns[] is local to this page: the throw photography is all
   blanket-scale and reads wrong beside a scarf, so the scarf shoot has
   its own set. Portrait frames, because a scarf is a tall object.
   ------------------------------------------------------------------ */
en.scarf = {
  eyebrow: 'Scarves',
  h1: 'Anni scarves, from the ends of the warp.',
  standfirst: 'When a length of Anni comes off the loom too short for a blanket, it becomes a scarf. The same fabric, woven, washed and finished at Val-des-Sources, then merrow-edged on all four sides.',
  badges: ['A short run', 'Three patterns', 'Hand delivered in Toronto and Montréal'],
  by: 'Woven at Val-des-Sources by Laine Pierre',
  patternWord: 'Pattern',
  descLabel: 'Description',
  trust: [
    'Woven, finished and boxed at the mill in Val-des-Sources.',
    'Free hand delivery in Toronto and Montréal on orders placed by 18 December.',
    '$25 flat shipping anywhere else in Canada.',
  ],
  priceLabel: 'Price',
  price: '$145',
  currency: 'CAD',
  priceNote: 'Taxes and delivery calculated at checkout.',
  buyCta: 'Buy a scarf →',
  buyNote: 'Checkout is handled by Stripe. Hand delivery or shipping is chosen there.',
  goneTitle: 'This pattern is gone.',
  goneBody: 'Its run is sold out. Choose another pattern above, or write to info@lainepierre.com to hear about the next one.',
  pendingTitle: 'The sale has not opened yet.',
  pendingBody: 'Write to info@lainepierre.com and we will tell you when it does.',
  patternsNote: 'Herringbone, houndstooth and Rosepath, cut from the same Anni cloth as the throws. Each is a short run; when a pattern is gone it closes on its own.',
  galleryLabel: 'The fabric, up close',
  closeH2: 'What the blankets left behind.',
  closeBody: 'Each scarf comes off the end of an Anni warp — too short for a blanket, too good to put back in the bin. When the run is gone this page closes.',
  specLabel: 'What arrives',
  spec: [
    ['Size', ''],
    ['Fabric', 'Anni — the same wool woven for the throws.'],
    ['Fibre content', '75% wool / 25% alpaca by mass'],
    ['Warp', '50% alpaca / 50% wool. Natural white, undyed.'],
    ['Weft', '100% wool. Grey.'],
    ['Edge', 'Merrow-finished on all four sides in undyed yarn.'],
    ['Origin', 'Wool grown in Canada. Scoured and spun in Alberta. Woven and finished in Val-des-Sources, Québec — Product of Canada.'],
  ],
  careLabel: 'Care',
  care: 'Air in sunlight to refresh. Hand wash lukewarm if needed; dry flat, blocked to shape. A bilingual care card ships with every scarf.',
  shipLabel: 'Delivery',
  ship: [
    ['Toronto and Montréal', 'Hand delivered before Christmas on orders placed by Thursday 18 December. No charge.'],
    ['Rest of Canada', '$25 flat, shipped from the mill.'],
    ['After 18 December', 'Orders still ship at $25 flat, but delivery before Christmas is no longer promised.'],
  ],
  whyLabel: 'Why Canada only',
  why: 'Tariffs make a single parcel expensive to send across a border and hard to price honestly once duty is added. Buyers outside Canada are better served through the trade route below.',
  tradeLead: 'Buying for a shop, a studio or a hotel?',
  tradeBody: 'Trade pricing, the full spec sheet, swatches and custom weaving all run through the Anni page.',
  tradeCta: 'Anni for trade →',
  patterns: [
    {
      id: 'herringbone',
      name: 'Herringbone',
      character: 'The chevron at scarf scale, the twill reversing every few threads.',
      lead: '/img/anni/anni-scarf-herringbone-01.jpg',
      leadAlt: 'The herringbone scarf wrapped once and hanging over a black coat.',
      shots: [
        { src: '/img/anni/anni-scarf-herringbone-02.jpg', alt: 'The herringbone scarf hung full length from a branch over snow.' },
        { src: '/img/anni/anni-scarf-herringbone-03.jpg', alt: 'The herringbone weave close up, the chevron running across the width.' },
        { src: '/img/anni/anni-scarf-herringbone-04.jpg', alt: 'A fold of the herringbone scarf showing the merrow edge in undyed yarn.' },
        { src: '/img/anni/anni-scarf-herringbone-05.jpg', alt: 'The herringbone scarf looped around a pine trunk at the mill.' },
      ],
    },
    {
      id: 'houndstooth',
      name: 'Houndstooth',
      character: 'The check brought down from blanket scale to something that sits at the neck.',
      lead: '/img/anni/anni-scarf-houndstooth-01.jpg',
      leadAlt: 'The houndstooth scarf draped over a black coat, the check running the full length.',
      shots: [
        { src: '/img/anni/anni-scarf-houndstooth-02.jpg', alt: 'The houndstooth scarf from a second angle, the collar turned over.' },
        { src: '/img/anni/anni-scarf-houndstooth-03.jpg', alt: 'The houndstooth scarf wrapped close at the neck.' },
        { src: '/img/anni/anni-scarf-houndstooth-04.jpg', alt: 'The houndstooth check close up against the merrow edge.' },
      ],
    },
    {
      id: 'rosepath',
      name: 'Rosepath',
      character: 'A speckled grey face over a plain cream back — the cell structure broken down to a scatter at this scale.',
      lead: '/img/anni/anni-scarf-rosepath-01.jpg',
      leadAlt: 'The Rosepath scarf folded back on itself, showing the speckled face and the cream reverse.',
      shots: [
        { src: '/img/anni/anni-scarf-rosepath-02.jpg', alt: 'A folded corner of the Rosepath scarf against bare winter trees.' },
        { src: '/img/anni/anni-scarf-rosepath-03.jpg', alt: 'The Rosepath scarf doubled over, both faces and the merrow edge visible.' },
        { src: '/img/anni/anni-scarf-rosepath-04.jpg', alt: 'The Rosepath weave close up, the grey and cream scatter filling the frame.' },
      ],
    },
  ],
};

fr.scarf = {
  eyebrow: 'Foulards',
  h1: 'Des foulards Anni, taillés en fin de chaîne.',
  standfirst: 'Quand une longueur d’Anni sort du métier trop courte pour une couverture, elle devient un foulard. Le même tissu, tissé, lavé et fini à Val-des-Sources, puis surjeté sur les quatre côtés.',
  badges: ['Courte série', 'Trois motifs', 'Livré en main propre à Toronto et à Montréal'],
  by: 'Tissé à Val-des-Sources par Laine Pierre',
  patternWord: 'Motif',
  descLabel: 'Description',
  trust: [
    'Tissé, fini et emballé à la filature de Val-des-Sources.',
    'Livraison en main propre sans frais à Toronto et à Montréal pour toute commande passée d’ici le 18 décembre.',
    'Livraison à 25 $ partout ailleurs au Canada.',
  ],
  priceLabel: 'Prix',
  price: '145 $',
  currency: 'CA',
  priceNote: 'Taxes et livraison calculées à la caisse.',
  buyCta: 'Acheter un foulard →',
  buyNote: 'Le paiement est traité par Stripe. Le mode de livraison se choisit là.',
  goneTitle: 'Ce motif est épuisé.',
  goneBody: 'Sa série est vendue. Choisissez un autre motif ci-dessus, ou écrivez à info@lainepierre.com pour connaître le prochain.',
  pendingTitle: 'La vente n’est pas encore ouverte.',
  pendingBody: 'Écrivez à info@lainepierre.com et nous vous préviendrons à l’ouverture.',
  patternsNote: 'Chevron brisé, pied-de-poule et Rosepath, taillés dans le même tissu Anni que les jetés. Chaque motif est une courte série ; un motif épuisé ferme de lui-même.',
  galleryLabel: 'Le tissu, de près',
  closeH2: 'Ce que les couvertures ont laissé.',
  closeBody: 'Chaque foulard sort de la fin d’une chaîne Anni — trop court pour une couverture, trop beau pour le bac. La série écoulée, cette page ferme.',
  specLabel: 'Ce que vous recevez',
  spec: [
    ['Dimensions', ''],
    ['Tissu', 'Anni — la même laine que celle des jetés.'],
    ['Composition', '75 % laine / 25 % alpaga en masse'],
    ['Chaîne', '50 % alpaga / 50 % laine. Blanc naturel, non teint.'],
    ['Trame', '100 % laine. Gris.'],
    ['Lisière', 'Surjetée sur les quatre côtés en fil écru.'],
    ['Origine', 'Laine cultivée au Canada. Lavée et filée en Alberta. Tissée et finie à Val-des-Sources (Québec) — Produit du Canada.'],
  ],
  careLabel: 'Entretien',
  care: 'Aérer au soleil pour rafraîchir. Laver à la main à l’eau tiède au besoin ; sécher à plat, remis en forme. Une carte d’entretien bilingue accompagne chaque foulard.',
  shipLabel: 'Livraison',
  ship: [
    ['Toronto et Montréal', 'Livré en main propre avant Noël pour toute commande passée d’ici le jeudi 18 décembre. Sans frais.'],
    ['Ailleurs au Canada', '25 $ fixe, expédié depuis la filature.'],
    ['Après le 18 décembre', 'Les commandes partent toujours à 25 $, mais la livraison avant Noël n’est plus garantie.'],
  ],
  whyLabel: 'Pourquoi le Canada seulement',
  why: 'Les tarifs douaniers rendent l’envoi d’un seul colis coûteux à l’étranger et difficile à afficher honnêtement une fois les droits ajoutés. Les acheteurs hors Canada passent par la voie professionnelle ci-dessous.',
  tradeLead: 'Vous achetez pour une boutique, un atelier ou un hôtel ?',
  tradeBody: 'Les prix professionnels, la fiche technique, les échantillons et le tissage sur mesure passent tous par la page Anni.',
  tradeCta: 'Anni pour les professionnels →',
  patterns: [
    {
      id: 'herringbone',
      name: 'Chevron brisé',
      character: 'Le chevron à l’échelle du foulard, le sergé s’inversant tous les quelques fils.',
      lead: '/img/anni/anni-scarf-herringbone-01.jpg',
      leadAlt: 'Le foulard à chevron brisé enroulé une fois et retombant sur un manteau noir.',
      shots: [
        { src: '/img/anni/anni-scarf-herringbone-02.jpg', alt: 'Le foulard à chevron brisé suspendu de toute sa longueur à une branche, au-dessus de la neige.' },
        { src: '/img/anni/anni-scarf-herringbone-03.jpg', alt: 'Le tissu à chevron brisé de près, le chevron courant sur la largeur.' },
        { src: '/img/anni/anni-scarf-herringbone-04.jpg', alt: 'Un pli du foulard à chevron brisé montrant la lisière surjetée en fil écru.' },
        { src: '/img/anni/anni-scarf-herringbone-05.jpg', alt: 'Le foulard à chevron brisé noué autour d’un pin, à la filature.' },
      ],
    },
    {
      id: 'houndstooth',
      name: 'Pied-de-poule',
      character: 'Le motif ramené de l’échelle de la couverture à celle du cou.',
      lead: '/img/anni/anni-scarf-houndstooth-01.jpg',
      leadAlt: 'Le foulard pied-de-poule drapé sur un manteau noir, le motif courant sur toute la longueur.',
      shots: [
        { src: '/img/anni/anni-scarf-houndstooth-02.jpg', alt: 'Le foulard pied-de-poule sous un autre angle, le col rabattu.' },
        { src: '/img/anni/anni-scarf-houndstooth-03.jpg', alt: 'Le foulard pied-de-poule enroulé près du cou.' },
        { src: '/img/anni/anni-scarf-houndstooth-04.jpg', alt: 'Le pied-de-poule de près contre la lisière surjetée.' },
      ],
    },
    {
      id: 'rosepath',
      name: 'Rosepath',
      character: 'Une face grise moucheterée sur un envers crème uni — la structure en cellules réduite à un semis à cette échelle.',
      lead: '/img/anni/anni-scarf-rosepath-01.jpg',
      leadAlt: 'Le foulard Rosepath replié sur lui-même, montrant la face mouchetée et l’envers crème.',
      shots: [
        { src: '/img/anni/anni-scarf-rosepath-02.jpg', alt: 'Un coin plié du foulard Rosepath devant des arbres d’hiver dénudés.' },
        { src: '/img/anni/anni-scarf-rosepath-03.jpg', alt: 'Le foulard Rosepath replié en deux, les deux faces et la lisière surjetée visibles.' },
        { src: '/img/anni/anni-scarf-rosepath-04.jpg', alt: 'Le tissu Rosepath de près, le semis gris et crème remplissant le cadre.' },
      ],
    },
  ],
};

/* Scarves sit under the limited edition in the Cloth group. */
en.nav.groups[0].items.splice(1, 0, { id: 'scarf', label: 'Scarves', note: 'Anni fabric, $145' });
fr.nav.groups[0].items.splice(1, 0, { id: 'scarf', label: 'Foulards', note: 'Tissu Anni, 145 $' });
en.footer.links.scarf = 'Scarves';
fr.footer.links.scarf = 'Foulards';



/* ------------------------------------------------------------------
   Liz Pead, artist — /liz-pead and /fr/liz-pead.

   A move of lizpeadart.format.com, not a rewrite of it. Her site has a
   masthead, a grid of work with no captions, a biography and a CV, and
   nothing else. This carries exactly that and adds no copy of its own:
   no standfirst, no section introductions, no closing pitch. The words
   below are hers.

   Order of the grid follows her site. The one DETAIL frame is kept
   because it is on her site, in the position it holds there.
   ------------------------------------------------------------------ */

/* Slugs only. Her grid shows no titles, so neither does this one, and
   the titles read off the Format filenames are therefore not published
   anywhere a visitor sees — they survive only as alt text, where being
   approximately right is better than being absent. */
const LIZ_WORKS = [
  { slug: 'liz-asquith-saskatchewan', d: [700,566], w: [400,700], alt: 'Asquith, Saskatchewan' },
  { slug: 'liz-daviot-inverness', d: [700,522], w: [400,700], alt: 'Daviot, Inverness, Scotland' },
  { slug: 'liz-hague-sk', d: [700,558], w: [400,700], alt: 'Hague, Saskatchewan' },
  { slug: 'liz-homestead', d: [700,530], w: [400,700], alt: 'Homestead' },
  { slug: 'liz-homestead-detail', d: [1000,699], w: [400,800,1200], alt: 'Homestead, detail' },
  { slug: 'liz-nellie-mcclung', d: [1000,399], w: [400,800,1200], alt: 'Nellie McClung Sowing Seeds in Chatsworth, Ontario, 1873' },
  { slug: 'liz-nellies-stone-field', d: [1000,788], w: [400,800,1200], alt: 'Nellie’s Stone Field' },
  { slug: 'liz-ontario-fields', d: [700,560], w: [400,700], alt: 'Ontario Fields' },
  { slug: 'liz-pearly-watson-go-west', d: [1000,810], w: [400,800,1200], alt: 'Pearly Watson, Go West' },
  { slug: 'liz-port-hope', d: [1000,805], w: [400,800,1200], alt: 'Port Hope' },
  { slug: 'liz-quarry-fields-chatsworth', d: [1000,798], w: [400,800,1200], alt: 'Quarry Fields at Chatsworth' },
  { slug: 'liz-rusty-breezes-wheat-kings', d: [1000,804], w: [400,800,1200], alt: 'Rusty Breezes, Wheat Kings' },
  { slug: 'liz-sls-18-snow-skies', d: [1000,698], w: [400,800,1200], alt: 'Stitched Landscape Series 18, Snow Skies' },
  { slug: 'liz-sls-24-west-of-barrie', d: [1000,683], w: [400,800,1200], alt: 'Stitched Landscape Series 24, West of Barrie, Utopia' },
  { slug: 'liz-sls-27-the-camp', d: [1000,687], w: [400,800,1200], alt: 'Stitched Landscape Series 27, The Camp' },
  { slug: 'liz-sls-36-old-deer', d: [1000,845], w: [400,800,1200], alt: 'Stitched Landscape Series 36, Old Deer, Scotland' },
  { slug: 'liz-sls-38-sheffield-nb', d: [1000,642], w: [400,800,1200], alt: 'Stitched Landscape Series 38, Sheffield, New Brunswick' },
  { slug: 'liz-sls-39-harveys-potato', d: [1000,652], w: [400,800,1200], alt: 'Stitched Landscape Series 39, Harvey’s Big Potato Fields, Spring Bloom' },
  { slug: 'liz-sls-43-loth-helmsdale', d: [1000,656], w: [400,800,1200], alt: 'Stitched Landscape Series 43, Loth, Helmsdale Heath' },
  { slug: 'liz-sls-44-helmsdale-storm', d: [1000,666], w: [400,800,1200], alt: 'Stitched Landscape Series 44, Helmsdale back to Loth, Storm Sky' },
  { slug: 'liz-sls-49-banffshire', d: [1000,682], w: [400,800,1200], alt: 'Stitched Landscape Series 49, Banffshire, Scotland' },
  { slug: 'liz-sls-50-galashiels-stow', d: [1000,656], w: [400,800,1200], alt: 'Stitched Landscape Series 50, Galashiels to Stow' },
  { slug: 'liz-the-gathering', d: [1000,748], w: [400,800,1200], alt: 'The Gathering: I saw my reflection in the snow covered hills' },
  { slug: 'liz-weyburn-farm-saskatchewan', d: [1000,747], w: [400,800,1200], alt: 'Weyburn Farm, Saskatchewan' },
  { slug: 'liz-wild-flowers', d: [700,555], w: [400,700], alt: 'Wild flowers don’t care where they grow' },
];

/* Her CV, section for section as she keeps it — including collections
   and awards under one heading, which is how her page has it. */
const LIZ_CV = [
  { heading: 'education', items: [
    'Ontario College of Art and Design — Bachelor of Fine Art, OCAD Medal Winner, Painting and Drawing 2007. Dean’s List, Honours Distinction.',
    'New Brunswick College of Craft and Design 1990–1995 — Fabric Surface Design; Diploma in Fine Craft, 1993. Textiles; Diploma in Fine Craft, Director’s List, 1995.',
  ] },
  { heading: 'selected exhibitions and residencies', items: [
    'Feb 9 2019 – May 12, 2019 — Power Play: Hockey in Contemporary Canadian Art. Curated by Jaclyn Meloche and organized by the Art Gallery of Windsor, other dates to be confirmed, catalogue forthcoming with Rodman Hall opening Fall 2019. Touring exhibition with other dates to be confirmed, until 2021.',
    'Aug 2018 – Jan 2019 — Hard Twist 13: thread, The Gladstone Hotel Annual Textile Art Exhibition. I am the invited artist and was on the jury.',
    'Sept – Oct 2017 — miniTEX17 juried Textile Triennale of Dansk Tekstillaug (Danish Textile Guild) touring Nikolai Kunst og Design in Kolding DK, Sept 16 – Oct 1, 2018 and Galleri Krebsen in Copenhagen, DK Oct 7th–28, 2018. 3 pieces from Stitched Landscape Series.',
    'Aug 23 2017 – Jan 8, 2018 — Hard Twist 12: Yarn, The Gladstone Hotel Annual Textile Art Exhibition, 26 pieces from the Stitched Landscape Series.',
    'Jan 18, 2017 – ongoing — Pussy Hat Project, in support of the Women’s March on Washington on Jan 21st, 2017, I completed 18 by the 21st for the sister march here in Toronto. Still knitting and I am nearing somewhere near 100 going to USA, across Canada and Europe.',
    'Nov 2016 — “Stitched Landscape Series”, the Gynocratic Art Gallery, online project, curated by Dr. Danielle Hogan.',
    'Aug 24 – Oct 7 2016 — (un)Defined Spaces, exhibition at Lonsdale Gallery with Patrice Charbonneau. 45 landscape works of stitched drawings on industrial metal meshes.',
    'July 11–15, 2016 — Heriot Watt University, Scottish School of Textiles, “Advanced Machine Knitting Techniques.” Galashiels, Scottish Borders, Ursula Rautenbach.',
    'June 21 – 24, 2016 — Weaving and Knitting with Copper Wire. Workshop with Ottawa-area master weaver Sayward Johnson.',
    'Mar 2016 – Apr 2016 — The Great Canadian Tree Warmer Project at Owl Ridge Acres. Exhibited “The Sweetest Game”. 13 knitted hockey jerseys with stitched crests, installed outside in a Maple Sugar Bush.',
    'July – Oct 2015 — Parks Canada, Batoche National Historic Site, Batoche Saskatchewan. One-woman exhibition in the gallery at the Visitor’s Centre of “Louis Riel and the Church at Batoche, 1885” and other works.',
    'November 2014 — World of Threads, Canadian Textile Biennale, Oakville and Mississauga, Nov 1–29. “Louis Riel and The Church at Batoche, 1885”, purchased by the Town of Oakville for the new Sixteen Mile Creek Sports facility.',
    'Sept – Oct 2014 — miniTEX14, juried Triennale exhibition of the Dansk Tekstillaug (Danish Textile Guild) touring exhibition Nikolai Kunst og Design, Kolding, DK and the Rundetaarn in Copenhagen, DK.',
    'May 2014 — Textilsetur Islands — Month-long residency in Blonduos exploring history, patterns and materials of Icelandic art and textiles. Awards: Ontario Arts Council International Residency award ($1500), Toronto Arts Council Project Grant ($5000).',
    'Jan 16 – Feb 28, 2014 — Breaking the Ice, Estevan Art Gallery and Museum, solo exhibition of large-scale recycled hockey gear installation paintings, including “Louis Riel and the Church at Batoche, 1885” and the sound-sculptural piece “Riel on Ice.”',
    'April 29 2010 – June 10 2010 — “HockeyTown,” Art Gallery of Southwestern Manitoba, Brandon, MB, at the 2009 Mastercard Memorial Cup. Circulated by MacLaren Art Centre, Barrie, ON.',
  ] },
  { heading: 'selected publications', items: [
    'The Hockey News, Matt Larkin (March 13, 2016). Interview about my work and the new work at the Sixteen Mile Arena Complex, “Louis Riel and the Church at Batoche”.',
    'Toronto Star, Michael Woods, Sports Section, “The Art of Hockey”, pg S4–S5, March 17, 2012.',
    'The New York Times. How Flin Flon Explains the World: Street Hockey and Bill Barilko. Dave Bidini. Hockey blog, Sept 30, 2010.',
    'Bidini, Dave + Fraser, Sandra; HOCKEYTOWN / Liz Pead, Liss Platt, Leah Modigliani, 16 pages, MacLaren Art Centre co-published with Art Gallery of Southwestern Manitoba and the Latcham Gallery, 2010. ISBN 978-0-9813871-1-6.',
    'Toronto Star, E16 Hockey As Art, Galleries Probe the Nation’s Pastime. Peter Goddard, Saturday, December 13th, 2008.',
  ] },
  { heading: 'selected collections and awards', items: [
    'Björninn Hockey, Egilshollin. Reykjavik Iceland',
    'Skautafélag Akureyrar, Akureyri, Iceland.',
    'Canadian Embassy to Iceland, Reykjavik, Iceland.',
    'Chine Drive Public School, Toronto.',
    'Adam Beck Public School, Toronto, Ontario.',
    'Clinton St. Public School, Toronto, Ontario.',
    'IESO, Toronto.',
    'Paliare Roland, Toronto.',
    'McCarthy’s, Toronto.',
    'IcePlex Arena, Winnipeg, Manitoba.',
    'Skautafélag Reykjavikur, Reykjavík, Iceland.',
    'The Donovan Collection, St. Michael’s College, University of Toronto.',
    'Town of Oakville, Sixteen Mile Sports Complex, Oakville, Ontario.',
    'Mary Diamond Butts Award for Excellence in Embroidery, Craft Ontario (2017)',
    'Toronto Art Council Project Grant Award $5000.00 (2014)',
    'Ontario Arts Council International Residency Award $1500.00 (2014)',
    'National Art Museum of Sport — Honourable Mention, International Juried Sport in Art Competition. Indiana State University at Purdue. (2010)',
    'OCADU — Medal in Drawing and Painting, BFA, Distinction Honours. (2007)',
  ] },
];

en.artist = {
  name: 'Liz Pead',
  excerpt: 'Founder of Laine Pierre and a master weaver, she makes Canadian landscape installations from just about anything she can get her hands on including recycled hockey gear, wool, thread, and sometimes oil paint.',
  jump: [{ to: 'liz-biography', label: 'Full bio' }, { to: 'liz-cv', label: 'CV' }],
  works: LIZ_WORKS,
  bioLabel: 'biography',
  bio: [
    'Liz Pead graduated from New Brunswick College of Craft and Design in 1993 Fabric Surface Design and 1995 Textiles. In 2007 she completed her BFA at OCADU as the Medal Winner in Drawing and Painting. She makes Canadian landscape installations from just about anything she can get her hands on including recycled hockey gear, wool, thread, and sometimes oil paint. She has a dirty little ink drawing habit.',
    'Liz plays ice hockey and has spent a lot of time in Iceland, playing hockey and being inspired by the landscape and artists that live there. In October 2013, she completed her Icelandic ‘Hattrick’; all three National Ice Hockey Arenas have her work in their collections. In May 2014, she went to Blönduós, Northern Iceland for a month-long residency at TextileSetur, researching traditional Icelandic materials, techniques and patterning.',
    'Recent explorations use textile as extended paint, exploring landscapes through drawing with thread on knitted and woven metal substrates. In 2016, Pead attended workshops in Weaving Copper Wire with Sayward Johnson (from Ottawa) and Advanced Machine Knitting Techniques with Ursula Rautenbach (Heriot Watt University, Scottish School of Textiles; Galashiels, Scottish Borders)',
    'In 2017 she received the Mary Diamond Butts Award from Craft Ontario recognizing Excellence in Embroidery. She travelled to Germany, Austria and Denmark to research textile history and techniques in various institutions.',
    'Her studio is in Toronto’s Junction Arts District.',
  ],
  cvLabel: 'cv',
  cv: LIZ_CV,
};

fr.artist = {
  name: 'Liz Pead',
  excerpt: 'Fondatrice de Laine Pierre et maître tisserande, elle fait des installations de paysages canadiens à partir de presque tout ce qui lui tombe sous la main : équipement de hockey récupéré, laine, fil, et parfois peinture à l’huile.',
  jump: [{ to: 'liz-biography', label: 'Biographie complète' }, { to: 'liz-cv', label: 'CV' }],
  works: LIZ_WORKS,
  bioLabel: 'biographie',
  bio: [
    'Liz Pead est diplômée du New Brunswick College of Craft and Design en design de surface textile (1993) et en textiles (1995). En 2007, elle termine son baccalauréat en beaux-arts à l’OCADU, médaillée en dessin et peinture. Elle fait des installations de paysages canadiens à partir de à peu près tout ce qui lui tombe sous la main : équipement de hockey récupéré, laine, fil, et parfois peinture à l’huile. Elle a une petite manie du dessin à l’encre.',
    'Liz joue au hockey sur glace et a passé beaucoup de temps en Islande, à jouer et à se laisser inspirer par le paysage et par les artistes qui y vivent. En octobre 2013, elle complète son « tour du chapeau » islandais : les trois arénas nationaux ont une de ses œuvres en collection. En mai 2014, elle part un mois en résidence au TextileSetur de Blönduós, dans le nord de l’Islande, pour y étudier les matériaux, les techniques et les motifs traditionnels islandais.',
    'Ses explorations récentes traitent le textile comme une peinture prolongée, en explorant le paysage par le dessin au fil sur des treillis métalliques tricotés et tissés. En 2016, elle suit des ateliers de tissage de fil de cuivre avec Sayward Johnson (Ottawa) et de techniques avancées de tricot machine avec Ursula Rautenbach (Heriot Watt University, Scottish School of Textiles; Galashiels, Scottish Borders).',
    'En 2017, elle reçoit le prix Mary Diamond Butts de Craft Ontario, qui souligne l’excellence en broderie. Elle voyage en Allemagne, en Autriche et au Danemark pour y étudier l’histoire et les techniques textiles dans diverses institutions.',
    'Son atelier torontois se trouve dans le Junction Arts District.',
  ],
  cvLabel: 'cv',
  cv: LIZ_CV,
};

/* The founder line in "The mill" pointed at a section of the home page.
   Point it here instead. */
en.nav.groups[2].items[1] = { id: 'artist', label: 'Liz Pead, founder', note: 'Her studio practice' };
fr.nav.groups[2].items[1] = { id: 'artist', label: 'Liz Pead, fondatrice', note: 'Sa pratique d’atelier' };
en.footer.links.artist = 'Liz Pead, artist';
fr.footer.links.artist = 'Liz Pead, artiste';

window.LPContent = { en, fr };
