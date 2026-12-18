import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useGame, nextUnsolved } from './store';
import { CODE, HOTEL, INTRO, REWARD, STATIONS, TITLE, norm } from './data';

const TOTAL = STATIONS.length;

function speak(text: string) {
  if (!('speechSynthesis' in window)) {
    alert('Uppläsning stöds inte i den här webbläsaren.');
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'sv-SE';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'link' }) {
  const base =
    'inline-flex min-h-12 items-center justify-center rounded px-5 py-2.5 text-lg font-bold transition disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed';
  const styles = {
    primary: 'bg-brass text-[#1a1a10] hover:bg-[#f0cf8e]',
    secondary: 'border border-brass text-linen hover:bg-white/10',
    link: 'text-brass underline underline-offset-4 min-h-11 px-2',
  }[variant];
  return (
    <button {...props} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const reset = useGame((s) => s.reset);
  const screen = useGame((s) => s.screen);
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-forest/95 px-4 py-3 backdrop-blur">
        <span className="font-display text-xl text-brass">HOTEL MYSTERY</span>
        {screen !== 'welcome' && (
          <Button
            variant="link"
            onClick={() => {
              if (confirm('Börja om från början? Dina framsteg försvinner.')) reset();
            }}
          >
            Börja om
          </Button>
        )}
      </header>
      <main className="mx-auto w-full max-w-2xl px-4 pb-16 pt-8">{children}</main>
    </div>
  );
}

function Welcome() {
  const setScreen = useGame((s) => s.setScreen);
  return (
    <div className="flex flex-col gap-6 pt-10">
      <p className="text-sm uppercase tracking-[0.2em] text-soft">{HOTEL} · Ett digitalt mysterium</p>
      <h1 className="font-display text-5xl leading-tight text-linen">{TITLE}</h1>
      <p className="text-lg text-soft">{INTRO}</p>
      <ul className="flex flex-wrap gap-6 text-soft">
        <li>
          <b className="block text-brass">{TOTAL} stationer</b>Berättelse och gåtor
        </li>
        <li>
          <b className="block text-brass">25–35 min</b>Ungefärlig speltid
        </li>
        <li>
          <b className="block text-brass">1–6 gäster</b>Spela tillsammans
        </li>
      </ul>
      <div>
        <Button onClick={() => setScreen('briefing')}>Starta mysteriet</Button>
      </div>
      <p className="text-sm text-soft">Fiktiv miljö. Inga verkliga hotellplatser krävs.</p>
    </div>
  );
}

function Briefing() {
  const startGame = useGame((s) => s.startGame);
  const [team, setTeam] = useState('');
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        startGame(team);
      }}
    >
      <h2 className="font-display text-4xl">Uppdraget</h2>
      <div className="flex flex-col gap-3 text-lg text-soft">
        <p>
          Nyckeln till herrgårdens hemliga arkiv har försvunnit. Värden är borta, och den sista kända
          platsen är en låst kista någonstans i huset.
        </p>
        <p>
          Följ tio spår genom huset. Lyssna på berättelsen, lös gåtan på varje station och samla
          ledtråden. Ledtrådarna bildar en kod till kistan.
        </p>
        <p>Har du kört fast kan du visa en ledtråd. Den ger ingen poäng, men hjälper dig vidare.</p>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-soft">Ditt detektivnamn eller lag</span>
        <input
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          maxLength={35}
          placeholder="Team Nyckel"
          className="rounded border border-white/20 bg-moss px-4 py-3 text-lg text-linen placeholder:text-soft/60"
        />
      </label>
      <div>
        <Button type="submit">Påbörja utredningen</Button>
      </div>
    </form>
  );
}

function Map() {
  const { solved, current, team, setScreen, openStation } = useGame();
  const next = nextUnsolved(solved);
  const allSolved = Object.keys(solved).length === TOTAL;
  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-soft">{team}</p>
        <h2 className="font-display text-4xl">Stationer</h2>
        <p className="mt-2 text-soft">
          {Object.keys(solved).length} av {TOTAL} spår följda.
        </p>
      </div>

      <ol className="flex flex-col gap-2">
        {STATIONS.map((st, i) => {
          const done = !!solved[i];
          const available = i <= next;
          return (
            <li key={st.place}>
              <button
                disabled={!available}
                onClick={() => openStation(i)}
                className={`flex w-full items-center gap-4 rounded border px-4 py-3 text-left transition ${
                  done
                    ? 'border-brass/60 bg-moss'
                    : available
                      ? 'border-brass bg-moss hover:bg-[#25493c]'
                      : 'border-white/10 bg-moss/40 opacity-60'
                }`}
              >
                <span className="w-8 font-display text-2xl text-brass">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-lg">{st.place}</span>
                <span className="text-sm text-soft">
                  {done ? '✓ Klar' : i === current && available ? 'Pågående' : available ? 'Tillgänglig' : 'Låst'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <section aria-labelledby="ledger" className="rounded border border-white/10 bg-moss/50 p-5">
        <h3 id="ledger" className="font-display text-2xl">Ledtrådsboken</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {STATIONS.map((st, i) => (
            <li key={st.place} className="flex justify-between gap-4 text-lg">
              <span className="text-soft">{st.place}</span>
              <span className="font-bold text-brass">{solved[i] ? st.clue : '• • •'}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button disabled={!allSolved} onClick={() => setScreen('final')}>
          Gå till kistan
        </Button>
        {!allSolved && <p className="self-center text-soft">Lös alla stationer för att öppna kistan.</p>}
      </div>
    </div>
  );
}

function StationView() {
  const { current: i, solved, hinted, openStation, setScreen, registerWrong, useHint, solveStation } = useGame();
  const st = STATIONS[i];
  const isSolved = !!solved[i];
  const [showHint, setShowHint] = useState(false);
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [feedbackOk, setFeedbackOk] = useState(false);
  const next = nextUnsolved(solved);
  const correctIdx = st.puzzle.kind === 'choice' ? st.puzzle.correct : -1;

  const onCorrect = () => {
    solveStation(i);
    setFeedbackOk(true);
    setFeedback('Rätt! Du har hittat spåret.');
  };
  const onWrong = (msg: string) => {
    registerWrong(i);
    setFeedbackOk(false);
    setFeedback(msg);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between text-soft">
        <button className="underline underline-offset-4 min-h-11" onClick={() => setScreen('map')}>
          ← Till kartan
        </button>
        <span>
          Station {i + 1} av {TOTAL}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded bg-white/10">
        <div className="h-full bg-brass" style={{ width: `${(Object.keys(solved).length / TOTAL) * 100}%` }} />
      </div>

      <div className="flex h-28 items-center justify-center rounded border border-brass/40 bg-moss font-display text-6xl text-brass">
        {st.symbol}
      </div>
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-soft">{st.place}</p>
        <h2 className="font-display text-3xl">{st.locate}</h2>
      </div>
      <p className="text-lg leading-relaxed">{st.story}</p>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => speak(st.story)}>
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
      {showHint && !isSolved && <p className="rounded border border-brass/40 bg-moss p-4 text-soft">{st.hint}</p>}

      {isSolved ? (
        <div className="flex flex-col gap-4 rounded border border-brass bg-moss p-5">
          <p className="text-lg">
            Ledtråd insamlad: <b className="text-brass">{st.clue}</b>
          </p>
          <div>
            {next < TOTAL ? (
              <Button onClick={() => openStation(next)}>
                Nästa spår – {STATIONS[next].place}
              </Button>
            ) : (
              <Button onClick={() => setScreen('map')}>Till kartan</Button>
            )}
          </div>
        </div>
      ) : (
        <section aria-labelledby="puzzle" className="flex flex-col gap-4">
          <h3 id="puzzle" className="font-display text-2xl">
            {st.puzzle.question}
          </h3>
          {st.puzzle.kind === 'choice' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {st.puzzle.options.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() =>
                    idx === correctIdx
                      ? onCorrect()
                      : onWrong('Inte riktigt. Undersök ledtråden och försök igen.')
                  }
                  className="flex min-h-14 items-center gap-3 rounded border border-white/20 bg-moss px-4 py-3 text-left text-lg hover:border-brass"
                >
                  <b className="text-brass">{'ABCD'[idx]}</b>
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (st.puzzle.kind !== 'text') return;
                if (norm(text) === norm(st.puzzle.answer)) onCorrect();
                else onWrong('Inte riktigt. Läs berättelsen igen.');
              }}
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Ditt svar"
                autoComplete="off"
                className="min-h-12 flex-1 rounded border border-white/20 bg-moss px-4 text-lg text-linen"
              />
              <Button type="submit">Kontrollera</Button>
            </form>
          )}
          {feedback && (
            <p role="status" className={feedbackOk ? 'text-brass' : 'text-[#f0b8a8]'}>
              {feedback}
            </p>
          )}
        </section>
      )}
    </div>
  );
}

function Final() {
  const { solved, setScreen, solveFinal } = useGame();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const allSolved = Object.keys(solved).length === TOTAL;

  if (!allSolved) {
    return (
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-3xl">Kistan är låst</h2>
        <p className="text-soft">Lös alla stationer först.</p>
        <Button variant="secondary" onClick={() => setScreen('map')}>
          Till kartan
        </Button>
      </div>
    );
  }

  const digits = STATIONS.map((st, i) => (st.codeDigit ? { digit: st.codeDigit, place: st.place, i } : null)).filter(
    (x): x is { digit: string; place: string; i: number } => x !== null,
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-soft">Den sista hemligheten</p>
        <h2 className="font-display text-4xl">Den låsta kistan</h2>
        <p className="mt-3 text-lg text-soft">
          Sätt de fyra siffrorna i den ordning stationerna besöktes. Siffrorna i ledtrådsboken är koden.
        </p>
      </div>

      <section aria-label="Kodsiffror" className="rounded border border-white/10 bg-moss/50 p-5">
        <ul className="flex flex-col gap-2 text-lg">
          {digits.map((d) => (
            <li key={d.i} className="flex justify-between">
              <span className="text-soft">{d.place}</span>
              <span className="font-bold text-brass">{d.digit}</span>
            </li>
          ))}
        </ul>
      </section>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim() === CODE) {
            solveFinal();
          } else {
            setMsg('Kistan är fortfarande låst. Kontrollera ledtrådsboken och ordningen.');
          }
        }}
      >
        <label className="flex flex-col gap-2">
          <span className="text-soft">Kistans kod</span>
          <input
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="• • • •"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            className="rounded border border-white/20 bg-moss px-4 py-3 font-display text-3xl tracking-[0.4em] text-linen"
          />
        </label>
        <div>
          <Button type="submit">Öppna kistan</Button>
        </div>
        {msg && (
          <p role="status" className="text-[#f0b8a8]">
            {msg}
          </p>
        )}
      </form>
    </div>
  );
}

function Result() {
  const { score, team, reset, setScreen } = useGame();
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-soft">Mysteriet är löst</p>
        <h2 className="font-display text-5xl text-brass">Kistan är öppnad</h2>
        <p className="mt-4 text-lg text-soft">{REWARD}</p>
      </div>

      <article className="rounded border-2 border-brass bg-wine p-8 text-center print:bg-white print:text-black">
        <p className="text-sm uppercase tracking-[0.3em] text-brass print:text-black">Diplom</p>
        <h3 className="mt-3 font-display text-4xl">Mästerdetektiv</h3>
        <p className="mt-4 text-lg">{team}</p>
        <p className="mt-2 text-soft print:text-black">
          för att ha löst {TITLE} på {HOTEL}
        </p>
        <p className="mt-6 font-display text-3xl text-brass print:text-black">
          {score} / {TOTAL} poäng
        </p>
      </article>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => window.print()}>Skriv ut diplomet</Button>
        <Button variant="secondary" onClick={() => setScreen('map')}>
          Gå tillbaka till kartan
        </Button>
        <Button variant="link" onClick={() => reset()}>
          Spela igen
        </Button>
      </div>
    </div>
  );
}

export default function App() {
  const screen = useGame((s) => s.screen);

  const view = (() => {
    switch (screen) {
      case 'welcome':
        return <Welcome />;
      case 'briefing':
        return <Briefing />;
      case 'map':
        return <Map />;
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
