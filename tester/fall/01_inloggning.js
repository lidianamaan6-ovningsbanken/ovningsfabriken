module.exports = {
  namn: 'Inbjudan, konto och lagval',
  kor: async ({ pg, ok }) => {
    const s = await pg.evaluate(() => ({ grind: !!document.querySelector('#of-grind:not([hidden])') && getComputedStyle(document.querySelector('#of-grind')).display !== 'none', vy: typeof ST !== 'undefined' && ST.view, namn: JSON.stringify(window.OF_MOLN?.state.user?.user_metadata || {}) }));
    ok('appen är öppen efter inbjudan', s.vy === 'today' && !s.grind, s);
    ok('förnamnet sparades på kontot', /Testa/.test(s.namn), s.namn);
  }
};
