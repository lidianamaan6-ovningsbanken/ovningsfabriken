module.exports = {
  namn: 'PDF av en övning',
  kor: async ({ pg, ok }) => {
    const r = await pg.evaluate(async () => {
      const J = await loadJsPDF(); const P = pdfDoc(J);
      const ex = BANK.find(e => !OF_FILM_POSTERS[e.id]) || BANK[0];
      await pdfExercise(P, ex); return { sidor: P.doc.getNumberOfPages(), storlek: P.doc.output('arraybuffer').byteLength };
    });
    ok('PDF skapas', r.sidor >= 1 && r.storlek > 10000, r);
  }
};
