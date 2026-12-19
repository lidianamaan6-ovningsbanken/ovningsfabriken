export type Puzzle =
  | { kind: 'choice'; question: string; options: string[]; correct: number }
  | { kind: 'text'; question: string; answer: string }
  /** Spelaren trycker i rätt ordning. `order` är index i `options`. */
  | { kind: 'sequence'; question: string; options: string[]; order: number[] };

/** Ett föremål som spelaren kan undersöka innan gåtan visas. */
export interface Item {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface Suspect {
  name: string;
  role: string;
  /** Antal lösta stationer innan profilen låses upp. */
  unlockAfter: number;
  suspicion: string;
  truth: string;
}

/** En rad i en scen. Utan talare är det berättarröst eller en beskrivning. */
export interface Line {
  speaker?: string;
  text: string;
}

export interface Station {
  place: string;
  image: string;
  locate: string;
  scene: Line[];
  puzzle: Puzzle;
  /** Det som hamnar i ledtrådsboken när stationen är löst. */
  clue: string;
  hint: string;
  /** Föremål som måste undersökas innan gåtan visas. */
  items?: Item[];
  /** Visas först när stationen är löst, som övergång till nästa plats. */
  after?: Line[];
}

