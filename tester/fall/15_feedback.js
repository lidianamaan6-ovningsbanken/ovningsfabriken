/* Ge feedback: fliken finns överallt, skärmbild med ritning, skickas till send_feedback; sparas på enheten om det inte går.
 * Admin läser under Utvecklare → Feedback, ser skärmbilden och markerar som klar. */
module.exports = {
  namn: 'Ge feedback',
  kor: async ({ pg, ctx, ok, mobil }) => {
    pg.on('dialog', d => d.accept());
    let skickat = null, misslyckas = true;
    await ctx.route('**/rest/v1/rpc/send_feedback', r => { if (misslyckas) return r.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ message: 'Could not find the function public.send_feedback' }) }); skickat = JSON.parse(r.request().postData()); r.fulfill({ status: 200, contentType: 'application/json', body: '7' }); });
    await pg.evaluate(() => { location.hash = '#ovningsbank'; ST.view = 'bank'; render(); }); await pg.waitForTimeout(600);
    ok('fliken Ge feedback syns', await pg.locator('#fb-tab').isVisible());
    await pg.click('#fb-tab');
    await pg.fill('#fb-txt', 'PDF-knappen gör inget');
    await pg.click('[data-a=fbFota]'); await pg.waitForSelector('.fb-canvas', { timeout: 15000 });
    const c = await pg.locator('.fb-canvas').boundingBox(); await pg.mouse.move(c.x + 30, c.y + 30); await pg.mouse.down(); await pg.mouse.move(c.x + 120, c.y + 80, { steps: 6 }); await pg.mouse.up();
    ok('skärmbild tagen och går att rita på', !(await pg.locator('[data-a=fbRensa]').isDisabled()));
    /* Databasen saknar funktionen än → sparas på enheten */
    await pg.click('[data-a=fbSend]'); await pg.waitForTimeout(800);
    const ko = await pg.evaluate(() => JSON.parse(localStorage.getItem('of-feedback-ko') || '[]'));
    ok('går det inte att skicka sparas meddelandet på enheten', ko.length === 1 && ko[0].msg === 'PDF-knappen gör inget' && /^data:image\/jpeg/.test(ko[0].img || ''), ko.length);
    /* När databasen finns skickas det sparade automatiskt */
    misslyckas = false; await pg.evaluate(() => fbSkickaKo()); await pg.waitForTimeout(800);
    ok('det sparade skickas sedan med bild, sida och lag', skickat && skickat.msg === 'PDF-knappen gör inget' && skickat.knd === 'fel' && /^data:image\/jpeg/.test(skickat.img) && /bank/.test(skickat.vw) && !!skickat.ver, skickat && { vw: skickat.vw, tm: skickat.tm });
    ok('kön är tom efteråt', await pg.evaluate(() => !localStorage.getItem('of-feedback-ko')));
    /* Ett förslag utan bild skickas direkt */
    skickat = null; await pg.click('#fb-tab'); await pg.click('[data-a=fbKind][data-v=forslag]'); await pg.fill('#fb-txt', 'Kopiera pass mellan lag'); await pg.click('[data-a=fbSend]'); await pg.waitForTimeout(600);
    ok('förslag utan bild skickas direkt', skickat && skickat.knd === 'forslag' && skickat.img === null);
    if (mobil) return;
    /* Admin */
    let status = null;
    const rows = [{ id: 7, at: new Date().toISOString(), kind: 'fel', message: 'PDF-knappen gör inget', view: 'bank #ovningsbank', team: 'U12 – P2014A', app_version: 'abc', device: 'Mozilla iPhone', status: 'ny', has_image: true, email: 'tranare@exempel.se' }];
    await ctx.route('**/rest/v1/rpc/admin_feedback', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ nya: rows.filter(x => x.status === 'ny').length, rows }) }));
    await ctx.route('**/rest/v1/rpc/admin_feedback_image', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==') }));
    await ctx.route('**/rest/v1/rpc/admin_feedback_status', r => { const a = JSON.parse(r.request().postData()); status = a; rows[0].status = a.st; r.fulfill({ status: 200, contentType: 'application/json', body: 'null' }); });
    await pg.evaluate(() => { location.hash = '#utvecklare'; }); await pg.waitForTimeout(1500);
    await pg.locator('[data-dev=fb]').click(); await pg.waitForTimeout(1000);
    const t = await pg.evaluate(() => document.body.innerText);
    ok('admin ser meddelandet med tränare, lag och sida', /1 nytt meddelande/.test(t) && /PDF-knappen gör inget/.test(t) && /tranare@exempel\.se/.test(t) && /U12 – P2014A/.test(t));
    await pg.locator('[data-dev=fbimg]').click(); await pg.waitForTimeout(800);
    ok('admin ser skärmbilden', await pg.locator('.of-fb-img img').count() === 1);
    await pg.locator('[data-dev=fbstat][data-st=klar]').click(); await pg.waitForTimeout(800);
    ok('admin markerar som klar', status && status.fid === 7 && status.st === 'klar' && /Inga nya meddelanden/.test(await pg.evaluate(() => document.body.innerText)));
  }
};
