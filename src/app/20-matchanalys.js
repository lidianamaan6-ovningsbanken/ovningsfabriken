/* ---------- Matchanalys: lokal första version ---------- */
const MA_KEY = 'of_match_analysis_v1';
let MA_OPEN = false, MA_URL = '', MA_VIDEO = null, MA_KIND = 'Speluppbyggnad', MA_REC_KIND = 'Speluppbyggnad';
const maRead = () => { try { return JSON.parse(localStorage.getItem(MA_KEY) || '[]'); } catch (_) { return []; } };
const maWrite = rows => localStorage.setItem(MA_KEY, JSON.stringify(rows));
const maDb = () => new Promise((resolve, reject) => { const q = indexedDB.open('of-match-analysis', 1); q.onupgradeneeded = () => q.result.createObjectStore('videos'); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
async function maVideoPut(id, file) { const db = await maDb(); return new Promise((resolve, reject) => { const tx = db.transaction('videos', 'readwrite'); tx.objectStore('videos').put(file, id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); }); }
async function maVideoGet(id) { const db = await maDb(); return new Promise((resolve, reject) => { const q = db.transaction('videos').objectStore('videos').get(id); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); }); }
const maFmt = n => { n = Math.max(0, Math.floor(Number(n) || 0)); return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'); };
function matchAnalysisEntryHTML() { const rows=maRead(), current=rows[0]; return '<section class="ma-entry"><div class="ma-entry-copy"><span class="ma-eyebrow">NYTT · MATCHVIDEO</span><h2>Matchanalys</h2><p>Samla matchklipp, observationer och nästa träningsidé på ett ställe.</p></div><button class="btn primary" type="button" data-a="openMatchAnalysis">'+(current?'Öppna analys':'Starta analys')+' <span aria-hidden="true">→</span></button>'+(current?'<span class="ma-entry-status">'+esc(current.name)+' · '+current.events.length+' observationer</span>':'<span class="ma-entry-status">Videon stannar på den här enheten – den laddas aldrig upp</span>')+'</section>'; }
const MA_STAGES = [['Anfall','Speluppbyggnad'],['Anfall','Komma till avslut och göra mål'],['Anfall','Kontring'],['Försvar','Förhindra speluppbyggnad'],['Försvar','Förhindra och rädda avslut'],['Försvar','Återerövring'],['Omställning','Omställning till anfall'],['Omställning','Omställning till försvar']];
/* Observationer sparade före ändringen har fyra gamla kategorier: de mappas till skede */
const MA_LEGACY = { press: 'Förhindra speluppbyggnad', 'omställning': 'Omställning till anfall', avslut: 'Komma till avslut och göra mål', uppbyggnad: 'Speluppbyggnad' };
const maStageOf = kind => MA_LEGACY[kind] || kind;
function maKindOptions(sel) { let h = '', ph = ''; MA_STAGES.forEach(([p, s]) => { if (p !== ph) { if (ph) h += '</optgroup>'; h += '<optgroup label="' + p + '">'; ph = p; } h += '<option value="' + s + '"' + (s === sel ? ' selected' : '') + '>' + s + '</option>'; }); return h + '</optgroup>'; }
/* Sammanfattning: hur många observationer per skede. Varje rad är en knapp som spelar klippen i skedet */
function maSummaryHTML(rows) {
  if (!rows.length) return '';
  const count = {}; rows.forEach(r => { const st = maStageOf(r.kind); count[st] = (count[st] || 0) + 1; });
  const total = rows.length;
  const lines = MA_STAGES.map(([, st]) => { const n = count[st] || 0, pct = Math.round(n / total * 100); return '<button type="button" class="ma-sum-row" data-a="maPlayStage" data-k="' + esc(st) + '"' + (n ? '' : ' disabled') + '><span>' + esc(st) + '</span><span class="ma-sum-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span><b>' + n + '</b></button>'; }).join('');
  return '<div class="ma-summary" role="group" aria-label="Fördelning av observationer"><p class="ma-sum-title">Fördelning · ' + total + ' observationer · välj ett skede för att spela klippen</p>' + lines + '<div class="ma-sum-play"><p class="ma-sum-status" id="ma-play-status" aria-live="polite"></p><button type="button" class="btn" id="ma-play-stop" data-a="maPlayStop"' + (MA_PLAY ? '' : ' hidden') + '>Stoppa klipp</button></div></div>';
}
function maRecommendations() { const st = maStageOf(MA_REC_KIND); return BANK.filter(b => b.stage === st).slice(0, 3); }
function maRender() { const root=$('#match-analysis-root'); if(!root)return; if(!MA_OPEN){root.innerHTML='';return;} const oldPlayer=$('#ma-player'), restoreTime=oldPlayer?.currentTime||0, oldNote=$('#ma-note')?.value||'', rows=maRead(), item=MA_VIDEO&&rows.find(x=>x.id===MA_VIDEO), eventRows=item?.events||[], clipRows=item?.clips||[];
root.innerHTML='<div class="ma-backdrop" data-a="closeMatchAnalysis"><section class="ma-panel" role="dialog" aria-modal="true" aria-labelledby="ma-title" data-ma-panel><header class="ma-head"><div><span class="ma-eyebrow">ÖVNINGSFABRIKEN · MATCHANALYS</span><h2 id="ma-title">Från match till nästa träning</h2></div><button type="button" class="ma-close" data-a="closeMatchAnalysis" aria-label="Stäng">×</button></header>'+
'<div class="ma-grid"><aside class="ma-side"><div class="ma-step"><span>01</span><div><b>Öppna videofil</b><small>MP4, MOV eller WebM · videon och anteckningarna stannar på den här enheten. Byter du telefon, rensar webbläsarens data eller avinstallerar appen kan de försvinna.</small></div></div><label class="ma-upload">'+(item?'<span class="ma-upload-icon">✓</span><b>'+esc(item.name)+'</b><small>Välj en annan video</small>':'<span class="ma-upload-icon">↑</span><b>Öppna videofil på den här enheten</b><small>Tryck för att välja en fil</small>')+'<input id="ma-file" type="file" accept="video/*"></label>'+(rows.length?'<label class="ma-label">Senaste analyser</label>'+rows.map(x=>'<button class="ma-saved '+(x.id===MA_VIDEO?'on':'')+'" data-a="selectMatchAnalysis" data-id="'+x.id+'"><b>'+esc(x.name)+'</b><small>'+x.events.length+' observationer · '+new Date(x.updated).toLocaleDateString('sv-SE')+'</small></button>').join(''):'')+'<div class="ma-privacy">🔒 Videon lämnar inte den här enheten i den här versionen.</div></aside>'+
'<div class="ma-main">'+(item?'<div class="ma-player-wrap"><video class="ma-player" id="ma-player" controls playsinline></video><div class="ma-now">Position <b id="ma-time">00:00</b></div></div><div class="ma-toolbar"><div><label class="ma-label" for="ma-kind">Vad såg du?</label><select id="ma-kind">'+maKindOptions(MA_KIND)+'</select></div><textarea id="ma-note" maxlength="240" placeholder="Skriv kort vad som hände och vad du vill följa upp"></textarea><button class="btn primary" data-a="addMatchEvent" type="button">＋ Lägg till vid <span id="ma-add-time">00:00</span></button></div><div class="ma-clipbar"><b>Spara ett klipp</b><span>Markera start och slut i videon.</span><button class="btn" data-a="markClipStart" type="button">Markera start</button><span id="ma-clip-start">Ingen start vald</span><button class="btn" data-a="saveMatchClip" type="button">Spara klipp</button></div><div class="ma-columns"><section><div class="ma-section-head"><div><span class="ma-eyebrow">MATCHLOGG</span><h3>Observationer <span>'+eventRows.length+'</span></h3></div></div>'+maSummaryHTML(eventRows)+(eventRows.length?eventRows.slice().reverse().map(ev=>'<article class="ma-event"><time>'+maFmt(ev.time)+'</time><div><b>'+esc(maStageOf(ev.kind))+'</b><p>'+esc(ev.note)+'</p></div><button class="ma-delete" data-a="deleteMatchEvent" data-id="'+ev.id+'" aria-label="Ta bort observation">×</button></article>').join(''):'<div class="ma-empty">Pausa videon och lägg till din första observation.</div>')+(clipRows.length?'<h3 class="ma-subhead">Sparade klipp</h3>'+clipRows.map(c=>'<div class="ma-clip"><span>▶</span><b>'+maFmt(c.start)+'–'+maFmt(c.end)+'</b><small>'+esc(c.note||'Matchklipp')+'</small><button class="ma-delete" data-a="deleteMatchClip" data-id="'+c.id+'">×</button></div>').join(''):'')+'</section><section><div class="ma-section-head"><div><span class="ma-eyebrow">NÄSTA TRÄNING</span><h3>Övningsförslag</h3></div></div><label class="ma-label" for="ma-rec-kind">Utifrån område</label><select id="ma-rec-kind">'+maKindOptions(MA_REC_KIND)+'</select><p class="ma-rec-hint">Förslag från din övningsbank – inte AI-analys.</p>'+maRecommendations().map(b=>'<button class="ma-rec" data-a="maOpenExercise" data-id="'+b.id+'"><span class="ma-rec-icon">↗</span><span><b>'+esc(b.name)+'</b><small>'+esc(b.stage||'Övning')+' · Visa övningen</small></span></button>').join('')+'</section></div>':'<div class="ma-empty">Öppna en videofil på den här enheten för att börja analysen. Videon och dina anteckningar stannar i den här webbläsaren.</div>')+'</div></div></section></div>';
const video=$('#ma-player'); if(video&&MA_URL) { if(video.src!==MA_URL){video.src=MA_URL;video.addEventListener('loadedmetadata',()=>{video.currentTime=Math.min(restoreTime,video.duration||restoreTime);},{once:true});} video.ontimeupdate=()=>{const t=maFmt(video.currentTime);const a=$('#ma-time'),b=$('#ma-add-time');if(a)a.textContent=t;if(b)b.textContent=t;}; const note=$('#ma-note');if(note)note.value=oldNote;}const start=$('#ma-clip-start');if(start&&window.MA_CLIP_START!=null)start.textContent='Start '+maFmt(window.MA_CLIP_START);const recSel=$('#ma-rec-kind'),kindSel=$('#ma-kind');if(recSel)recSel.value=MA_REC_KIND;if(kindSel)kindSel.value=MA_KIND;
}
function maSaveEvent() { const v=$('#ma-player'), note=($('#ma-note')?.value||'').trim(); if(!v||!note){toast(!v?'Öppna en videofil först':'Skriv en kort observation');return;}const rows=maRead(),item=rows.find(x=>x.id===MA_VIDEO);if(!item)return;item.events.push({id:uid(),time:v.currentTime,kind:MA_KIND,note});item.updated=Date.now();maWrite(rows);maRender(); }
document.addEventListener('change',async e=>{if(e.target.id==='ma-file'&&e.target.files?.[0]){const f=e.target.files[0];if(!f.type.startsWith('video/')){toast('Välj en videofil');return;}const id='ma-'+uid();/* Prestanda: videon visas direkt – sparandet på enheten sker i bakgrunden */const rows=maRead();rows.unshift({id,name:f.name.slice(0,90),size:f.size,type:f.type,updated:Date.now(),events:[],clips:[]});maWrite(rows);MA_VIDEO=id;if(MA_URL)URL.revokeObjectURL(MA_URL);MA_URL=URL.createObjectURL(f);maRender();toast('Videon är redo – du kan börja analysera direkt');try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(_){}maVideoPut(id,f).then(()=>toast('Videon är sparad på enheten')).catch(()=>toast('Videon kunde inte sparas på enheten – den finns kvar tills du stänger appen'));}if(e.target.id==='ma-kind')MA_KIND=e.target.value;if(e.target.id==='ma-rec-kind'){MA_REC_KIND=e.target.value;maRender();}});
function maOpen() { MA_OPEN=true; if(!document.querySelector('#match-analysis-root'))document.body.insertAdjacentHTML('beforeend','<div id="match-analysis-root"></div>'); const rows=maRead();MA_VIDEO=MA_VIDEO||rows[0]?.id||null; maRender();if(MA_VIDEO)maVideoGet(MA_VIDEO).then(f=>{if(f){if(MA_URL)URL.revokeObjectURL(MA_URL);MA_URL=URL.createObjectURL(f);maRender();}}).catch(()=>toast('Videofilen finns inte längre på den här enheten'));document.body.style.overflow='hidden'; }
Object.assign(A,{openMatchAnalysis:()=>maOpen(),maOpenExercise:el=>{const ex=findEx(el.dataset.id);MA_OPEN=false;maRender();document.body.style.overflow=MOPEN?'hidden':'';if(ex)openBoard(ex);},closeMatchAnalysis:(el,e)=>{if(el?.classList.contains('ma-backdrop')&&e.target!==el)return;MA_OPEN=false;maRender();document.body.style.overflow=MOPEN?'hidden':'';},selectMatchAnalysis:el=>{MA_VIDEO=el.dataset.id;MA_URL='';maVideoGet(MA_VIDEO).then(f=>{if(f)MA_URL=URL.createObjectURL(f);maRender();});},addMatchEvent:()=>maSaveEvent(),markClipStart:()=>{const v=$('#ma-player');if(!v)return toast('Öppna en videofil först');window.MA_CLIP_START=v.currentTime;const s=$('#ma-clip-start');if(s)s.textContent='Start '+maFmt(v.currentTime);},saveMatchClip:()=>{const v=$('#ma-player');if(!v||window.MA_CLIP_START==null)return toast('Markera klippets start först');if(v.currentTime<=window.MA_CLIP_START)return toast('Spela fram till klippets slut först');const rows=maRead(),item=rows.find(x=>x.id===MA_VIDEO);item.clips.push({id:uid(),start:window.MA_CLIP_START,end:v.currentTime,note:($('#ma-note')?.value||'').trim()});item.updated=Date.now();window.MA_CLIP_START=null;maWrite(rows);maRender();},deleteMatchEvent:el=>{const rows=maRead(),item=rows.find(x=>x.id===MA_VIDEO);item.events=item.events.filter(x=>x.id!==el.dataset.id);item.updated=Date.now();maWrite(rows);maRender();},deleteMatchClip:el=>{const rows=maRead(),item=rows.find(x=>x.id===MA_VIDEO);item.clips=item.clips.filter(x=>x.id!==el.dataset.id);item.updated=Date.now();maWrite(rows);maRender();}});

async function startWorkspace() {
try {
  if (coachSync) {
    await loadCoachPlans();
    const notice = document.createElement('p');
    notice.id = 'coach-sync';
    notice.className = 'of-coach-sync-status';
    notice.setAttribute('role','status');
    document.querySelector('#app').before(notice);
    coachSyncNotice();
  }
  restore();
  if (SIGNED_IN_TEAM && ST.team !== SIGNED_IN_TEAM) {
    const authenticatedTeam = CLUB_TEAMS.find(t => t.id === SIGNED_IN_TEAM);
    if (!authenticatedTeam) throw new Error('Det inloggade laget saknas i lagkatalogen.');
    applyTeam(authenticatedTeam);
    ST.lpAge = Math.max(8, Math.min(17, authenticatedTeam.u));
    ST.bankJ = { t: authenticatedTeam.id, sf: '' };
  }
  if (SIGNED_IN_TEAM && ST.bankJ?.t && !workspaceVisibleTeams().some(t => t.id === ST.bankJ.t)) ST.bankJ = { t: SIGNED_IN_TEAM, sf: '' };
  if (!ST.workspaceStarted) {
    ST.workspaceStarted = true;
    ST.view = 'today';
    persist();
  }
  render();
  if (!PERSONAL_COACH && !IS_OPEN) initDb().catch(error => console.error('Kunde inte starta lagringen', error));
} catch (error) {
  console.error('Övningsfabriken kunde inte starta', error);
  const app = $('#app');
  app.innerHTML = '<h1>Övningsfabriken</h1><p role="alert">Sidan eller lagets planering kunde inte laddas. Ladda om och försök igen.</p>';
}


}
startWorkspace();

/* Prestanda: när appen är igång och telefonen vilar förbereds övningsbanken (sortering och miniatyrer),
   så att första besöket i Övningsbanken går lika snabbt som de följande. */
(function () {
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1200));
  idle(() => { try { workspaceBankCards(); } catch (e) { } }, { timeout: 4000 });
})();

/* Prestanda: PDF-biblioteket förladdas i bakgrunden så att första PDF:en skapas utan väntan */
(function () {
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 6000));
  setTimeout(() => idle(() => { try { const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = 'assets/vendor/jspdf-2.5.1.umd.min.js?v=2.5.1'; document.head.appendChild(l); } catch (e) { } }, { timeout: 15000 }), 5000);
})();


/* Klipp per skede: varje observation spelas från några sekunder före till några sekunder efter */
const MA_PRE = 5, MA_POST = 10;
let MA_PLAY = null;
function maPlayStage(stage) {
  const v = $('#ma-player'); if (!v) { toast('Öppna en videofil först'); return; }
  const item = maRead().find(x => x.id === MA_VIDEO);
  const list = (item?.events || []).filter(e => maStageOf(e.kind) === stage).sort((a, b) => a.time - b.time)
    .map(e => ({ start: Math.max(0, e.time - MA_PRE), end: e.time + MA_POST }));
  if (!list.length) { toast('Inga observationer i det här skedet'); return; }
  MA_PLAY = { list, i: 0, stage, vid: MA_VIDEO };
  v.currentTime = list[0].start; v.play && v.play().catch(() => {});
  maPlayStatus();
}
function maPlayTick(v) {
  const p = MA_PLAY; if (!p) return;
  if (p.vid !== MA_VIDEO) { maPlayStop(); return; } /* användaren bytte film: klippen hör till den förra */
  const c = p.list[p.i];
  if (v.currentTime >= c.end) {
    p.i++;
    if (p.i >= p.list.length) { v.pause(); toast('Klippen är klara'); maPlayStop(); return; }
    v.currentTime = p.list[p.i].start;
    maPlayStatus();
  }
}
function maPlayStop() { MA_PLAY = null; const v = $('#ma-player'); if (v) v.pause(); const st = $('#ma-play-status'); if (st) st.textContent = ''; const b = $('#ma-play-stop'); if (b) b.hidden = true; }
function maPlayStatus() {
  const p = MA_PLAY, st = $('#ma-play-status'), b = $('#ma-play-stop');
  if (st) st.textContent = p ? 'Klipp ' + (p.i + 1) + ' av ' + p.list.length + ' · ' + p.stage : '';
  if (b) b.hidden = !p;
}
document.addEventListener('timeupdate', e => { if (e.target && e.target.id === 'ma-player') maPlayTick(e.target); }, true);
Object.assign(A, { maPlayStage: el => maPlayStage(el.dataset.k), maPlayStop: () => maPlayStop() });
