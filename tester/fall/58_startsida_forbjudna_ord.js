/* Startsidan och dess prototyp får inte använda orden som är förbjudna i egna texter. */
const fs = require('fs');
const path = require('path');
const las = (f) => fs.readFileSync(path.join(__dirname, '..', '..', f), 'utf8').toLowerCase();
const FORBJUDNA = ['11 mot 11', '11v11', '9 mot 9', '9v9', 'ytterback', 'backfyra', 'fyrbackslinje', 'mittback'];
module.exports = {
  namn: 'Startsidan använder inga förbjudna ord',
  kor: async ({ ok }) => {
    for (const f of ['index.html', 'startsida-prov.html']) {
      const s = las(f);
      const hittade = FORBJUDNA.filter(w => s.includes(w));
      ok(f + ' saknar förbjudna ord', hittade.length === 0, hittade);
    }
  },
};
