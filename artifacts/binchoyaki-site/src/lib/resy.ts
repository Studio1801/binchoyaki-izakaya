import { LINKS } from '@/lib/site';

// Resy booking window (Binchoyaki's own Resy embed details).
// Every link to LINKS.reserve opens Resy's booking window on top of the site.
// If Resy's file has not loaded, the link still opens Resy normally.
const RESY = { venueId: 52781, apiKey: 'PAKOBIlpJShYbeDZnL6TNRSW26W5YSAF' };

type ResyWidget = { openModal: (o: typeof RESY) => void };

export function setupResy() {
  if (typeof document === 'undefined') return;
  const s = document.createElement('script');
  s.src = 'https://widgets.resy.com/embed.js';
  s.async = true;
  document.head.appendChild(s);

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a || a.getAttribute('href') !== LINKS.reserve) return;
    const w = (window as unknown as { resyWidget?: ResyWidget }).resyWidget;
    if (!w || typeof w.openModal !== 'function') return;
    e.preventDefault();
    try { w.openModal(RESY); } catch { window.open(LINKS.reserve, '_blank', 'noopener'); }
  });
}
