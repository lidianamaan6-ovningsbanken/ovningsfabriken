/* ===== Borttagna SvFF-övningar =====
 * Tar bort de 392 poster som kommer direkt från SvFF:s övningsbank (src 'svb', lästa in i 11-anteckningsblock-och-mer.js).
 * Poster med src 'of' (Övningsfabrikens version) ligger kvar.
 * Filmfilerna i app/assets ligger kvar och kan tas bort i ett eget steg. */
for (let i = BANK.length - 1; i >= 0; i--) {
  if (BANK[i].src === 'svb') BANK.splice(i, 1);
}
