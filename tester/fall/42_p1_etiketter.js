/* P1 från granskningen: gruppindelningen ska inte säga ”byter in” två gånger. */
module.exports = {
  namn: 'Gruppindelning visar avbytare en gång',
  kor: async ({ pg, ok }) => {
    const antal = await pg.evaluate(() => {
      const html = piSkiss({ S: { grupper: [{ t: '5 mot 2 · 2 byter in', st: { a: 5, b: 2, j: 0, byt: 2 } }] } });
      return (html.match(/<span class="tiny">[^<]*byter in/g) || []).length;
    });
    ok('”byter in” står en gång i gruppetiketten', antal === 1, antal);
  },
};
