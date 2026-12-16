/* Granskningen: startsidan ska inte upprepa samma knapp två gånger, och utgångna licenser ska ligga under en
 * egen historiksektion. Källtexterna kontrolleras direkt. */
const fs = require('fs');
const path = require('path');
const las = (f) => fs.readFileSync(path.join(__dirname, '..', '..', f), 'utf8');
module.exports = {
  namn: 'Startsidan upprepar inte knappen och utgångna licenser ligger i historik',
  kor: async ({ ok }) => {
    const idag = las('src/app/19-spelform-och-forbattringar.js');
    ok('startsidans hjälte har inte längre en egen "Bygg dagens pass"-knapp', !idag.includes('>Bygg dagens pass <span'));
    ok('startsidan behåller "Planera veckan" i hjälten', idag.includes('Planera veckan <span'));
    const konto = las('app/assets/konto.js');
    ok('konto visar utgångna licenser under "Tidigare licenser"', konto.includes("<summary>Tidigare licenser</summary>"));
    ok('aktiva licenser sorteras före utgångna', konto.includes('[...clubs.filter(c => c.active), ...clubs.filter(c => !c.active)]'));
  },
};
