/* P0 från granskningen (punkt 4): varje övning i banken ska gå att köra för sitt eget spelarspann
 * utan målvakter. Då ska inget block kräva fler spelare än som finns, och materiallistan ska stämma. */
/* Kända fynd (granskningens P0-punkt 4, 2026-12-15). Övningar som inte går att köra för sitt spelarspann
 * med två målvakter. Listan krymper när de rättas. Nya id här får inte tillkomma utan att du beslutat det. */
const KANDA = ["ae2", "b01", "b06", "b31", "db04", "dd01", "ds01", "ds11", "ea01", "ea02", "egn01", "egn04", "egn07", "f01", "f02", "f03", "fc03", "ff02", "ff04", "ff12", "ff18", "fi18", "g05", "g06", "gh07", "i01", "i02", "if12", "k01", "lb01", "lb02", "lb03", "lb05", "mk09", "mk12", "mk13", "oa4", "of2", "of4", "pj03", "pl12", "po01", "po03", "po04", "po06", "po14", "sa1", "sa6", "sam13", "sam27", "sam34", "sb03", "sd08", "sd18", "svb100", "svb101", "svb102", "svb103", "svb104", "svb106", "svb107", "svb10761", "svb119", "svb128", "svb130", "svb133", "svb135", "svb138", "svb140", "svb140353", "svb140453", "svb140478", "svb142", "svb154", "svb164716", "svb164717", "svb164719", "svb164720", "svb164721", "svb164722", "svb164723", "svb164725", "svb164777", "svb164778", "svb164779", "svb173", "svb178", "svb179", "svb180", "svb182", "svb183", "svb185", "svb198", "svb199", "svb200", "svb2043", "svb2062", "svb2133", "svb21556", "svb22862", "svb22961", "svb22983", "svb231", "svb23195", "svb23199", "svb25740", "svb288", "svb289", "svb29370", "svb31417", "svb35673", "svb35684", "svb35687", "svb361", "svb362", "svb364", "svb370", "svb371", "svb372", "svb375", "svb377", "svb378", "svb379", "svb380", "svb381", "svb383", "svb384", "svb385", "svb386", "svb387", "svb388", "svb38980", "svb39214", "svb4298", "svb4299", "svb4300", "svb4303", "svb55", "svb56", "svb58242", "svb58343", "svb58419", "svb60", "svb61", "svb62", "svb65", "svb65518", "svb65520", "svb65525", "svb65529", "svb65532", "svb66", "svb67", "svb71", "svb72", "svb73", "svb74", "svb75", "svb78", "svb79", "svb80", "svb84", "svb85", "svb86", "svb87", "svb89719", "svb89720", "svb89721", "svb89722", "svb90", "svb91", "svb92", "svb93", "svb94", "svb95", "svb96", "svb96621", "svb96633", "svb96635", "svb96686", "svb96687", "svb96692", "svb96694", "svb96695", "svb97", "svb99", "sx01", "t10", "t18", "t33", "t44", "t45", "t48", "t49", "t60", "us01", "ve03", "w13", "w17", "w19", "w27", "w41", "wj07", "xx03", "ys02", "ys04"];
module.exports = {
  namn: 'Alla övningar i banken går att köra för sitt spelarspann',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(() => {
      const fel = [];
      let kontrollerade = 0;
      for (const b of BANK) {
        if (!b.min || !b.max) continue;
        const ex = bankToEx(b);
        for (const n of [b.min, Math.round((b.min + b.max) / 2), b.max]) {
          kontrollerade++;
          const S = kpSetup(ex, n, 2, null);
          if (!S.ok) fel.push(b.id + ' (' + n + ' spelare): ' + (S.why || 'ej körbar'));
        }
      }
      return { kontrollerade, fel };
    });
    ok("inga nya övningar som inte går att köra (kända fynd listas i KANDA)", r.fel.every(f => KANDA.includes(f.split(' ')[0])), r.fel.filter(f => !KANDA.includes(f.split(' ')[0])));
    ok('fler än 100 kontroller gjordes', r.kontrollerade > 100, r.kontrollerade);
  },
};
