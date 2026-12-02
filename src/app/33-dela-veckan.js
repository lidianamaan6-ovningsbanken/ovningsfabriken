/* ===== Skicka veckan (WhatsApp och andra appar) =====
 * Varje veckokort i säsongen får knappen ”Skicka veckan”. Den öppnar en ruta med en färdig text (går att ändra):
 * – Öppna WhatsApp: WhatsApp öppnas med texten ifylld, tränaren väljer grupp och trycker skicka (två tryck).
 * – Kopiera texten: för SMS, mejl eller lagets app.
 * – Skicka PDF (mobil) / Ladda ner PDF (dator): veckans PDF skapas; på mobilen delas den via telefonens delningsmeny
 *   tillsammans med texten. Appen skickar aldrig något själv – tränaren väljer alltid mottagare. */
let SE_DELA = null;
function seDelaText(v) {
  const s0 = v.list[0]; const p = ((ST.season || {}).periods || []).find(x => x.id === s0.periodId) || {};
  const tema = p.lp ? lpThemeName(p.lp) : (p.stage || String(s0.name || '').split(' – ').slice(1).join(' – '));
  const lag = (() => { try { const t = clubTeam(); return t ? t.name : ''; } catch (e) { return ''; } })();
  const rad = s => { const d = new Date(s.date + 'T12:00');  return '• ' + seDagNamn(d) + ' ' + seDatum(d) + (s.time ? ' kl ' + s.time : '') + ' – ' + sessTotal(s) + ' min'; };
  const ovn = []; v.list.forEach(s => s.blocks.forEach(b => { const n = b.ex && b.ex.name; if (n && !ovn.includes(n)) ovn.push(n); }));
  return ['Vecka ' + v.w + (lag ? ' – ' + lag : ''), tema ? 'Tema: ' + tema : '', '', 'Träningar:', ...v.list.map(rad), '',
    ovn.length ? 'Veckans övningar: ' + ovn.join(', ') + '.' : '', '', 'Ta med vattenflaska, benskydd och rätt skor. Hör av er om ni inte kan komma.']
    .filter((x, i, a) => x !== '' || (a[i - 1] !== '' && i > 0)).join('\n').trim();
}
const seMobil = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] })); } catch (e) { return false; } };
function seDelaOppna(k) {
  const v = seVeckaAv(k); if (!v || !v.list.length) return;
  SE_DELA = { k, text: seDelaText(v) };
  const mob = seMobil();
  const r = $('#m2-root'); if (!r) return;
  r.innerHTML = '<div class="modal-wrap pdf-wrap" role="dialog" aria-modal="true" aria-labelledby="se-dela-h"><div class="modal pdfm se-dela">'
    + '<h2 id="se-dela-h">Skicka vecka ' + esc(String(v.w)) + '</h2>'
    + '<p class="small muted">Texten går att ändra. Du väljer själv vem den skickas till – appen skickar ingenting automatiskt.</p>'
    + '<label class="stack" style="gap:6px"><span class="label">Meddelande</span><textarea id="se-dela-txt" rows="11">' + esc(SE_DELA.text) + '</textarea></label>'
    + '<div class="up-btns pdf-btns se-dela-btns">'
    + '<button type="button" class="btn primary se-wa" data-a="seDelaWa">Öppna WhatsApp</button>'
    + '<button type="button" class="btn" data-a="seDelaKopiera">Kopiera texten</button>'
    + '<button type="button" class="btn" data-a="seDelaPdf">' + (mob ? 'Skicka PDF' : 'Ladda ner PDF') + '</button>'
    + '<button type="button" class="btn ghost" data-a="pdfClose">Stäng</button></div>'
    + (mob ? '' : '<p class="tiny muted">På datorn: ladda ner PDF:en och dra in den i WhatsApp Web eller mejlet.</p>')
    + '</div></div>';
  r.querySelector('#se-dela-txt')?.addEventListener('input', e => { if (SE_DELA) SE_DELA.text = e.target.value; });
  r.querySelector('[data-a=seDelaWa]')?.focus();
}
/* Knappen i veckokortet */
const __seVeckaHTMLDela = seVeckaHTML;
seVeckaHTML = function (v) {
  const h = __seVeckaHTMLDela.apply(this, arguments);
  const m = '<button type="button" class="btn sm" data-a="sePdfVecka" data-k="' + v.k + '">PDF</button>';
  return h.replace(m, m + '<button type="button" class="btn sm primary" data-a="seDela" data-k="' + v.k + '">Skicka veckan</button>');
};
/* PDF:ens Dela-knapp skickar med veckans text när PDF:en kommer från ”Skicka veckan” */
const __pdfShareDela = A.pdfShare;
Object.assign(A, {
  seDela: el => seDelaOppna(el.dataset.k),
  seDelaWa: () => {
    const t = (SE_DELA && SE_DELA.text) || ''; if (!t) return;
    const w = window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
    if (!w) location.href = 'https://wa.me/?text=' + encodeURIComponent(t);
  },
  seDelaKopiera: async () => {
    const t = (SE_DELA && SE_DELA.text) || '';
    try { await navigator.clipboard.writeText(t); toast('Texten är kopierad'); }
    catch (e) { const ta = $('#se-dela-txt'); if (ta) { ta.focus(); ta.select(); } toast('Markerad – kopiera med Ctrl+C eller håll in och välj Kopiera'); }
  },
  seDelaPdf: () => { if (!SE_DELA) return; SE_DELA.pdf = true; closeM2(); sePdfVecka(SE_DELA.k); },
  pdfShare: async () => {
    const P = PDF_LAST; if (!P) return;
    if (!(SE_DELA && SE_DELA.pdf)) return __pdfShareDela();
    try { await navigator.share({ files: [new File([P.blob], P.fn, { type: 'application/pdf' })], title: P.name, text: SE_DELA.text }); }
    catch (e) { if (!e || e.name !== 'AbortError') toast('Kunde inte dela – ladda ner i stället'); }
  },
  pdfClose: () => { if (SE_DELA) SE_DELA.pdf = false; closeM2(); },
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.se-dela textarea{width:100%;font:inherit;font-size:15px;line-height:1.45;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#cfd6cc);resize:vertical;min-height:180px}'
    + '.se-dela-btns{flex-wrap:wrap}.se-dela .se-wa{background:#1f7a4d;border-color:#1f7a4d;color:#fff}'
    + '@media (max-width:520px){.se-dela-btns .btn{flex:1 1 calc(50% - 8px)}}';
  document.head.appendChild(css);
})();
