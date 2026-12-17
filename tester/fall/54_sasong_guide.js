/* Granskningen: säsongsplaneringen är en guide i fyra steg för en ny säsong, med en visuell översikt sist. */
module.exports = {
  namn: 'Säsongsplaneringens guide i fyra steg',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const sparad = ST.seDays;
      try {
        ST.seDays = { dagar: [1, 3], n: 12, gk: 1, min: 60, start: addDays(todayStr(), 7), lov: false, veckor: 8 };
        const s1 = seKortHTML(1), s4 = seKortHTML(4), alla = seKortHTML(0);
        return {
          steg1Stegrad: s1.includes('se-stegrad'), steg1Bara: s1.includes('Antal spelare') && !s1.includes('se-vis') && !s1.includes('data-a="seMake"'),
          steg1Nasta: s1.includes('data-v="2"') && s1.includes('Nästa:'),
          steg4Visuell: s4.includes('class="se-vis"') && s4.includes('se-vt'), steg4Make: s4.includes('data-a="seMake"'),
          alla: alla.includes('se-vis') && alla.includes('data-a="seMake"') && !alla.includes('se-stegrad'),
        };
      } finally { ST.seDays = sparad; }
    });
    ok('steg 1 visar bara sitt eget innehåll och en knapp till nästa steg', r.steg1Bara && r.steg1Nasta, JSON.stringify(r));
    ok('guiden visar stegraden', r.steg1Stegrad);
    ok('sista steget visar den visuella veckoöversikten och skapa-knappen', r.steg4Visuell && r.steg4Make, JSON.stringify(r));
    ok('utan guidesteg visas alla steg som förut (ändra säsong)', r.alla);
  },
};
