module.exports = {
  namn: 'Utvecklare: ägaren kan ta bort konton',
  kor: async ({ pg, ctx, ok, mobil }) => {
    if (mobil) return ok('(körs på datorn)', true);
    let lista = [
      { id: 'u-admin', email: 'agare@exempel.se', name: 'Ägaren', admin: true, items: 4, clubs: [], created_at: '2026-01-01T10:00:00Z', last_sign_in_at: new Date().toISOString() },
      { id: 'u-anna', email: 'anna@exempel.se', name: 'Anna', admin: false, items: 7, clubs: [{ name: 'Järfälla FA', role: 'coach', kind: 'club' }], created_at: '2026-11-02T10:00:00Z', last_sign_in_at: null },
      { id: 'u-bo', email: 'bo@exempel.se', name: '', admin: false, items: 0, clubs: [], created_at: '2026-11-05T10:00:00Z', last_sign_in_at: null }];
    let borttagen = null;
    await ctx.route('**/rest/v1/rpc/admin_users', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(lista) }));
    await ctx.route('**/rest/v1/rpc/admin_delete_user', r => { const uid = JSON.parse(r.request().postData()).uid; borttagen = uid; const u = lista.find(x => x.id === uid); lista = lista.filter(x => x.id !== uid); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, email: u?.email }) }); });
    await pg.evaluate(() => { location.hash = '#utvecklare'; }); await pg.waitForTimeout(1200);
    await pg.locator('[data-dev=users]').click(); await pg.waitForTimeout(800);
    let t = await pg.evaluate(() => document.body.innerText);
    ok('kontolistan visar alla konton', /3 konton/.test(t) && /anna@exempel\.se/.test(t) && /bo@exempel\.se/.test(t));
    ok('admin-kontot har ingen ta bort-knapp', !(await pg.$('[data-dev=deluser][data-id=u-admin]')) && !!(await pg.$('[data-dev=deluser][data-id=u-anna]')));
    await pg.fill('#of-dev-uq', 'järfälla');
    const syns = await pg.evaluate(() => [...document.querySelectorAll('.of-dev-users tbody tr')].filter(r => !r.hidden).length);
    ok('sökningen filtrerar på klubb', syns === 1, syns);
    await pg.fill('#of-dev-uq', '');
    const tidigare = pg.listeners('dialog'); pg.removeAllListeners('dialog');
    pg.once('dialog', d => d.accept('fel@exempel.se'));
    await pg.locator('[data-dev=deluser][data-id=u-anna]').click(); await pg.waitForTimeout(600);
    ok('fel e-post i bekräftelsen tar inte bort något', borttagen === null);
    pg.once('dialog', d => d.accept('ANNA@exempel.se'));
    await pg.locator('[data-dev=deluser][data-id=u-anna]').click(); await pg.waitForTimeout(1200);
    t = await pg.evaluate(() => document.querySelector('.of-dev-users')?.closest('section')?.innerText || '');
    ok('rätt e-post tar bort kontot', borttagen === 'u-anna' && /2 konton/.test(t) && !/anna@exempel\.se/.test(t), t.slice(0, 200));
    tidigare.forEach(f => pg.on('dialog', f));
  }
};
