import { HOTEL as DEFAULT_HOTEL } from './data';

/** Hotellnamn från länken: ?hotel=Namn. Faller tillbaka på standardnamnet. */
export function hotelName(): string {
  const raw = new URLSearchParams(window.location.search).get('hotel') ?? '';
  // Ta bort styrtecken och begränsa längden, så att namnet alltid går att visa.
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 80);
  return clean || DEFAULT_HOTEL;
}

/** Hotellets webbplats från länken: ?site=https://... Bara http och https godkänns. */
export function hotelSite(): string {
  const raw = (new URLSearchParams(window.location.search).get('site') ?? '').trim();
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : '';
  } catch {
    return '';
  }
}

/** Bygger en länk till spelet för ett givet hotellnamn och, om det finns, en webbplats. */
export function hotelLink(name: string, site: string): string {
  const base = window.location.origin + window.location.pathname;
  const params = new URLSearchParams({ hotel: name.trim() });
  if (site.trim()) params.set('site', site.trim());
  return `${base}?${params.toString()}`;
}
