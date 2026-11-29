#!/usr/bin/env node
/* Kör alla tester i tester/fall/ på mobil och dator.  node tester/kor.js [namn …]
 * Avslutar med felkod 1 om något test misslyckas – då stoppas publiceringen i GitHub Actions. */
const fs = require('fs'), path = require('path');
const { server, oppnaApp, chromium } = require('./miljo');
(async () => {
  const filter = process.argv.slice(2);
  const fall = fs.readdirSync(path.join(__dirname, 'fall')).filter(f => f.endsWith('.js')).sort()
    .map(f => ({ fil: f, ...require('./fall/' + f) })).filter(f => !filter.length || filter.some(x => f.fil.includes(x)));
  const srv = await server(); const b = await chromium.launch();
  let ok = 0, fel = 0; const start = Date.now();
  for (const mobil of [true, false]) {
    const enhet = mobil ? 'mobil' : 'dator';
    let app = null;
    for (const f of fall) {
      const t = { enhet, mobil, url: srv.url, b, ok: (namn, villkor, info) => { if (villkor) ok++; else fel++; console.log((villkor ? '  ✓ ' : '  ✗ ') + namn + (villkor || info === undefined ? '' : '  →  ' + (typeof info === 'string' ? info : JSON.stringify(info)))); } };
      console.log(`\n[${enhet}] ${f.namn}`);
      try {
        if (f.egenSida) await f.kor(t);
        else {
          if (!app) app = await oppnaApp(b, srv.url, { mobil });
          t.pg = app.pg; t.ctx = app.ctx;
          await app.pg.evaluate(() => { try { closeDet(); } catch (e) { } try { closeBoard(); } catch (e) { } try { closeM2(); } catch (e) { } location.hash = '#idag'; }).catch(() => { });
          await app.pg.waitForTimeout(300);
          const fore = app.fel.length;
          await f.kor(t);
          t.ok('inga JavaScript-fel', app.fel.length === fore, app.fel.slice(fore));
        }
      } catch (e) { fel++; console.log('  ✗ kraschade: ' + e.message.split('\n')[0]); }
    }
    if (app) await app.ctx.close();
  }
  await b.close(); srv.stang();
  console.log(`\n${ok} godkända, ${fel} underkända (${Math.round((Date.now() - start) / 1000)} s)`);
  process.exit(fel ? 1 : 0);
})();
