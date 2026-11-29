/* Testmiljö för Övningsfabriken
 * - startar en liten webbserver för förrådets rot (ingen Python behövs)
 * - ersätter Supabase med ett låtsas-API, så att testerna aldrig rör den riktiga databasen
 * - går igenom inbjudan → konto → lagval → välkomst, precis som en ny tränare
 */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const ROT = path.resolve(__dirname, '..');
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json' };

function server() {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROT, p); if (!f.startsWith(ROT)) { r.writeHead(403); return r.end(); }
      fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end('saknas'); } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
    });
    s.listen(0, '127.0.0.1', () => res({ url: 'http://127.0.0.1:' + s.address().port + '/', stang: () => s.close() }));
  });
}

const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const KLUBB = { id: 'c1', name: 'Järfälla FA', slug: 'jfa', crest: 'assets/club-crests/jfa-stor.png', color: '#007a00', catalog: 'Järfälla FA' };

async function supabaseLatsas(ctx, admin = true) {
  const S = { meta: {}, teams: [] }; const exp = Math.floor(Date.now() / 1000) + 3600;
  const user = () => ({ id: '22222222-1111-1111-1111-111111111114', email: 'test@exempel.se', aud: 'authenticated', role: 'authenticated', user_metadata: S.meta });
  const sess = () => ({ access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: user().id, exp, role: 'authenticated' }) + '.x', refresh_token: 'r', expires_in: 3600, expires_at: exp, token_type: 'bearer', user: user() });
  await ctx.route('**/fwgvfmkdmrpmgririxpt.supabase.co/**', async r => {
    const p = new URL(r.request().url()).pathname, m = r.request().method();
    const J = (o, st = 200) => r.fulfill({ status: st, contentType: 'application/json', body: JSON.stringify(o) });
    if (p.endsWith('/rpc/invite_info')) return J({ ...KLUBB, role: 'coach', ok: true });
    if (p.endsWith('/auth/v1/signup')) { S.meta = { ...(JSON.parse(r.request().postData()).data || {}) }; return J(sess()); }
    if (p.endsWith('/auth/v1/user') && m === 'PUT') { S.meta = { ...S.meta, ...JSON.parse(r.request().postData()).data }; return J(user()); }
    if (p.endsWith('/auth/v1/user')) return J(user());
    if (p.endsWith('/rpc/accept_invite')) return J({ club: KLUBB.name, role: 'coach' });
    if (p.endsWith('/rpc/register_device')) return J({ ok: true });
    if (p.endsWith('/rpc/set_my_teams')) { S.teams = JSON.parse(r.request().postData()).team_ids; return J(null); }
    if (p.endsWith('/rpc/my_access')) return J({ admin, clubs: [{ ...KLUBB, role: 'coach', teams: S.teams, seats: 10, used: 2, valid_until: '2099-12-31', active: true }] });
    if (p.endsWith('/coach_items')) return J([]);
    if (p.endsWith('/rpc/report_error')) return J(null);
    if (p.includes('/storage/')) return J({ statusCode: '404', message: 'not found' }, 400);
    return J({});
  });
  return S;
}

/** Öppnar appen som en nyss inbjuden tränare. Returnerar { pg, ctx, fel, url } */
async function oppnaApp(b, url, { mobil, sprak = 'sv', admin = true } = {}) {
  const ctx = await b.newContext(mobil ? { ...devices['iPhone 13'] } : { viewport: { width: 1440, height: 900 } });
  await supabaseLatsas(ctx, admin);
  if (sprak) await ctx.addInitScript(l => { try { if (!sessionStorage.getItem('of-test-sprak')) { localStorage.setItem('of-sprak', l); sessionStorage.setItem('of-test-sprak', '1'); } } catch (e) { } }, sprak);
  const pg = await ctx.newPage(); const fel = [];
  pg.on('pageerror', e => fel.push(e.message));
  await pg.goto(url + 'app/app.html?inbjudan=TEST'); await pg.waitForTimeout(1800);
  if (await pg.$('[data-intro]')) { await pg.click('[data-intro]'); await pg.waitForTimeout(500); }
  await pg.fill('#g-first', 'Testa'); await pg.fill('#g-mail', 'test@exempel.se'); await pg.fill('#g-pass', 'testlosen1');
  await pg.click('.of-grind-btn'); await pg.waitForTimeout(2500);
  await pg.click('.of-grind-team >> nth=0'); await pg.click('[data-g=team] .of-grind-btn'); await pg.waitForTimeout(2500);
  if (await pg.$('[data-valk]')) { await pg.click('[data-valk]'); await pg.waitForTimeout(600); }
  return { pg, ctx, fel, url };
}

module.exports = { server, oppnaApp, chromium, devices, KLUBB };
