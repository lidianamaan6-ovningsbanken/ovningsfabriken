/* P1 från granskningen: vid noll träffar ska det finnas ett enda tomläge, inga ”Tre bra val” eller inspirationstexter.
 * Testet anropar sökningens kortfunktion direkt, så att det inte beror på vilket konto som är inloggat. */
module.exports = {
  namn: 'Sökning utan träffar: ett enda tomläge',
  kor: async ({ pg, ok }) => {
    const html = await pg.evaluate(() => {
      const spar = { q: ST.bankQ, cat: ST.bankCat, fit: ST.workspaceBankFit };
      ST.bankQ = 'zzqxvbnm'; ST.bankCat = 'all'; ST.workspaceBankFit = false;
      let h = ''; try { h = workspaceBankCards(); } catch (e) { h = 'FEL ' + e.message; }
      ST.bankQ = spar.q; ST.bankCat = spar.cat; ST.workspaceBankFit = spar.fit;
      return h;
    });
    const txt = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    ok('ingen rubrik ”Tre bra val” vid noll träffar', !txt.includes('Tre bra val'), txt.slice(0, 200));
    ok('ett enda tomläge visas', txt.includes('Vi hittade inga övningar'), txt.slice(0, 200));
    ok('ingen inspirationstext utan träffar', !txt.includes('Träffarna nedan är inspiration'), txt.slice(0, 200));
  },
};
