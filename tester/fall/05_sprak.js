/* Språk: svenska som standard, engelska när tränaren väljer det, arabiska höger-till-vänster utan att sidan blir bredare */
module.exports = {
  namn: 'Språkval',
  egenSida: true,
  kor: async ({ b, url, ok, mobil }) => {
    const { devices } = require('playwright');
    const ny = async (sprak) => {
      const ctx = await b.newContext(mobil ? { ...devices['iPhone 13'] } : { viewport: { width: 1300, height: 850 } });
      await ctx.route('**/fwgvfmkdmrpmgririxpt.supabase.co/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
      if (sprak) await ctx.addInitScript(l => localStorage.setItem('of-sprak', l), sprak);
      const pg = await ctx.newPage(); const fel = []; pg.on('pageerror', e => fel.push(e.message)); return { ctx, pg, fel };
    };
    let s = await ny(null); await s.pg.goto(url); await s.pg.waitForTimeout(1200);
    ok('svenska utan val', (await s.pg.textContent('h1')).includes('Passet klart'), await s.pg.textContent('h1'));
    await s.pg.goto(url + 'app/app.html'); await s.pg.waitForTimeout(1500);
    ok('inloggningen på svenska', await s.pg.evaluate(() => document.documentElement.lang === 'sv' && /Logga in/.test(document.body.innerText)));
    ok('inga fel (svenska)', !s.fel.length, s.fel); await s.ctx.close();
    s = await ny('en'); await s.pg.goto(url); await s.pg.waitForTimeout(1500);
    ok('startsidan på engelska', /session ready/i.test(await s.pg.textContent('h1')), await s.pg.textContent('h1'));
    await s.pg.goto(url + 'app/app.html'); await s.pg.waitForTimeout(1800);
    ok('inloggningen på engelska', await s.pg.evaluate(() => document.documentElement.lang === 'en' && /Sign in/.test(document.body.innerText)));
    ok('inga fel (engelska)', !s.fel.length, s.fel); await s.ctx.close();
    s = await ny('ar'); await s.pg.goto(url); await s.pg.waitForTimeout(1800);
    const r = await s.pg.evaluate(() => ({ dir: document.documentElement.dir, bred: document.documentElement.scrollWidth, fonster: innerWidth }));
    ok('arabiska: höger-till-vänster utan sidled', r.dir === 'rtl' && r.bred <= r.fonster + 2, r);
    ok('inga fel (arabiska)', !s.fel.length, s.fel); await s.ctx.close();
  }
};
