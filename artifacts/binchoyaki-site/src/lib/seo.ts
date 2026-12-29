// Search engine details for every page: title, description and the one official address.
// Written only from facts already on the site. Change them here, not in the pages.
import { useEffect } from 'react';

export const SITE_URL = 'https://binchoyaki.com';
export const SITE_NAME = 'Binchoyaki Izakaya Dining';
export const OG_IMAGE = `${SITE_URL}/og.jpg`;

type PageMeta = { title: string; description: string; noindex?: boolean };

export const PAGES: Record<string, PageMeta> = {
  '/': {
    title: 'Binchoyaki Izakaya Dining | Japanese Charcoal Grill in Sacramento',
    description:
      'Japanese soul food in the heart of Sacramento. Sumiyaki grilling over imported binchotan charcoal at 2226 10th St. Lunch Tuesday to Saturday, dinner into the night.',
  },
  '/menu': {
    title: 'Menu | Binchoyaki Izakaya Dining, Sacramento',
    description:
      'Dinner and lunch menus at Binchoyaki in Sacramento: sara plates, rice, noodles and soup, kids menu and dessert. Order online or reserve a table.',
  },
  '/grill': {
    title: 'The Charcoal Grill: Skewers over Binchotan | Binchoyaki Sacramento',
    description:
      'Sumiyaki is the Japanese art of grilling over charcoal. See the Binchoyaki skewer board, priced per skewer and cooked over imported binchotan charcoal that burns upward of 1,000 degrees.',
  },
  '/story': {
    title: 'Our Story | Binchoyaki Izakaya Dining, Sacramento',
    description:
      'How Craig Takehara and Tokiko Sawada built Binchoyaki, an izakaya on 10th Street near the remnants of Sacramento’s postwar Japantown.',
  },
  '/people': {
    title: 'Chef Craig Takehara and Tokiko Sawada | Binchoyaki Sacramento',
    description:
      'Meet the owners of Binchoyaki: chef Craig Takehara, a James Beard Award semifinalist for Best Chef: California, and co-owner and GM Tokiko Sawada.',
  },
  '/visit': {
    title: 'Hours and Location | Binchoyaki, 2226 10th St, Sacramento',
    description:
      'Binchoyaki is at 2226 10th St, Sacramento, CA 95818. Lunch Tuesday to Saturday 11 AM to 2 PM, dinner from 4 PM, and online to-go on Sunday and Monday. Call (916) 469-9448.',
  },
  '/catering': {
    title: 'Catering | Binchoyaki Sacramento',
    description:
      'Catering from Binchoyaki in Sacramento: kitchen trays for 3 to 4 people and sushi with Lou’s. Email us for details or to place an order.',
  },
  '/privacy': {
    title: 'Privacy Policy | Binchoyaki Sacramento',
    description: 'How Binchoyaki handles information collected through binchoyaki.com.',
  },
  '/terms': {
    title: 'Terms of Use | Binchoyaki Sacramento',
    description: 'The terms that apply when you use binchoyaki.com.',
  },
  '/accessibility': {
    title: 'Accessibility | Binchoyaki Sacramento',
    description: 'Binchoyaki’s accessibility statement for binchoyaki.com, and how to reach us if something on the site does not work for you.',
  },
};

const NOT_FOUND: PageMeta = {
  title: 'Page not found | Binchoyaki',
  description: 'This page does not exist. Visit binchoyaki.com for our menu, hours and reservations.',
  noindex: true,
};

export function metaFor(path: string): PageMeta & { canonical: string } {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const page = PAGES[clean];
  return { ...(page ?? NOT_FOUND), canonical: page ? `${SITE_URL}${clean === '/' ? '/' : clean}` : '' };
}

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string | null) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === null) { el?.remove(); return; }
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

const meta = (key: 'name' | 'property', k: string) => () => { const m = document.createElement('meta'); m.setAttribute(key, k); return m; };

// Keeps the page title, description, official address and share details in step with the page shown.
export function usePageMeta(path: string) {
  useEffect(() => {
    const m = metaFor(path);
    document.title = m.title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', m.description);
    setTag('meta[name="robots"]', meta('name', 'robots'), 'content', m.noindex ? 'noindex, follow' : 'index, follow');
    setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; }, 'href', m.canonical || null);
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', m.title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', m.description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', m.canonical || null);
    setTag('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', m.title);
    setTag('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', m.description);
  }, [path]);
}

// Adds a block of structured data (facts for search engines) while a page is shown.
export function useJsonLd(id: string, data: object) {
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    el.textContent = JSON.stringify(data);
    document.getElementById(id)?.remove();
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, [id, data]);
}
