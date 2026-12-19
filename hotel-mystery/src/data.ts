// Innehållet väljs efter hotell i länken. Ellery-namnet ger Ellery-versionen, annars Herrgård Lindely.
import { hotelName } from './hotel';
import * as herrgard from './content/herrgard';
import * as ellery from './content/ellery';

export type { Puzzle, Item, Suspect, Line, Station } from './types';

const content = hotelName().toLowerCase().includes('ellery') ? ellery : herrgard;

export const TITLE = content.TITLE;
export const TAGLINE = content.TAGLINE;
export const INTRO = content.INTRO;
export const REWARD = content.REWARD;
export const INTRO_LINES = content.INTRO_LINES;
export const REVEAL_LINES = content.REVEAL_LINES;
export const FINAL_CODE = content.FINAL_CODE;
export const STATIONS = content.STATIONS;
export const SUSPECTS = content.SUSPECTS;

/** Jämför text utan skiftlägen, mellanslag, skiljetecken och accenter. */
export const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();
