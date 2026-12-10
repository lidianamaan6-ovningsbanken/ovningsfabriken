/* Lanseringsgranskning fas 2: utloggning utan nät tappar inget (GR-025), nästa tränare ärver inga inställningar (GR-026),
 * dataskydd: ladda ner mina uppgifter och ta bort kontot finns (GR-024). Körs sist eftersom testet loggar ut. */
module.exports = {
  namn: 'Granskning fas 2: utloggning, delad enhet, dataskydd',
  kor: async ({ pg, ctx, ok, mobil }) => {
    if (mobil) return;
    const inloggad = await pg.evaluate(() => !!window.OF_MOLN?.state.user);
    ok('tränaren är inloggad', inloggad);
    if (!inloggad) return;
    await pg.evaluate(() => { window.OF_DATA_INFO(); }); await pg.waitForTimeout(300);
    ok('Ladda ner mina uppgifter finns', await pg.locator('[data-a=dataExport]').count() === 1);
    ok('Ta bort mitt konto finns', await pg.locator('[data-a=dataDelete]').count() === 1);
    await pg.evaluate(() => closeM2());
    /* Utan nät: ändringen kan inte sparas i molnet → utloggningen stoppas */
    const blockera = r => r.abort('internetdisconnected');
    await ctx.route('**/rest/v1/coach_items**', blockera);
    await pg.evaluate(() => { ST.idea = { principles: ['Hemlig spelidé'] }; SESS['fas2-pass'] = { id: 'fas2-pass', title: 'Osynkat pass', updatedAt: Date.now() }; persist(); });
    await pg.waitForTimeout(400);
    const r1 = await pg.evaluate(async () => { try { await window.OF_MOLN.signOut(); return 'utloggad'; } catch (e) { return e.code || e.message; } });
    ok('utloggning utan nät stoppas med varning', r1 === 'osynkat', r1);
    ok('passet finns kvar på enheten', await pg.evaluate(() => !!SESS['fas2-pass']));
    ok('fortfarande inloggad', await pg.evaluate(() => !!window.OF_MOLN.state.user));
    /* Med nät igen går utloggningen, och inget följer med till nästa tränare */
    await ctx.unroute('**/rest/v1/coach_items**', blockera);
    const r2 = await pg.evaluate(async () => { try { await window.OF_MOLN.signOut(); return 'utloggad'; } catch (e) { return e.code || e.message; } });
    ok('med nät går utloggningen', r2 === 'utloggad', r2);
    ok('passen är borttagna från enheten', await pg.evaluate(() => Object.keys(SESS).length === 0));
    ok('spelidén är borttagen från enheten', await pg.evaluate(() => ST.idea === undefined));
  },
};
