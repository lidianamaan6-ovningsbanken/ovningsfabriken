/* Matchanalys med länk: Veo öppnas bredvid (Veo tillåter inte inbäddning), YouTube/Vimeo bäddas in, observationer med matchtid */
module.exports = {
  namn: 'Matchanalys med Veo- och YouTube-länk',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { localStorage.removeItem('of_match_analysis_v1'); window.__open = []; window.open = (u, n) => { window.__open.push([u, n]); return {}; }; window.__namn = 'IFK – JFA 3-2'; window.prompt = () => window.__namn; A.openMatchAnalysis(); });
    await pg.waitForTimeout(400);
    ok('länkfältet finns i matchanalysen', await pg.locator('#ma-lank-in').count() === 1);
    await pg.fill('#ma-lank-in', 'https://exempel.se/match'); await pg.locator('.ma-lank button[type=submit]').click(); await pg.waitForTimeout(200);
    ok('okänd länk läggs inte till', await pg.evaluate(() => maRead().length === 0));
    await pg.fill('#ma-lank-in', 'https://app.veo.co/matches/20261129-ifk-jfa-3a1b2c/'); await pg.locator('.ma-lank button[type=submit]').click(); await pg.waitForTimeout(400);
    ok('Veo-matchen läggs till med namn och visar Veo-kortet', await pg.evaluate(() => maRead()[0]?.name === 'IFK – JFA 3-2' && maRead()[0].lank.typ === 'veo') && await pg.locator('.ma-veo').count() === 1);
    await pg.click('[data-a=maVeoOppna]');
    ok('Öppna i Veo öppnar matchlänken', await pg.evaluate(() => window.__open.some(x => x[0] === 'https://app.veo.co/matches/20261129-ifk-jfa-3a1b2c/')));
    await pg.fill('#ma-note', 'Tappade bollen i uppspelet'); await pg.click('[data-a=addMatchEvent]'); await pg.waitForTimeout(200);
    ok('observation utan matchtid stoppas', await pg.evaluate(() => maRead()[0].events.length === 0));
    await pg.fill('#ma-tid', '23:40'); await pg.click('[data-a=addMatchEvent]'); await pg.waitForTimeout(300);
    ok('observation sparas med matchtid 23:40', await pg.evaluate(() => { const e = maRead()[0].events[0]; return e && e.time === 1420 && e.note === 'Tappade bollen i uppspelet'; }));
    await pg.evaluate(() => { window.__namn = ''; });
    await pg.fill('#ma-lank-in', 'https://youtu.be/dQw4w9WgXcQ?si=abc'); await pg.locator('.ma-lank button[type=submit]').click(); await pg.waitForTimeout(500);
    const src = await pg.locator('#ma-iframe').getAttribute('src');
    ok('YouTube bäddas in i analysen', /^https:\/\/www\.youtube-nocookie\.com\/embed\/dQw4w9WgXcQ\?/.test(src || ''), src);
    await pg.fill('#ma-tid', '5'); await pg.fill('#ma-note', 'Bra press'); await pg.click('[data-a=addMatchEvent]'); await pg.waitForTimeout(300);
    await pg.click('[data-a=maLankSpela]'); await pg.waitForTimeout(200);
    ok('klick på tiden spelar från 05:00', /start=300/.test(await pg.locator('#ma-iframe').getAttribute('src')));
    ok('Vimeo-länkar känns igen', await pg.evaluate(() => maEmbedSrc({ lank: maLankTyp('https://vimeo.com/123456789/abcdef1234') }, 0) === 'https://player.vimeo.com/video/123456789?h=abcdef1234&dnt=1'));
    await pg.evaluate(() => A.closeMatchAnalysis());
  }
};
