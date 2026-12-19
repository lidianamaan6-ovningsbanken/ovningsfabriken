import { useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useGame, nextUnsolved } from './store';
import { FINAL_CODE, INTRO, INTRO_LINES, REVEAL_LINES, REWARD, STATIONS, SUSPECTS, TAGLINE, TITLE, norm, type Line } from './data';
import { sfx } from './sound';
import { hotelName, hotelLink, hotelSite } from './hotel';
import QRCode from 'qrcode';

const TOTAL = STATIONS.length;
/** Hotellets namn: från länken (?hotel=) eller standardnamnet. */
const HOTEL = hotelName();
const SITE = hotelSite();

function speak(text: string) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'sv-SE';
  u.rate = 0.92;
  speechSynthesis.speak(u);
}

const linesToText = (lines: Line[]) => lines.map((l) => (l.speaker ? `${l.speaker}: ${l.text}` : l.text)).join(' ');

function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'link' }) {
  const base =
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 py-3 text-lg font-bold tracking-wide transition duration-200 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer';
  const styles = {
    primary:
      'bg-gradient-to-b from-[#f3d48f] to-[#c8973f] text-[#1a1408] shadow-lg shadow-black/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brass/20',
    secondary: 'border border-brass/70 text-linen hover:bg-brass/10',
    link: 'min-h-11 px-2 text-brass underline underline-offset-4 decoration-brass/50 hover:decoration-brass',
  }[variant];
  return (
    <button {...props} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-[0.3em] text-brass/90">{children}</p>;
}

/** Dialog och berättarröst som text. Fungerar även med ljudet avstängt. */
function Dialogue({ lines, dark = true }: { lines: Line[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      {lines.map((l, i) => (
        <p
          key={i}
          className={`fade-up text-lg leading-relaxed ${dark ? 'text-linen/90' : 'text-[#2b3a33]'} ${
            l.speaker ? '' : 'italic opacity-90'
          }`}
          style={{ animationDelay: `${i * 120}ms` }}
        >
          {l.speaker && (
            <b className={`mr-2 font-display text-xl not-italic tracking-wide ${dark ? 'text-brass' : 'text-[#7a5a24]'}`}>
              {l.speaker}
            </b>
          )}
          {l.text}
        </p>
      ))}
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { reset, screen } = useGame();
  const [askReset, setAskReset] = useState(false);
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-brass/20 bg-forest/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <span className="font-display text-lg tracking-[0.2em] text-brass">HOTEL MYSTERY</span>
          {screen !== 'welcome' &&
            (askReset ? (
              <div className="flex items-center gap-3 text-sm">
                <span className="text-soft">Börja om? Framstegen försvinner.</span>
                <Button variant="link" onClick={() => reset()}>
                  Ja
                </Button>
                <Button variant="link" onClick={() => setAskReset(false)}>
                  Nej
                </Button>
              </div>
            ) : (
              <Button variant="link" onClick={() => setAskReset(true)}>
                Börja om
              </Button>
            ))}
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-5 pb-20 pt-8">{children}</main>
    </div>
  );
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.6 + Math.random() * 2,
        color: ['#e0b96f', '#f3d48f', '#a3323f', '#2a5244', '#f4ecdb'][i % 5],
      })),
    [],
  );
  return (
    <>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti"
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </>
  );
}

function Welcome() {
  const setScreen = useGame((s) => s.setScreen);
  return (
    <div className="fade-up">
      <section className="relative -mx-5 -mt-8 mb-12 min-h-[72dvh] overflow-hidden sm:mx-0 sm:rounded-sm">
        <img src="img/hotel.jpg" alt="Herrgårdens receptionshall i kvällsljus" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/10" />
        <div className="relative flex h-full min-h-[72dvh] flex-col justify-end gap-6 p-7 pb-12 sm:p-12">
          <Eyebrow>{HOTEL} · Ett digitalt mysterium</Eyebrow>
          <h1 className="font-display text-5xl leading-[1.05] sm:text-7xl">{TITLE}</h1>
          <p className="font-display text-2xl text-brass/90">{TAGLINE}</p>
          <p className="max-w-xl text-lg text-linen/85">{INTRO}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Button onClick={() => setScreen('briefing')}>Starta mysteriet</Button>
            {SITE && (
              <a href={SITE} target="_blank" rel="noopener noreferrer" className="text-brass underline underline-offset-4">
                Besök {HOTEL}
              </a>
            )}
          </div>
        </div>
      </section>

      <ul className="grid gap-4 sm:grid-cols-3">
        {[
          [`${TOTAL} stationer`, 'Scener, gåtor och ledtrådar'],
          ['35–45 minuter', 'Ungefärlig speltid'],
          ['1–6 gäster', 'Lös den tillsammans'],
        ].map(([head, sub]) => (
          <li key={head} className="rounded-sm border border-brass/25 bg-moss/40 p-5">
            <b className="block font-display text-2xl text-brass">{head}</b>
            <span className="text-soft">{sub}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-soft/70">Fiktiv miljö. Personer, händelser och bilderna är påhittade.</p>
    </div>
  );
}

function Briefing() {
  const startGame = useGame((s) => s.startGame);
  const [team, setTeam] = useState('');
  return (
    <form
      className="fade-up mx-auto max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        sfx.unlock();
        startGame(team);
      }}
    >
      <div className="parchment relative rounded-sm p-8 shadow-2xl sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7a5a24]">Introduktion</p>
        <h2 className="mt-3 font-display text-4xl text-[#1b2a23]">Den första natten</h2>
        <div className="brass-line my-6" />
        <Dialogue lines={INTRO_LINES} dark={false} />
        <div className="brass-line my-6" />
        <p className="text-[#2b3a33]">
          Din uppgift är att ta reda på vem som tog nyckeln och varför. Tio platser i huset väntar. Varje plats
          ger en ledtråd, och ledtrådarna bildar tillsammans lösningen.
        </p>
        <label className="mt-8 flex flex-col gap-2">
          <span className="text-sm font-bold uppercase tracking-widest text-[#7a5a24]">
            Ditt detektivnamn eller lag
          </span>
          <input
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            maxLength={35}
            placeholder="Team Nyckel"
            className="rounded-sm border border-[#7a5a24]/40 bg-white/60 px-4 py-3 text-lg text-[#1b2a23] placeholder:text-[#1b2a23]/40"
          />
        </label>
        <div className="mt-8">
          <Button type="submit">Påbörja utredningen</Button>
        </div>
      </div>
    </form>
  );
}

function Suspects({ solvedCount }: { solvedCount: number }) {
  return (
    <section aria-labelledby="sus" className="flex flex-col gap-4">
      <div>
        <h3 id="sus" className="font-display text-2xl">
          Misstänkta
        </h3>
        <p className="text-sm text-soft">Ju fler spår du följer, desto mer vet du om dem.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {SUSPECTS.map((s) => {
          const showSuspicion = solvedCount >= s.unlockAfter;
          const showTruth = solvedCount >= s.unlockAfter + 1;
          return (
            <article key={s.name} className="rounded-sm border border-brass/25 bg-moss/40 p-5">
              <b className="font-display text-xl">{s.name}</b>
              <p className="text-sm text-soft">{s.role}</p>
              {showSuspicion ? (
                <div className="fade-up mt-3 flex flex-col gap-2 text-sm leading-relaxed">
                  <p>
                    <span className="font-bold text-brass">Misstanke: </span>
                    {s.suspicion}
                  </p>
                  {showTruth ? (
                    <p>
                      <span className="font-bold text-brass">Det du kommer fram till: </span>
                      {s.truth}
                    </p>
                  ) : (
                    <p className="text-soft/70">Sanningen om {s.name.split(' ')[0]} låses upp snart.</p>
                  )}
                </div>
              ) : (
                <p className="mt-3 text-sm text-soft/70">Låst. Lös ytterligare {s.unlockAfter - solvedCount} {s.unlockAfter - solvedCount === 1 ? 'spår' : 'spår'} för att få veta mer.</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StationMap() {
  const { solved, current, team, setScreen, openStation } = useGame();
  const next = nextUnsolved(solved);
  const doneCount = Object.keys(solved).length;
  const allSolved = doneCount === TOTAL;

  return (
    <div className="fade-up flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{team}</Eyebrow>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Stationerna</h2>
          <p className="mt-2 text-soft">
            {doneCount} av {TOTAL} spår följda
          </p>
        </div>
        <div className="w-full max-w-xs">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c8973f] to-[#f3d48f] transition-all duration-700"
              style={{ width: `${(doneCount / TOTAL) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STATIONS.map((st, i) => {
          const done = !!solved[i];
          const available = i <= next;
          return (
            <li key={st.place} className="fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <button
                disabled={!available}
                onClick={() => {
                  sfx.click();
                  openStation(i);
                }}
                className={`group relative block w-full overflow-hidden rounded-sm border text-left transition duration-300 ${
                  done
                    ? 'border-brass/50'
                    : available
                      ? 'border-brass glow hover:-translate-y-1'
                      : 'border-white/10 opacity-50'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={st.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                      available ? '' : 'grayscale'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
                  <span className="absolute left-4 top-3 font-display text-3xl text-brass drop-shadow">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {done && (
                    <span className="seal absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-lg text-linen">
                      ✓
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 bg-moss/70 px-4 py-3">
                  <span className="font-display text-xl">{st.place}</span>
                  <span className="shrink-0 text-xs uppercase tracking-widest text-soft">
                    {done ? 'Löst' : i === current && available ? 'Pågår' : available ? 'Öppen' : 'Låst'}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <Suspects solvedCount={doneCount} />

      <section aria-labelledby="ledger" className="rounded-sm border border-brass/25 bg-moss/40 p-6">
        <h3 id="ledger" className="font-display text-2xl">
          Ledtrådsboken
        </h3>
        <div className="brass-line my-4" />
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {STATIONS.map((st, i) => (
            <li key={st.place} className="flex justify-between gap-4 border-b border-white/5 py-1.5 text-lg">
              <span className="text-soft">{st.place}</span>
              <span className="font-bold tracking-wider text-brass">{solved[i] ? st.clue : '· · ·'}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={!allSolved} onClick={() => setScreen('final')}>
          Gå till arkivdörren
        </Button>
        {!allSolved && <p className="text-soft">Lös alla stationer för att komma till arkivdörren.</p>}
      </div>
    </div>
  );
}

function StationView() {
  const { current: i, solved, hinted, examined, openStation, setScreen, registerWrong, useHint, solveStation, examine } =
    useGame();
  const st = STATIONS[i];
  const isSolved = !!solved[i];
  const [showHint, setShowHint] = useState(false);
  const [text, setText] = useState('');
  const [seq, setSeq] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [shake, setShake] = useState(0);
  const nxt = nextUnsolved(solved);
  const correctIdx = st.puzzle.kind === 'choice' ? st.puzzle.correct : -1;
  const items = st.items ?? [];
  const itemKey = (id: string) => `${i}:${id}`;
  const allExamined = items.every((it) => examined[itemKey(it.id)]);

  useEffect(() => {
    setShowHint(false);
    setText('');
    setSeq([]);
    setFeedback(null);
  }, [i]);

  const onCorrect = () => {
    sfx.correct();
    solveStation(i);
    setFeedback({ ok: true, msg: 'Rätt! Spåret är ditt.' });
  };
  const onWrong = () => {
    sfx.wrong();
    registerWrong(i);
    setShake((n) => n + 1);
    setFeedback({ ok: false, msg: 'Inte riktigt. Läs scenen och föremålen igen, eller visa ledtråden.' });
  };
  const onSequence = (idx: number) => {
    if (st.puzzle.kind !== 'sequence') return;
    const order = st.puzzle.order;
    const chosen = [...seq, idx];
    setSeq(chosen);
    if (chosen.length === order.length) {
      if (chosen.every((v, k) => v === order[k])) onCorrect();
      else {
        setSeq([]);
        onWrong();
      }
    }
  };

  return (
    <div className="fade-up mx-auto flex max-w-3xl flex-col gap-7">
      <div className="flex items-center justify-between text-soft">
        <button className="min-h-11 underline underline-offset-4" onClick={() => setScreen('map')}>
          ← Kartan
        </button>
        <span className="text-sm uppercase tracking-widest">
          Station {i + 1} av {TOTAL}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-brass/30 shadow-2xl">
        <img src={st.image} alt={st.locate} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5">
          <Eyebrow>{st.place}</Eyebrow>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl">{st.locate}</h2>
        </div>
      </div>

      <div className="rounded-sm border border-brass/20 bg-moss/40 p-6">
        <Dialogue lines={st.scene} />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              sfx.click();
              speak(linesToText(st.scene));
            }}
          >
            ▶ Lyssna
          </Button>
          {!isSolved && (
            <Button
              variant="link"
              onClick={() => {
                setShowHint((v) => !v);
                if (!hinted[i]) useHint(i);
              }}
            >
              {showHint ? 'Dölj ledtråd' : 'Visa ledtråd'}
            </Button>
          )}
        </div>
        {showHint && !isSolved && (
          <p className="fade-up mt-4 rounded-sm border-l-2 border-brass bg-black/20 p-4 text-soft">{st.hint}</p>
        )}
      </div>

      {items.length > 0 && !isSolved && (
        <section aria-labelledby="items-h" className="flex flex-col gap-4">
          <h3 id="items-h" className="font-display text-2xl">
            Undersök platsen
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((it) => {
              const done = !!examined[itemKey(it.id)];
              return (
                <button
                  key={it.id}
                  onClick={() => {
                    if (done) return;
                    sfx.click();
                    examine(itemKey(it.id));
                  }}
                  className={`flex min-h-16 items-start gap-4 rounded-sm border px-5 py-4 text-left transition ${
                    done ? 'border-brass/50 bg-black/20' : 'border-white/20 bg-moss/60 hover:border-brass'
                  }`}
                >
                  <span className="font-display text-2xl text-brass">{it.icon}</span>
                  <span className="flex flex-col gap-1">
                    <b className="font-display text-lg">{it.title}</b>
                    {done ? (
                      <span className="fade-up text-soft">{it.text}</span>
                    ) : (
                      <span className="text-sm text-soft/70">Tryck för att undersöka</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          {!allExamined && <p className="text-soft">Undersök alla föremål för att se gåtan.</p>}
        </section>
      )}

      {isSolved ? (
        <div className="fade-up flex flex-col gap-5">
          {st.after && (
            <div className="rounded-sm border border-white/10 bg-black/20 p-6">
              <Dialogue lines={st.after} />
            </div>
          )}
          <div className="glow flex flex-col gap-5 rounded-sm border border-brass bg-moss p-6">
            <div className="flex items-center gap-4">
              <span className="seal flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl">✓</span>
              <p className="text-lg">
                Ledtråd insamlad: <b className="font-display text-2xl tracking-wider text-brass">{st.clue}</b>
              </p>
            </div>
            <div>
              {nxt < TOTAL ? (
                <Button
                  onClick={() => {
                    sfx.click();
                    openStation(nxt);
                  }}
                >
                  Nästa spår – {STATIONS[nxt].place} →
                </Button>
              ) : (
                <Button onClick={() => setScreen('map')}>Till kartan</Button>
              )}
            </div>
          </div>
        </div>
      ) : allExamined ? (
        <section aria-labelledby="puzzle" className={`flex flex-col gap-4 ${shake ? 'shake' : ''}`} key={shake}>
          <h3 id="puzzle" className="font-display text-3xl">
            {st.puzzle.question}
          </h3>
          {st.puzzle.kind === 'choice' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {st.puzzle.options.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => (idx === correctIdx ? onCorrect() : onWrong())}
                  className="group flex min-h-16 items-center gap-4 rounded-sm border border-white/15 bg-moss/60 px-5 py-4 text-left text-lg transition hover:-translate-y-0.5 hover:border-brass hover:bg-moss"
                >
                  <b className="font-display text-2xl text-brass group-hover:text-[#f3d48f]">{'ABCD'[idx]}</b>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          ) : st.puzzle.kind === 'text' ? (
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (st.puzzle.kind !== 'text') return;
                if (norm(text) === norm(st.puzzle.answer)) onCorrect();
                else onWrong();
              }}
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Ditt svar"
                autoComplete="off"
                placeholder="Skriv svaret här"
                className="min-h-14 flex-1 rounded-sm border border-white/20 bg-moss/60 px-5 font-display text-2xl tracking-wider text-linen placeholder:text-soft/40 focus:border-brass focus:outline-none"
              />
              <Button type="submit">Kontrollera</Button>
            </form>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                {(st.puzzle.kind === 'sequence' ? st.puzzle.order : []).map((_, k) => (
                  <span
                    key={k}
                    className="flex min-h-14 flex-1 items-center justify-center rounded-sm border border-dashed border-brass/40 px-2 text-center font-display text-lg"
                  >
                    {seq[k] !== undefined ? st.puzzle.kind === 'sequence' && st.puzzle.options[seq[k]] : k + 1}
                  </span>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {st.puzzle.options.map((opt, idx) => (
                  <button
                    key={opt}
                    disabled={seq.includes(idx)}
                    onClick={() => onSequence(idx)}
                    className="min-h-14 rounded-sm border border-white/15 bg-moss/60 px-4 py-3 text-lg transition hover:border-brass disabled:opacity-30"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div>
                <Button variant="link" onClick={() => setSeq([])}>
                  Nollställ
                </Button>
              </div>
            </div>
          )}
          {feedback && (
            <p role="status" className={`fade-up text-lg ${feedback.ok ? 'text-brass' : 'text-[#f0b8a8]'}`}>
              {feedback.msg}
            </p>
          )}
        </section>
      ) : null}
    </div>
  );
}

function Final() {
  const { solved, setScreen, solveFinal } = useGame();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState(0);
  const allSolved = Object.keys(solved).length === TOTAL;

  if (!allSolved) {
    return (
      <div className="fade-up mx-auto flex max-w-xl flex-col gap-5 text-center">
        <h2 className="font-display text-4xl">Arkivdörren är låst</h2>
        <p className="text-soft">Du har inte följt alla spår än.</p>
        <div>
          <Button variant="secondary" onClick={() => setScreen('map')}>
            Till kartan
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up flex flex-col gap-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-brass/30 shadow-2xl sm:aspect-[21/9]">
        <img src="img/scene-5.jpg" alt="Ett gammalt skrin med kodlås" className="h-full w-full object-cover object-[50%_60%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <Eyebrow>Det sista låset</Eyebrow>
          <h2 className="mt-1 font-display text-4xl sm:text-5xl">Arkivdörren</h2>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <section aria-label="Ledtrådar" className="rounded-sm border border-brass/25 bg-moss/40 p-6">
          <Eyebrow>Din ledtrådsbok</Eyebrow>
          <ul className="mt-4 flex flex-col gap-3">
            {STATIONS.map((st, i) => (
              <li key={st.place} className="flex items-center justify-between border-b border-white/5 pb-2 text-lg">
                <span className="text-soft">{st.place}</span>
                <span className="font-bold tracking-wider text-brass">{st.clue}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-soft">
            Klockslaget från den gamla trappan är nyckeln till koden. Övriga ledtrådar hjälper dig att förstå
            vad koden öppnar.
          </p>
        </section>

        <form
          key={shake}
          className={`flex flex-col gap-5 rounded-sm border border-brass/40 bg-gradient-to-b from-[#1d3b30] to-forest p-6 ${shake ? 'shake' : ''}`}
          onSubmit={(e) => {
            e.preventDefault();
            if (code === FINAL_CODE) {
              sfx.unlock();
              solveFinal();
            } else {
              sfx.wrong();
              setShake((n) => n + 1);
              setMsg('Dörren är fortfarande låst. Kontrollera klockslaget och ledtråden du fick där.');
            }
          }}
        >
          <label className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brass/90">Arkivdörrens kod</span>
            <input
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              placeholder="• • • •"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="rounded-sm border border-brass/40 bg-black/30 px-4 py-4 text-center font-display text-5xl tracking-[0.5em] text-linen placeholder:text-soft/30 focus:border-brass focus:outline-none"
            />
          </label>
          <Button type="submit" disabled={code.length !== 4}>
            Öppna dörren
          </Button>
          {msg && (
            <p role="status" className="text-[#f0b8a8]">
              {msg}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function Result() {
  const { score, team, reset, setScreen } = useGame();
  const stars = Math.max(1, Math.round((score / TOTAL) * 5));
  const title =
    score === TOTAL
      ? 'Ett perfekt mysterium'
      : score >= TOTAL * 0.6
        ? 'Skarp detektiv'
        : 'Sanningen är avslöjad';

  return (
    <div className="fade-up flex flex-col gap-10">
      <Confetti />
      <div className="text-center">
        <Eyebrow>Mysteriet är löst</Eyebrow>
        <h2 className="mt-3 font-display text-5xl text-brass sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-linen/85">{REWARD}</p>
      </div>

      <section className="mx-auto w-full max-w-2xl rounded-sm border border-brass/25 bg-moss/40 p-6 sm:p-8">
        <Eyebrow>Avslöjandet</Eyebrow>
        <div className="brass-line my-5" />
        <Dialogue lines={REVEAL_LINES} />
      </section>

      <article className="parchment relative mx-auto w-full max-w-2xl rounded-sm p-8 text-center shadow-2xl sm:p-12 print:shadow-none">
        <div className="absolute inset-3 rounded-sm border border-[#7a5a24]/50" />
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7a5a24]">Diplom</p>
        <h3 className="mt-4 font-display text-5xl text-[#1b2a23]">Mästerdetektiv</h3>
        <p className="mt-6 text-xl text-[#2b3a33]">{team}</p>
        <p className="mt-2 text-[#2b3a33]/80">för att ha löst {TITLE} på {HOTEL}</p>
        {SITE && (
          <a href={SITE} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-[#7a5a24] underline underline-offset-4">
            {SITE.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </a>
        )}
        <div className="mt-6 text-2xl tracking-[0.3em] text-[#a3741e]">
          {'★'.repeat(stars)}
          {'☆'.repeat(5 - stars)}
        </div>
        <div className="mt-6 flex items-center justify-center gap-6">
          <span className="font-display text-4xl text-[#1b2a23]">
            {score} / {TOTAL}
          </span>
          <span className="seal flex h-16 w-16 items-center justify-center rounded-full font-display text-xl text-linen">
            ⚿
          </span>
        </div>
      </article>

      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="secondary" onClick={() => setScreen('map')}>
          Tillbaka till kartan
        </Button>
        <Button variant="link" onClick={() => reset()}>
          Spela igen
        </Button>
      </div>
    </div>
  );
}

/** Inställningssida för hotell: skriv namnet, få en länk. Öppnas med #setup. */
function Setup() {
  const [name, setName] = useState('');
  const [site, setSite] = useState('');
  const link = name.trim() ? hotelLink(name, site) : '';
  return (
    <div className="fade-up mx-auto flex max-w-xl flex-col gap-6">
      <Eyebrow>För hotell</Eyebrow>
      <h2 className="font-display text-4xl">Skapa en länk för ert hotell</h2>
      <p className="text-soft">
        Skriv hotellets namn. Spelet visar namnet på startsidan och på diplomet. Det skapas ingen ny kopia av spelet, utan alla som öppnar länken spelar samma mysterium.
      </p>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-soft/80">Hotellets namn</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          placeholder="Till exempel Hotell Exempel"
          className="rounded-sm border border-brass/40 bg-moss/50 px-4 py-3 text-linen outline-none focus:border-brass"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-soft/80">Hotellets webbplats (valfritt)</span>
        <input
          value={site}
          onChange={(e) => setSite(e.target.value)}
          maxLength={200}
          inputMode="url"
          placeholder="https://www.exempel.se"
          className="rounded-sm border border-brass/40 bg-moss/50 px-4 py-3 text-linen outline-none focus:border-brass"
        />
      </label>
      {link && (
        <div className="flex flex-col gap-3">
          <span className="text-sm text-soft/80">Länk att skicka</span>
          <input
            readOnly
            value={link}
            onFocus={(e) => e.currentTarget.select()}
            className="rounded-sm border border-brass/25 bg-forest px-4 py-3 text-sm text-linen"
          />
          <a href={link} className="text-brass underline underline-offset-4">Förhandsgranska spelet</a>
        </div>
      )}
    </div>
  );
}

/** Utskriftssida för QR-skyltar: en startskylt och en skylt per station. Öppnas med #skyltar. */
function Skyltar() {
  const [codes, setCodes] = useState<{ label: string; sub: string; src: string }[]>([]);
  const base = window.location.origin + window.location.pathname;

  useEffect(() => {
    const items = [
      { label: 'Starta mysteriet', sub: 'Startkod', url: base },
      ...STATIONS.map((st, i) => ({ label: st.place, sub: `Station ${i + 1}`, url: `${base}#station-${i + 1}` })),
    ];
    Promise.all(
      items.map(async (it) => ({
        label: it.label,
        sub: it.sub,
        src: await QRCode.toDataURL(it.url, { margin: 1, width: 360, color: { dark: '#14251e', light: '#ffffff' } }),
      })),
    ).then(setCodes);
  }, [base]);

  return (
    <div className="fade-up flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div>
          <Eyebrow>Utskrift</Eyebrow>
          <h2 className="mt-2 font-display text-4xl">QR-skyltar</h2>
          <p className="mt-2 max-w-xl text-soft">
            Skriv ut och placera en skylt vid varje station. Gästen skannar koden och hamnar direkt på rätt plats.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 print:grid-cols-3 print:gap-4">
        {codes.map((c) => (
          <div
            key={c.label}
            className="flex flex-col items-center gap-3 rounded-sm bg-white p-4 text-center text-[#14251e] print:break-inside-avoid"
          >
            <span className="font-display text-xs tracking-[0.3em] text-[#7a5a24]">HOTEL MYSTERY</span>
            <span className="font-display text-xl leading-tight">{c.label}</span>
            <img src={c.src} alt={`QR-kod för ${c.label}`} className="w-full max-w-[200px]" />
            <span className="text-xs text-[#14251e]/60">{c.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const screen = useGame((s) => s.screen);
  const [hash, setHash] = useState(window.location.hash);

  // QR-länkar: #station-N öppnar stationen direkt, och #skyltar visar utskriftssidan.
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash;
      setHash(h);
      const m = h.match(/^#station-(\d+)$/);
      if (m) {
        useGame.getState().openFromLink(Number(m[1]) - 1);
        window.history.replaceState(null, '', window.location.pathname);
        setHash('');
      }
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (hash === '#skyltar') return <Shell>{<Skyltar />}</Shell>;
  if (hash === '#setup') return <Shell>{<Setup />}</Shell>;

  const view = (() => {
    switch (screen) {
      case 'welcome':
        return <Welcome />;
      case 'briefing':
        return <Briefing />;
      case 'map':
        return <StationMap />;
      case 'station':
        return <StationView />;
      case 'final':
        return <Final />;
      case 'result':
        return <Result />;
    }
  })();

  return <Shell>{view}</Shell>;
}
