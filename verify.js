const { chromium } = require('playwright');
const EXE = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const B = 'http://127.0.0.1:8811';
const R = JSON.parse(process.argv[2]);
(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  let bad = 0;
  for (const [w, h, mob, tag] of [[1440,900,false,'desktop'],[390,844,true,'phone-390'],[320,700,true,'phone-320']]) {
    const ctx = await b.newContext({ viewport:{width:w,height:h}, isMobile:mob, hasTouch:mob, deviceScaleFactor:mob?3:2 });
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push('JS: ' + String(e).slice(0,120)));
    p.on('console', m => { if (m.type()==='error') errs.push('C: ' + m.text().slice(0,120)); });
    p.on('requestfailed', r => errs.push('REQ: ' + r.url().replace(B,'').slice(0,70)));
    const rows = [];
    for (const path of R) {
      errs.length = 0;
      await p.mouse.move(2, h-40);
      await p.goto(B + path, { waitUntil: 'networkidle' });
      await p.waitForTimeout(350);
      const r = await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        h1s: document.querySelectorAll('h1').length,
        imgNoAlt: [...document.images].filter(i=>!i.hasAttribute('alt')).length,
        btnNoName: [...document.querySelectorAll('button')].filter(x=>!x.textContent.trim()&&!x.getAttribute('aria-label')).length,
        title: document.title,
        canon: (document.querySelector('link[rel=canonical]')||{}).href,
        alts: document.querySelectorAll('link[rel=alternate][hreflang]').length,
        main: !!document.getElementById('lp-main'),
      }));
      const flag = r.overflow>1 || r.h1s!==1 || r.imgNoAlt || r.btnNoName || r.alts!==3 || !r.main || errs.length;
      if (flag) bad++;
      rows.push((flag?'FAIL ':'ok   ') + path.padEnd(32) +
        `ovf=${r.overflow} h1=${r.h1s} alt=${r.imgNoAlt} btn=${r.btnNoName} hreflang=${r.alts}` +
        (errs.length ? ('\n        ' + [...new Set(errs)].join('\n        ')) : ''));
    }
    console.log('### ' + tag); console.log(rows.join('\n'));
    await ctx.close();
  }
  console.log(bad ? `\n${bad} combinations flagged` : '\nall clean');
  await b.close();
})();
