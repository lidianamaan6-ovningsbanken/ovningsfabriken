module.exports = {
  namn: 'Utvecklare: felbevakning och säkerhetskopia',
  kor: async ({ pg, ctx, ok, mobil }) => {
    if (mobil) return ok('(körs på datorn)', true);
    await ctx.route('**/rest/v1/rpc/admin_errors', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ total: 3, users: 2, today: 1, groups: [{ message: 'Testfel', n: 3, users: 2, last: new Date().toISOString(), views: ['bank'] }] }) }));
    await ctx.route('**/rest/v1/rpc/admin_backup_status', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ last_night: new Date().toISOString(), nights: 3, last_download: null, size: 1500000 }) }));
    await ctx.route('**/rest/v1/rpc/admin_backup', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ made_at: new Date().toISOString(), tables: {} }) }));
    await pg.evaluate(() => { location.hash = '#utvecklare'; }); await pg.waitForTimeout(1500);
    await pg.locator('[data-dev=drift]').click(); await pg.waitForTimeout(1200);   // Uppdatera hämtar på nytt
    const t = await pg.evaluate(() => document.body.innerText);
    ok('felbevakningen visar tränarnas fel', /3 fel från 2 tränare/.test(t) && /Testfel/.test(t));
    ok('säkerhetskopian visar nattkopiorna', /3 sparade/.test(t));
    const dl = pg.waitForEvent('download', { timeout: 8000 }).catch(() => null);
    await pg.locator('[data-dev=backup]').click(); const d = await dl;
    ok('säkerhetskopian laddas ner', !!d && /sakerhetskopia.*\.json$/.test(d.suggestedFilename()), d && d.suggestedFilename());
  }
};
