/* Synkar övningssiffrorna på startsidan (index.html) med appens egna räknare.
 * Läser in appens källfiler (src/app, samma ordning som bygget) i en tom miljö utan webbläsare
 * och läser BANK (övningsbanken) och OF_EXERCISE_FILM_IDS (filmade övningar) därifrån.
 * Körs:  node verktyg/synka_hemsida.js             → uppdaterar index.html
 *        node verktyg/synka_hemsida.js --kontroll  → avslutar med fel om siffrorna inte stämmer
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROT = path.resolve(__dirname, '..');

// En "allt-går"-stub: alla egenskaper och anrop lyckas, så att DOM-kod vid start inte stoppar inläsningen.
function stub() {
  const f = function () { return p; };
  const p = new Proxy(f, {
    get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === 'then' ? undefined : p,
    apply: () => p, construct: () => p,
    set: () => true,
  });
  return p;
}

function laddaApp() {
  const filer = fs.readdirSync(path.join(ROT, 'src/app')).filter(f => f.endsWith('.js')).sort();
  const kalla = filer.map(f => fs.readFileSync(path.join(ROT, 'src/app', f), 'utf8')).join('\n;\n');
  const ctx = {};
  ['window', 'document', 'localStorage', 'sessionStorage', 'navigator', 'location', 'history', 'matchMedia', 'fetch', 'indexedDB'].forEach(k => ctx[k] = stub());
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  ctx.console = { log() {}, info() {}, warn() {}, error() {} }; ctx.setTimeout = () => 0; ctx.setInterval = () => 0; ctx.requestAnimationFrame = () => 0;
  ctx.addEventListener = () => {}; ctx.Image = function () { return stub(); };
  // Webbläsarklasser som koden bara instansierar vid start.
  ['MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Event', 'CustomEvent', 'HTMLElement', 'Element', 'Node',
   'DOMParser', 'Blob', 'FileReader', 'Notification', 'Audio', 'AbortController', 'MessageChannel', 'URL', 'Worker',
   'CSSStyleSheet', 'DOMRect', 'Path2D', 'ImageData', 'Option', 'XMLHttpRequest', 'WebSocket', 'BroadcastChannel'].forEach(k => ctx[k] = function () { return stub(); });
  ['performance', 'crypto', 'screen', 'visualViewport', 'customElements', 'speechSynthesis', 'indexedDB', 'caches'].forEach(k => { if (!ctx[k]) ctx[k] = stub(); });
  ctx.atob = s => Buffer.from(s, 'base64').toString('binary'); ctx.btoa = s => Buffer.from(s, 'binary').toString('base64');
  ctx.TextEncoder = TextEncoder; ctx.TextDecoder = TextDecoder;
  vm.createContext(ctx);
  // Bara inläsning: definitioner körs, men inget startar.
  vm.runInContext(kalla, ctx, { filename: 'appen.js', timeout: 20000 });
  return {
    ovningar: vm.runInContext('BANK.length', ctx),
    filmade: vm.runInContext('OF_EXERCISE_FILM_IDS.size', ctx),
  };
}

// Avrundar nedåt till närmaste 50 och skriver med hårt mellanslag, som sidan gör i dag ("1&nbsp;550").
function formatera(n) {
  return String(Math.floor(n / 50) * 50).replace(/\B(?=(\d{3})+(?!\d))/g, '&nbsp;');
}

const kontroll = process.argv.includes('--kontroll');
const antal = laddaApp();
const ovn = formatera(antal.ovningar);
const fil = path.join(ROT, 'index.html');
const html = fs.readFileSync(fil, 'utf8');
const ny = html
  .replace(/(Över |över |i )(\d{1,3}(?:(?:&nbsp;| )\d{3})+)(?= övning)/g, (m, pre) => pre + ovn)
  .replace(/(\d{1,3}(?:&nbsp;\d{3})+)\+/g, () => ovn + '+')
  .replace(/Över (\d{1,3}(?:&nbsp;\d{3})+)/g, () => 'Över ' + ovn);
console.log(JSON.stringify({ ovningar: antal.ovningar, filmade: antal.filmade, hemsidan: ovn }));
if (kontroll) {
  if (ny !== html) { console.error('FEL: startsidan visar fel antal övningar. Kör node verktyg/synka_hemsida.js.'); process.exit(1); }
  console.log('OK: startsidans siffror stämmer med appen.');
} else {
  fs.writeFileSync(fil, ny);
  console.log(ny === html ? 'index.html oförändrad.' : 'index.html uppdaterad.');
}
