import { HOTEL as DEFAULT_HOTEL } from './data';

/** Hotellnamn från länken: ?hotel=Namn. Faller tillbaka på standardnamnet. */
export function hotelName(): string {
  const raw = new URLSearchParams(window.location.search).get('hotel') ?? '';
  // Ta bort styrtecken och begränsa längden, så att namnet alltid går att visa.
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 80);
  return clean || DEFAULT_HOTEL;
}

/** Bygger en länk till spelet för ett givet hotellnamn. */
export function hotelLink(name: string): string {
  const base = window.location.origin + window.location.pathname;
  return `${base}?hotel=${encodeURIComponent(name.trim())}`;
}
