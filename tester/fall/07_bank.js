module.exports = {
  namn: 'Övningsbanken: sökning och filter',
  kor: async ({ pg, ok }) => {
    await pg.evaluate(() => { ST.view = 'bank'; render(); }); await pg.waitForTimeout(400);
    const n = await pg.evaluate(() => BANK.length);
    ok('banken har minst 1 400 övningar', n >= 1400, n);
    await pg.fill('#of-bank-query, input[type=search]', 'rondo'); await pg.waitForTimeout(700);
    const t = await pg.evaluate(() => [...document.querySelectorAll('[data-a=open]')].slice(0, 6).map(e => e.closest('article,li,div')?.innerText || '').join(' '));
    ok('sökningen ”rondo” hittar rondoövningar', /rondo/i.test(t), t.slice(0, 120));
  }
};
