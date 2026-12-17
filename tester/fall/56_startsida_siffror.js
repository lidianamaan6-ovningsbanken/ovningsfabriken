/* Startsidans övningssiffror ska stämma med appens övningsbank. Kontrollen kör verktyg/synka_hemsida.js --kontroll. */
const { execFileSync } = require('child_process');
const path = require('path');
module.exports = {
  namn: 'Startsidans antal övningar stämmer med appen',
  kor: async ({ ok }) => {
    let utdata = '', fel = null;
    try {
      utdata = execFileSync(process.execPath, [path.join(__dirname, '..', '..', 'verktyg', 'synka_hemsida.js'), '--kontroll'], { encoding: 'utf8', timeout: 120000 });
    } catch (e) { fel = e; utdata = (e.stdout || '') + (e.stderr || ''); }
    ok('synkskriptet kör utan fel och siffrorna stämmer med index.html (' + utdata.trim().split('\n').pop() + ')', !fel);
  },
};
