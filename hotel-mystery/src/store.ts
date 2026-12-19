import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STATIONS } from './data';

export type Screen = 'welcome' | 'briefing' | 'map' | 'station' | 'final' | 'result';

interface GameState {
  screen: Screen;
  team: string;
  current: number;
  solved: Record<number, boolean>;
  wrong: Record<number, number>;
  hinted: Record<number, boolean>;
  score: number;
  finalSolved: boolean;
  /** Undersökta föremål, nycklar som "stationsindex:föremålsid". */
  examined: Record<string, boolean>;

  setScreen: (screen: Screen) => void;
  startGame: (team: string) => void;
  openStation: (index: number) => void;
  openFromLink: (index: number) => void;
  registerWrong: (index: number) => void;
  useHint: (index: number) => void;
  solveStation: (index: number) => void;
  solveFinal: () => void;
  examine: (key: string) => void;
  reset: () => void;
}

const empty = {
  screen: 'welcome' as Screen,
  team: '',
  current: 0,
  solved: {},
  wrong: {},
  hinted: {},
  score: 0,
  finalSolved: false,
  examined: {},
};

/** Första station som inte är löst. Finns ingen returneras antalet stationer. */
export const nextUnsolved = (solved: Record<number, boolean>) => {
  const i = STATIONS.findIndex((_, idx) => !solved[idx]);
  return i === -1 ? STATIONS.length : i;
};

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      ...empty,

      setScreen: (screen) => set({ screen }),

      startGame: (team) => set({ ...empty, team: team.trim() || 'Gäst', screen: 'map' }),

      openStation: (index) => set({ current: index, screen: 'station' }),

      // En QR-skylt öppnar stationen direkt. Gästen behöver inte gå genom uppdraget först.
      // Man kommer bara till en station som är nästa i ordningen.
      openFromLink: (index) => {
        const s = get();
        if (index < 0 || index >= STATIONS.length) return;
        if (!s.team) set({ ...empty, team: 'Gäst', screen: 'map' });
        if (index <= nextUnsolved(get().solved)) set({ current: index, screen: 'station' });
        else set({ screen: 'map' });
      },

      registerWrong: (index) =>
        set((s) => ({ wrong: { ...s.wrong, [index]: (s.wrong[index] ?? 0) + 1 } })),

      useHint: (index) => set((s) => ({ hinted: { ...s.hinted, [index]: true } })),

      solveStation: (index) => {
        const s = get();
        if (s.solved[index]) return;
        // En poäng för rätt svar på första försöket utan ledtråd.
        const earned = !s.wrong[index] && !s.hinted[index] ? 1 : 0;
        set({
          solved: { ...s.solved, [index]: true },
          score: s.score + earned,
        });
      },

      solveFinal: () => set({ finalSolved: true, screen: 'result' }),

      examine: (key) => set((s) => ({ examined: { ...s.examined, [key]: true } })),

      reset: () => set({ ...empty }),
    }),
    { name: 'hotel-mystery-spel-v1' },
  ),
);
