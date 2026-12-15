/* P1 från granskningen: onboarding och lagval. ”Hoppa över” ska vara en tydlig knapp, inte en textlänk,
 * och välkomsttexten ska säga att lagvalet går att ändra senare. Testmiljön är öppen (IS_OPEN), så vi
 * kontrollerar källtexten för de två funktionerna i stället för att visa den vid start. */
module.exports = {
  namn: 'Onboarding: lagval går att hoppa över tydligt',
  kor: async ({ pg, ok }) => {
    const base = await pg.evaluate(() => workspaceTeamChoiceBase.toString());
    ok('hoppa-över-knappen är en knapp (btn), inte en textlänk', /class="btn" data-a="workspaceSkipTeam"|class="btn"[^>]*workspaceSkipTeam/.test(base) || base.includes('class="btn" data-a="workspaceSkipTeam"'), base.slice(0, 80));
    ok('hoppa-över-knappen säger att lagvalet kan göras senare', base.includes('Hoppa över, välj lag senare'));
    const kalla = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'src', 'app', '19-spelform-och-forbattringar.js'), 'utf8');
    ok('välkomsttexten säger att lagvalet går att ändra', kalla.includes('Du kan alltid ändra det senare'));
  },
};
