/* Granskningen: utvecklarpanelen visar senaste lyckade hämtning och uppladdning, och matchvideon varnar
 * för att videon kan försvinna vid telefonbyte eller rensning. Källtexterna kontrolleras direkt. */
const fs = require('fs');
const path = require('path');
const las = (f) => fs.readFileSync(path.join(__dirname, '..', '..', f), 'utf8');
module.exports = {
  namn: 'Synkinformation i utvecklarpanelen och varning för matchvideo',
  kor: async ({ ok }) => {
    const moln = las('app/assets/moln.js');
    ok('synkmotorn sparar tidpunkt för lyckad uppladdning', moln.includes('state.lastOkPush = state.lastSync'));
    ok('synkmotorn sparar tidpunkt för lyckad hämtning', moln.includes('state.lastOkPull = state.lastSync'));
    const utv = las('app/assets/utvecklare.js');
    ok('utvecklarpanelen visar senaste lyckade hämtning', utv.includes("'Senaste lyckade hämtning'"));
    ok('utvecklarpanelen visar senaste lyckade uppladdning', utv.includes("'Senaste lyckade uppladdning'"));
    ok('utvecklarpanelen visar senaste synkfel', utv.includes("'Senaste synkfel'"));
    const ma = las('src/app/20-matchanalys.js');
    ok('matchvideon varnar för förlust vid telefonbyte', ma.includes('avinstallerar appen kan de försvinna'));
  },
};
