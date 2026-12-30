import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { LINKS } from '@/lib/site';
import { dinner, dinnerExtras, lunch, lunchExtras, type Dish, type Section } from '@/lib/menu';
import { SITE_URL, useJsonLd } from '@/lib/seo';
import { SAVED_WIDTH, useLiveValue } from '@/lib/boot';

const ext = { target: '_blank', rel: 'noreferrer' } as const;
const NewTab = () => <span className="sr-only"> (opens in new tab)</span>;
const mono = 'font-mono text-[10px] uppercase tracking-[0.24em]';

import MARK_URL from '@assets/binchoyaki/logo-crisp-light.svg';
import COVER_DINNER from '@assets/binchoyaki/photos/full-table-spread-overhead.jpg';
import COVER_LUNCH from '@assets/binchoyaki/photos/table-spread-overhead.jpg';
import MARK_INK from '@assets/binchoyaki/logo-crisp-dark.svg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import CURRY_URL from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';
import PEPPERS_URL from '@assets/binchoyaki/photos/shishito-peppers-bonito.jpg';
import TRIO_URL from '@assets/binchoyaki/photos/appetizer-trio-tuna-tomato.jpg';
import TEA_URL from '@assets/binchoyaki/photos/teapot.jpg';
import SKEWER_SET_URL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
import TACO_CLOSE_URL from '@assets/binchoyaki/photos/tempura-taco-closeup.jpg';
import { pic } from '@/lib/img';

// The whole menu as structured data, so search engines can read every dish and price
// even though the page shows it as a flip book. Built from the same data as the page.
const plainPrice = (p: string) => (/^\d+(\.\d+)?$/.test(p.trim()) ? Number(p).toFixed(2) : null);
const ldSections = (sections: Section[]) => sections.map((sec) => ({
  '@type': 'MenuSection',
  name: sec.title,
  hasMenuItem: sec.dishes.map((d: Dish) => {
    const price = plainPrice(d.price);
    return {
      '@type': 'MenuItem',
      name: d.name,
      ...(d.desc ? { description: d.desc } : {}),
      ...(price ? { offers: { '@type': 'Offer', price, priceCurrency: 'USD' } } : {}),
    };
  }),
}));
const MENU_LD = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  '@id': `${SITE_URL}/menu#menu`,
  name: 'Binchoyaki menu',
  url: `${SITE_URL}/menu`,
  inLanguage: 'en',
  hasMenuSection: [
    { '@type': 'MenuSection', name: 'Dinner', description: 'Tuesday to Saturday from 4 PM', hasMenuSection: ldSections(dinner) },
    { '@type': 'MenuSection', name: 'Lunch', description: 'Tuesday to Saturday, 11 AM to 2 PM', hasMenuSection: ldSections(lunch) },
  ],
};

const plates = [
  { src: TACO_CLOSE_URL, alt: 'Beeru ebi taco close up', name: 'Beeru Ebi Tacos', note: 'Beer battered shrimp, kimchee aioli', price: '15' },
  { src: PEPPERS_URL, alt: 'Blistered shishito peppers with bonito flakes', name: 'Blistered Peppers', note: 'Shishito, garlic soy, bonito flakes', price: '16' },
  { src: KARAAGE_URL, alt: 'Tori karapon fried chicken with ponzu', name: 'Tori Karapon', note: 'Japanese fried chicken, ponzu, grain mustard', price: '21' },
  { src: SASHIMI_URL, alt: 'Sashimi platter with edible flowers', name: 'Sashimi', note: 'Seasonal fish selections, ponzu', price: 'Half 32 / Full 45' },
  { src: ONIGIRI_URL, alt: 'Grilled yaki onigiri', name: 'Yaki Onigiri', note: 'Grilled rice ball, tare, butter', price: '5' },
  { src: CURRY_URL, alt: 'Curry udon with shrimp tempura', name: 'Curry Ramen or Udon', note: 'Shrimp tempura, beef and veggie curry broth', price: '25' },
];

type Book = 'dinner' | 'lunch';

const photos: Record<string, { src: string; alt: string }> = {
  sara: { src: TACOS_URL, alt: 'Beeru ebi tacos' },
  rice: { src: ONIGIRI_URL, alt: 'Grilled yaki onigiri' },
  noodles: { src: CURRY_URL, alt: 'Curry udon with shrimp tempura' },
  sets: { src: SKEWER_SET_URL, alt: 'Yakitori, stuffed shiitake, and shishito peppers' },
  kids: { src: KARAAGE_URL, alt: 'Japanese fried chicken with dipping sauce' },
  'lunch-kids': { src: KARAAGE_URL, alt: 'Japanese fried chicken with dipping sauce' },
  dessert: { src: TEA_URL, alt: 'A pot of tea at the counter' },
  'lunch-dessert': { src: TEA_URL, alt: 'A pot of tea at the counter' },
  don: { src: SASHIMI_URL, alt: 'Fresh sashimi' },
  rolls: { src: TRIO_URL, alt: 'Tuna, pickled greens, and tomatoes' },
  alacarte: { src: PEPPERS_URL, alt: 'Blistered shishito peppers with bonito flakes' },
};

type Page =
  | { kind: 'cover' }
  | { kind: 'contents' }
  | { kind: 'title'; section: Section }
  | { kind: 'dishes'; section: Section; dishes: Dish[]; cont: boolean }
  | { kind: 'notes' }
  | { kind: 'end' };

/* Estimated printed height of a dish (px at the fixed page size), so pages fill evenly and never overflow. */
const PAGE_H = 820;
const weight = (d: Dish) => 28 + (d.desc ? Math.ceil(d.desc.length / 64) * 20 : 0) + (d.add?.length ?? 0) * 19 + 18;
const CAPACITY = 560;

function buildPages(sections: Section[]): Page[] {
  const pages: Page[] = [{ kind: 'cover' }, { kind: 'contents' }];
  for (const section of sections) {
    // Section openers always start on a left page, like a real book.
    if (pages.length % 2 === 1) pages.push({ kind: 'end' });
    pages.push({ kind: 'title', section });
    let chunk: Dish[] = [];
    let used = 0;
    let cont = false;
    for (const dish of section.dishes) {
      const w = weight(dish);
      if (used + w > CAPACITY - (cont ? 34 : 0) && chunk.length) {
        pages.push({ kind: 'dishes', section, dishes: chunk, cont });
        chunk = []; used = 0; cont = true;
      }
      chunk.push(dish); used += w;
    }
    if (chunk.length) pages.push({ kind: 'dishes', section, dishes: chunk, cont });
  }
  if (pages.length % 2 === 1) pages.push({ kind: 'end' });
  return pages;
}

const ink = 'text-[#1c1714]';
const faded = 'text-[#6b6157]';

function Folio({ n, side }: { n: number; side: 'left' | 'right' }) {
  return <p className={`absolute bottom-6 ${side === 'left' ? 'left-8' : 'right-8'} text-xs ${faded}`}>{n}</p>;
}

function RunningHead({ book, side, title }: { book: Book; side: 'left' | 'right'; title?: string }) {
  return (
    <p className={`${mono} text-[#b2401c] ${side === 'right' ? 'text-right' : ''}`}>
      {side === 'left' ? `Binchoyaki · ${book === 'dinner' ? 'Dinner' : 'Lunch'}` : title}
    </p>
  );
}

function PageView({ page, index, side, book, pages, onJump, fill = true }: { page: Page; index: number; side: 'left' | 'right'; book: Book; pages: Page[]; onJump: (i: number) => void; fill?: boolean }) {
  const gutter = side === 'left'
    ? 'bg-[linear-gradient(to_left,rgba(60,40,20,0.22),rgba(60,40,20,0)_11%)]'
    : 'bg-[linear-gradient(to_right,rgba(60,40,20,0.22),rgba(60,40,20,0)_11%)]';
  let body: ReactNode = null;

  if (page.kind === 'cover') {
    return (
      <div className={`relative overflow-hidden bg-black ${fill ? 'h-full' : 'min-h-[620px]'}`}>
        <img {...pic(book === 'dinner' ? COVER_DINNER : COVER_LUNCH)} fetchPriority="high" alt="" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,7,0.55)_0%,rgba(10,8,7,0.25)_40%,rgba(10,8,7,0.9)_100%)]" />
        <div className="absolute inset-x-0 top-10 flex justify-center"><img {...pic(MARK_URL)} alt="" className="w-28" /></div>
        <div className="absolute inset-x-6 bottom-10 text-white md:inset-x-10 md:bottom-12">
          <p className={`${mono} text-white/75`}>Binchoyaki · Izakaya dining</p>
          <p className="mt-3 font-serif text-6xl italic leading-none text-[#e8c99a] md:text-[5.5rem]">{book === 'dinner' ? 'Dinner' : 'Lunch'}</p>
          <div className="mt-5 flex flex-col gap-1 border-t border-white/30 pt-4 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
            <span>{book === 'dinner' ? 'Tuesday to Saturday from 4 PM' : 'Tuesday to Saturday, 11 AM to 2 PM'}</span>
            <span className={`${mono} text-white/70`}>2226 10th St</span>
          </div>
        </div>
      </div>
    );
  } else if (page.kind === 'contents') {
    const entries = pages.map((p, i) => ({ p, i })).filter((x): x is { p: Extract<Page, { kind: 'title' }>; i: number } => x.p.kind === 'title');
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title="Contents" />
        <h2 className={`mt-8 font-serif text-4xl italic ${ink}`}>Contents</h2>
        <ol className="mt-8 divide-y divide-[#1c1714]/15 border-y border-[#1c1714]/15">
          {entries.map((e) => (
            <li key={e.p.section.id}>
              <button type="button" onClick={() => onJump(e.i)} className={`group flex w-full items-center gap-4 py-3 text-left ${ink}`}>
                {photos[e.p.section.id]
                  ? <img {...pic(photos[e.p.section.id].src)} alt="" className="h-12 w-12 shrink-0 object-cover" />
                  : <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#1c1714]/20 font-serif text-lg italic text-[#b2401c]">{e.p.section.title.charAt(0)}</span>}
                <span className="flex-1">
                  <span className="block font-serif text-xl group-hover:text-[#b2401c]">{e.p.section.title}</span>
                  <span className={`block text-xs ${faded}`}>{e.p.section.dishes.length} dishes</span>
                </span>
                <span className="font-serif text-lg">{e.i + 1}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-auto border-t border-[#1c1714]/20 pt-5">
          <p className={`${mono} text-[#b2401c]`}>House notes</p>
          <ul className={`mt-3 space-y-1.5 text-[13.5px] leading-snug ${faded}`}>
            {book === 'dinner' && <li>$25 minimum per person (excluding children). Up to 2 split checks per table.</li>}
            {book === 'dinner' && <li>An automatic 20% gratuity is added to all bills.</li>}
            <li>Extras: {book === 'dinner' ? dinnerExtras : lunchExtras}.</li>
          </ul>
        </div>
      </div>
    );
  } else if (page.kind === 'title') {
    const photo = photos[page.section.id];
    if (photo) {
      return (
        <div className={`relative overflow-hidden bg-black ${fill ? 'h-full' : 'min-h-[620px]'}`}>
          <img {...pic(photo.src)} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-x-8 bottom-10 text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.55)] md:inset-x-10">
            <p className={`${mono} text-white`}>Binchoyaki · {book === 'dinner' ? 'Dinner' : 'Lunch'}</p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em]">{page.section.title}</h2>
            {page.section.note && <p className="mt-3 max-w-xs text-[15px] text-white/90">{page.section.note}</p>}
          </div>
        </div>
      );
    }
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title={page.section.title} />
        <div className="flex flex-1 flex-col justify-center">
          <h2 className={`mt-8 font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] ${ink}`}>{page.section.title}</h2>
          {page.section.note && <p className={`mt-4 max-w-xs text-[15px] ${faded}`}>{page.section.note}</p>}
        </div>
      </div>
    );
  } else if (page.kind === 'dishes') {
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title={page.section.title} />
        {page.cont && <p className={`mt-6 text-sm italic ${faded}`}>{page.section.title}, continued</p>}
        <ul className={page.cont ? 'mt-4 space-y-4' : 'mt-8 space-y-4'}>
          {page.dishes.map((dish) => (
            <li key={dish.name}>
              <div className={`flex items-baseline gap-2 ${ink}`}>
                <h3 className="font-serif text-[18px]">{dish.name}</h3>
                <span aria-hidden="true" className="min-w-6 flex-1 border-b border-dotted border-[#1c1714]/30" />
                <span className="font-serif text-[17px] text-[#1c1714]">{dish.price}</span>
              </div>
              {dish.desc && <p className={`mt-0.5 text-[13.5px] leading-snug ${faded}`}>{dish.desc}</p>}
              {dish.add?.map((a) => <p key={a} className={`text-[13px] leading-snug ${faded}`}>{a}</p>)}
            </li>
          ))}
        </ul>
      </div>
    );
  } else if (page.kind === 'notes') {
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title="Good to know" />
        <h2 className={`mt-10 font-serif text-4xl uppercase ${ink}`}>Good to know</h2>
        <ul className={`mt-8 space-y-3 text-[14.5px] leading-relaxed ${faded}`}>
          <li>Extras: {book === 'dinner' ? dinnerExtras : lunchExtras}.</li>
          <li>(v) vegetarian, (gf) gluten free. Please tell us about any allergy before ordering.</li>
          {book === 'dinner' && <li>$25 minimum order per person (excluding children). Limit of 2 split checks per table.</li>}
          {book === 'dinner' && <li>An automatic 20% gratuity is added to all bills.</li>}
          <li>Prices in US dollars and subject to change without notice.</li>
          <li>Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.</li>
        </ul>
      </div>
    );
  } else {
    body = (
      <div className="flex h-full items-center justify-center">
        <img {...pic(MARK_INK)} alt="" className="w-16 opacity-20" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden px-8 pb-14 pt-8 md:px-10 bg-[#f2ece1] [background-image:radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.55),transparent_75%)] ${fill ? 'h-full' : 'min-h-[620px]'} ${gutter}`}>
      {body}
      {page.kind === 'dishes' && (
        <p className={`absolute inset-x-8 bottom-12 text-[11.5px] leading-snug md:inset-x-10 ${faded}`}>
          (v) vegetarian · (gf) gluten free · Please tell us about any allergy. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
        </p>
      )}
      {page.kind !== 'end' && <Folio n={index + 1} side={side} />}
    </div>
  );
}

function ListView({ sections, book }: { sections: Section[]; book: Book }) {
  return (
    <div className="mx-auto max-w-4xl">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`list-${section.id}`} className="border-t border-white/15 py-12">
          <h2 id={`list-${section.id}`} className="font-serif text-4xl font-semibold uppercase tracking-[-0.04em] text-white">{section.title}</h2>
          {section.note && <p className="mt-3 text-muted-foreground">{section.note}</p>}
          <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
            {section.dishes.map((dish) => (
              <li key={dish.name} className="border-b border-white/10 py-4">
                <div className="flex items-baseline gap-4 text-white"><h3 className="flex-1 text-lg">{dish.name}</h3><span>{dish.price}</span></div>
                {dish.desc && <p className="mt-1 text-[15px] text-muted-foreground">{dish.desc}</p>}
                {dish.add?.map((a) => <p key={a} className="text-sm text-muted-foreground">{a}</p>)}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="border-t border-white/15 pt-8 text-[15px] leading-relaxed text-muted-foreground">
        Extras: {book === 'dinner' ? dinnerExtras : lunchExtras}. {book === 'dinner' && '$25 minimum order per person (excluding children). Limit of 2 split checks per table. An automatic 20% gratuity is added to all bills. '}
        Prices subject to change. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
      </p>
    </div>
  );
}

const WIDE_QUERY = '(min-width: 1024px)';
const onWideChange = (cb: () => void) => { const mq = window.matchMedia(WIDE_QUERY); mq.addEventListener('change', cb); return () => mq.removeEventListener('change', cb); };
function useIsWide() {
  // Saved pages are made at phone width, so the first draw uses the phone layout, then the live screen size.
  return useLiveValue(() => window.matchMedia(WIDE_QUERY).matches, SAVED_WIDTH >= 1024, onWideChange);
}

const TURN_MS = 700;

export default function Menu() {
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);
  useJsonLd('ld-menu', MENU_LD);
  const [book, setBook] = useState<Book>('dinner');
  const [view, setView] = useState<'book' | 'list'>('book');
  const sections = book === 'dinner' ? dinner : lunch;
  const pages = useMemo(() => buildPages(sections), [sections]);
  const wide = useIsWide();
  const reduceMotion = useReducedMotion();
  const step = wide ? 2 : 1;

  const [at, setAt] = useState(0); // index of the left page (wide) or the only page (narrow)
  const [turn, setTurn] = useState<null | { dir: 1 | -1; go: boolean }>(null);

  useEffect(() => { setAt(0); setTurn(null); }, [book, wide]);

  const last = wide ? pages.length - 2 : pages.length - 1;
  const canPrev = at > 0;
  const canNext = at < last;

  const goTo = useCallback((target: number) => {
    const t = wide ? Math.max(0, Math.min(last, target - (target % 2))) : Math.max(0, Math.min(last, target));
    if (t === at || turn) return;
    const dir = t > at ? 1 : -1;
    // Animate a single leaf only for neighbouring spreads; jumps just land.
    if (!wide || reduceMotion || Math.abs(t - at) !== step) { setAt(t); return; }
    setTurn({ dir, go: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setTurn({ dir, go: true })));
    window.setTimeout(() => { setAt(t); setTurn(null); }, TURN_MS);
  }, [at, last, reduceMotion, step, turn, wide]);

  useEffect(() => {
    if (view !== 'book') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goTo(at + step);
      if (e.key === 'ArrowLeft') goTo(at - step);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [at, goTo, step, view]);

  const pageProps = { book, pages, onJump: goTo };
  const blank = <div className="h-full bg-[#f2ece1]" />;
  const render = (i: number, side: 'left' | 'right') => (pages[i] ? <PageView page={pages[i]} index={i} side={side} {...pageProps} /> : blank);

  const currentSection = (() => {
    let id = '';
    for (let i = 0; i <= Math.min(at + 1, pages.length - 1); i++) { const p = pages[i]; if (p.kind === 'title') id = p.section.id; }
    return id;
  })();

  // During a forward turn the new right page sits underneath; backward, the new left page does.
  const leftIndex = turn?.dir === -1 ? at - 2 : at;
  const rightIndex = turn?.dir === 1 ? at + 3 : at + 1;
  const status = wide
    ? `Pages ${at + 1} and ${Math.min(at + 2, pages.length)} of ${pages.length}`
    : `Page ${at + 1} of ${pages.length}`;

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <SiteNav />
      <main id="main">
      <section className="px-6 pb-24 pt-44 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] text-primary">THE MENU</p>
            <h1 className="mt-4 font-serif text-5xl text-white md:text-6xl">From the fire, <span className="italic text-primary">to the table.</span></h1>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <button type="button" onClick={() => setView(view === 'book' ? 'list' : 'book')} className="text-muted-foreground underline underline-offset-4 hover:text-white">
              {view === 'book' ? 'Read as a list' : 'Open as a book'}
            </button>
            <a href={LINKS.dinnerMenu} {...ext} className="text-muted-foreground underline underline-offset-4 hover:text-white">Dinner PDF<NewTab /></a>
            <a href={LINKS.lunchMenu} {...ext} className="text-muted-foreground underline underline-offset-4 hover:text-white">Lunch PDF<NewTab /></a>
          </div>
        </div>

        {view === 'list' && (
          <div role="group" aria-label="Choose a menu" className="mx-auto mt-10 flex max-w-6xl gap-2">
            {(['dinner', 'lunch'] as const).map((b) => (
              <button key={b} type="button" aria-pressed={book === b} onClick={() => setBook(b)}
                className={`px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] ${book === b ? 'bg-primary text-primary-foreground' : 'border border-white/35 text-white'}`}>{b}</button>
            ))}
          </div>
        )}

        {view === 'list' ? (
          <div className="mt-14"><ListView sections={sections} book={book} /></div>
        ) : (
          <div className="mx-auto mt-24 max-w-6xl">
            <div role="group" aria-roledescription="menu book" aria-label={`${book === 'dinner' ? 'Dinner' : 'Lunch'} menu`} className="menu-book relative mx-auto [perspective:2400px]">
              {/* Bookmark tabs: Dinner and Lunch stick out of the top edge */}
              <div role="group" aria-label="Choose a menu" className="absolute -top-11 right-8 z-10 flex gap-1.5">
                {(['dinner', 'lunch'] as const).map((b) => (
                  <button key={b} type="button" aria-pressed={book === b} onClick={() => setBook(b)}
                    className={`h-11 px-6 font-serif text-lg italic transition-colors ${book === b ? 'bg-[#f2ece1] text-[#1c1714]' : 'bg-[#3a312a] text-[#d8cfc4] hover:bg-[#4a3f36]'}`}>
                    {b === 'dinner' ? 'Dinner' : 'Lunch'}
                  </button>
                ))}
              </div>

              {/* Thumb index: section tabs on the right edge, like a real menu book */}
              {wide && (
                <nav aria-label="Menu sections" className="absolute left-full top-16 z-10 hidden flex-col gap-1.5 xl:flex">
                  {pages.map((p, i) => ({ p, i })).filter((x) => x.p.kind === 'title').map(({ p, i }) => {
                    const sec = (p as Extract<Page, { kind: 'title' }>).section;
                    const active = currentSection === sec.id;
                    return (
                      <button key={sec.id} type="button" onClick={() => goTo(i)} aria-current={active ? 'true' : undefined}
                        className={`w-24 min-[1360px]:w-32 py-2.5 pl-3 pr-2 text-left font-serif text-[15px] leading-tight transition-colors ${active ? 'bg-primary text-[#140f0c]' : 'bg-[#2a2420] text-[#d8cfc4] hover:bg-[#3a312a]'}`}>
                        {sec.title}
                      </button>
                    );
                  })}
                </nav>
              )}

              {/* Page edges: stacked hairlines suggest the book's thickness */}
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-[6px] left-[6px] right-[6px] top-[6px] border border-[#cbbfa9] bg-[#ddd2c0]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-[3px] left-[3px] right-[3px] top-[3px] border border-[#d8cdb9] bg-[#e7dece]" />

              {wide ? (
                <div className="relative grid grid-cols-2 [grid-template-rows:100%]" style={{ height: PAGE_H }}>
                  <div className="relative min-h-0 overflow-hidden">{render(leftIndex, 'left')}</div>
                  <div className="relative min-h-0 overflow-hidden">{render(rightIndex, 'right')}</div>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#5a4630]/30" />
                  {turn && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 w-1/2 [transform-style:preserve-3d]"
                      style={{
                        left: turn.dir === 1 ? '50%' : '0',
                        transformOrigin: turn.dir === 1 ? 'left center' : 'right center',
                        transform: `rotateY(${turn.go ? (turn.dir === 1 ? -180 : 180) : 0}deg)`,
                        transition: `transform ${TURN_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                      }}
                    >
                      <div className="absolute inset-0 [backface-visibility:hidden]">{render(turn.dir === 1 ? at + 1 : at, turn.dir === 1 ? 'right' : 'left')}</div>
                      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">{render(turn.dir === 1 ? at + 2 : at - 1, turn.dir === 1 ? 'left' : 'right')}</div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative">{pages[at] && <PageView page={pages[at]} index={at} side={at % 2 === 0 ? 'left' : 'right'} fill={false} {...pageProps} />}</div>
              )}
            </div>

            <div className="mt-10 flex items-center justify-between gap-4">
              <button type="button" onClick={() => goTo(at - step)} aria-disabled={!canPrev} className="border border-white/35 px-5 py-2.5 font-mono text-xs tracking-[0.2em] uppercase text-white transition-colors hover:border-white aria-disabled:opacity-30">
                <span aria-hidden="true">←</span> Previous
              </button>
              <div className="text-center"><p aria-live="polite" className="text-sm text-white">{status}</p><p className="mt-1 hidden text-xs text-muted-foreground lg:block">Use the tabs on the right, or the arrow keys</p></div>
              <button type="button" onClick={() => goTo(at + step)} aria-disabled={!canNext} className="border border-white/35 px-5 py-2.5 font-mono text-xs tracking-[0.2em] uppercase text-white transition-colors hover:border-white aria-disabled:opacity-30">
                Next <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto mt-24 max-w-6xl">
          <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">FROM THE KITCHEN / MOST ORDERED</span></div>
          <h2 className="mt-6 font-serif text-[clamp(2rem,13vw,3rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white md:text-6xl">Guest <span className="text-primary italic">favorites.</span></h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {plates.map((p) => (
              <figure key={p.name} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-card">
                  <img {...pic(p.src)} alt={p.alt} loading="lazy" className="h-full w-full object-cover saturate-[1.1] transition-transform duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="mt-5 border-t border-white/15 pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-xl text-white">{p.name}</span>
                    <span className="shrink-0 font-mono text-xs text-primary">{p.price}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center gap-6 border-t border-white/10 pt-10">
          <a href={LINKS.order} {...ext} className="bg-primary px-6 py-3 font-mono text-xs tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">ORDER ONLINE <span aria-hidden="true">↗</span><NewTab /></a>

        </div>
      </section>
      </main>
      <SiteFooter />
    </div>
  );
}
