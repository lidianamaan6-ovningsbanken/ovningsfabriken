/* Granskningen: träningshistoriken ska påminna om skeden som inte tränats på fyra veckor, men bara när det
 * finns genomförda pass. Källtexten kontrolleras direkt. */
const fs = require('fs');
const path = require('path');
const las = (f) => fs.readFileSync(path.join(__dirname, '..', '..', f), 'utf8');
module.exports = {
  namn: 'Träningshistoriken påminner om skeden som saknas',
  kor: async ({ pg, ok }) => {
    const k = las('src/app/40-genomfort-observerat.js');
    ok('historiken har påminnelser för skeden som saknas', k.includes('Ni har inte tränat ') && k.includes('på fyra veckor'));
    ok('påminnelser visas bara när det finns genomförda pass', k.includes('harGjort = sessList().some(s => s.completedAt)'));
    const h = await pg.evaluate(() => typeof devHTML === 'function' ? devHTML() : '');
    ok('historiken renderas utan fel', h.length > 0);
  },
};
