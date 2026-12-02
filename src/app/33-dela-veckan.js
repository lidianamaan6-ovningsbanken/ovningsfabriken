/* ===== Skicka veckan (WhatsApp och andra appar) =====
 * Varje veckokort i säsongen får knappen ”Skicka veckan”. Rutan förbereder veckans PDF (alla pass och alla övningar)
 * direkt när den öppnas, och visar en färdig text som går att ändra.
 * – Mobil: ”Skicka i WhatsApp” delar PDF:en och texten via telefonens delningsmeny – tränaren väljer WhatsApp och gruppen.
 *   Texten kopieras också, så den kan klistras in om WhatsApp bara tar med filen.
 * – Dator: ”Ladda ner PDF och öppna WhatsApp” sparar PDF:en och öppnar WhatsApp med texten; filen dras in i chatten.
 * – Bara text / Kopiera texten finns kvar som alternativ.
 * En WhatsApp-länk kan inte bära filer, därför går PDF:en via delningsmenyn. Appen skickar aldrig något själv. */
let SE_DELA = null;
function seDelaText(v) {
  const s0 = v.list[0]; const p = ((ST.season || {}).periods || []).find(x => x.id === s0.periodId) || {};
  const tema = p.lp ? lpThemeName(p.lp) : (p.stage || String(s0.name || '').split(' – ').slice(1).join(' – '));
  const lag = (() => { try { const t = clubTeam(); return t ? t.name : ''; } catch (e) { return ''; } })();
  const rad = s => { const d = new Date(s.date + 'T12:00'); return '• ' + seDagNamn(d) + ' ' + seDatum(d) + (s.time ? ' kl ' + s.time : '') + ' – ' + sessTotal(s) + ' min'; };
  const ovn = []; v.list.forEach(s => s.blocks.forEach(b => { const n = b.ex && b.ex.name; if (n && !ovn.includes(n)) ovn.push(n); }));
  return ['Vecka ' + v.w + (lag ? ' – ' + lag : ''), tema ? 'Tema: ' + tema : '', '', 'Träningar:', ...v.list.map(rad), '',
    ovn.length ? 'Veckans övningar: ' + ovn.join(', ') + '.' : '', 'Alla pass och övningar finns i PDF:en.', '', 'Ta med vattenflaska, benskydd och rätt skor. Hör av er om ni inte kan komma.']
    .filter((x, i, a) => x !== '' || (a[i - 1] !== '' && i > 0)).join('\n').trim();
}
const seMobil = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] })); } catch (e) { return false; } };
const seFilnamn = v => { let lag = ''; try { lag = (clubTeam() || {}).name || ''; } catch (e) { } return ('Vecka ' + v.w + (lag ? ' ' + lag : '')).replace(/[^\wåäöÅÄÖ \-]+/g, '').replace(/\s+/g, ' ').trim() + '.pdf'; };
/* Veckans PDF som fil, utan PDF-rutan: samma innehåll som knappen PDF (översikt, en sida per dag, varje övning en gång) */
async function seVeckaFil(k) {
  const v = seVeckaAv(k); if (!v || !v.list.length) return null;
  const orig = savePdf; let blob = null;
  savePdf = async doc => { blob = doc.output('blob'); };
  try { await sePdfVecka(k); } finally { savePdf = orig; }
  return blob ? new File([blob], seFilnamn(v), { type: 'application/pdf' }) : null;
}
function seDelaKnappar() {
  const r = $('#m2-root'); const d = SE_DELA; if (!r || !d) return;
  const b = r.querySelector('[data-a=seDelaSkicka]'); const st = r.querySelector('.se-dela-st'); if (!b) return;
  b.disabled = !d.fil;
  b.textContent = d.fil ? (d.mob ? 'Skicka i WhatsApp – PDF och text' : 'Ladda ner PDF och öppna WhatsApp') : d.fel ? 'PDF:en kunde inte skapas' : 'Förbereder PDF …';
  if (st) st.textContent = d.fil ? 'PDF klar: ' + d.fil.name + ' · ' + Math.max(1, Math.round(d.fil.size / 1024)) + ' kB' : d.fel ? 'Skicka texten i stället, eller försök igen.' : 'Alla pass och övningar läggs i en PDF …';
}
function seDelaOppna(k) {
  const v = seVeckaAv(k); if (!v || !v.list.length) return;
  const mob = seMobil();
  SE_DELA = { k, text: seDelaText(v), mob, fil: null, fel: false };
  const r = $('#m2-root'); if (!r) return;
  r.innerHTML = '<div class="modal-wrap pdf-wrap" role="dialog" aria-modal="true" aria-labelledby="se-dela-h"><div class="modal pdfm se-dela">'
    + '<h2 id="se-dela-h">Skicka vecka ' + esc(String(v.w)) + '</h2>'
    + '<p class="small muted">PDF:en med alla pass och övningar skickas tillsammans med texten. Du väljer själv vem det skickas till.</p>'
    + '<label class="stack" style="gap:6px"><span class="label">Meddelande</span><textarea id="se-dela-txt" rows="9">' + esc(SE_DELA.text) + '</textarea></label>'
    + '<button type="button" class="btn primary se-wa" data-a="seDelaSkicka" disabled>Förbereder PDF …</button>'
    + '<p class="tiny muted se-dela-st" role="status">Alla pass och övningar läggs i en PDF …</p>'
    + '<div class="up-btns pdf-btns se-dela-btns">'
    + '<button type="button" class="btn" data-a="seDelaWa">Bara text i WhatsApp</button>'
    + '<button type="button" class="btn" data-a="seDelaKopiera">Kopiera texten</button>'
    + '<button type="button" class="btn ghost" data-a="seDelaStang">Stäng</button></div>'
    + (mob ? '' : '<p class="tiny muted">På datorn sparas PDF:en och WhatsApp öppnas med texten. Dra sedan in filen i chatten.</p>')
    + '</div></div>';
  r.querySelector('#se-dela-txt')?.addEventListener('input', e => { if (SE_DELA) SE_DELA.text = e.target.value; });
  const d = SE_DELA;
  seVeckaFil(k).then(f => { if (SE_DELA !== d) return; d.fil = f; d.fel = !f; seDelaKnappar(); if (f) $('#m2-root [data-a=seDelaSkicka]')?.focus(); })
    .catch(() => { if (SE_DELA !== d) return; d.fel = true; seDelaKnappar(); });
}
/* Knappen i veckokortet */
const __seVeckaHTMLDela = seVeckaHTML;
seVeckaHTML = function (v) {
  const h = __seVeckaHTMLDela.apply(this, arguments);
  const m = '<button type="button" class="btn sm" data-a="sePdfVecka" data-k="' + v.k + '">PDF</button>';
  return h.replace(m, m + '<button type="button" class="btn sm primary" data-a="seDela" data-k="' + v.k + '">Skicka veckan</button>');
};
const seWaOppna = t => { const u = 'https://wa.me/?text=' + encodeURIComponent(t); const w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u; };
Object.assign(A, {
  seDela: el => seDelaOppna(el.dataset.k),
  seDelaSkicka: async () => {
    const d = SE_DELA; if (!d || !d.fil) return;
    if (d.mob) {
      /* Texten kopieras först: tar WhatsApp bara med filen kan texten klistras in direkt */
      try { await navigator.clipboard.writeText(d.text); } catch (e) { }
      try { await navigator.share({ files: [d.fil], text: d.text, title: d.fil.name.replace(/\.pdf$/, '') }); toast('Skickat. Syns inte texten? Den är kopierad – klistra in den.'); }
      catch (e) { if (!e || e.name !== 'AbortError') toast('Delningen fungerade inte här – använd Bara text i WhatsApp'); }
      return;
    }
    const url = URL.createObjectURL(d.fil); const a = document.createElement('a'); a.href = url; a.download = d.fil.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    seWaOppna(d.text); toast('PDF:en är sparad som ' + d.fil.name + ' – dra in den i chatten');
  },
  seDelaWa: () => { const t = (SE_DELA && SE_DELA.text) || ''; if (t) seWaOppna(t.replace(/\nAlla pass och övningar finns i PDF:en\./, '')); },
  seDelaKopiera: async () => {
    const t = (SE_DELA && SE_DELA.text) || '';
    try { await navigator.clipboard.writeText(t); toast('Texten är kopierad'); }
    catch (e) { const ta = $('#se-dela-txt'); if (ta) { ta.focus(); ta.select(); } toast('Markerad – kopiera med Ctrl+C eller håll in och välj Kopiera'); }
  },
  seDelaStang: () => { SE_DELA = null; closeM2(); },
});
(function () {
  const css = document.createElement('style');
  css.textContent = '.se-dela textarea{width:100%;font:inherit;font-size:15px;line-height:1.45;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#cfd6cc);resize:vertical;min-height:160px}'
    + '.se-dela .se-wa{width:100%;min-height:54px;font-size:16px;background:#1f7a4d;border-color:#1f7a4d;color:#fff;margin-top:4px}'
    + '.se-dela .se-wa:disabled{opacity:.6}.se-dela-st{margin:2px 0 6px}'
    + '.se-dela-btns{flex-wrap:wrap}@media (max-width:520px){.se-dela-btns .btn{flex:1 1 calc(50% - 8px)}}';
  document.head.appendChild(css);
})();
