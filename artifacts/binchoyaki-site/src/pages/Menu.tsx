import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { NewTab, PillButton, SitePage, ext } from '@/components/site-chrome';
import { LINKS } from '@/lib/site';
import { dinner, dinnerExtras, lunch, lunchExtras, type Dish, type Section } from '@/lib/menu';

import MARK_URL from '@assets/binchoyaki/logo-transparent.png';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import CURRY_URL from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';
import PEPPERS_URL from '@assets/binchoyaki/photos/shishito-peppers-bonito.jpg';
import TRIO_URL from '@assets/binchoyaki/photos/appetizer-trio-tuna-tomato.jpg';

type Book = 'dinner' | 'lunch';

const photos: Record<string, { src: string; alt: string }> = {
  sara: { src: TACOS_URL, alt: 'Beeru ebi tacos' },
  rice: { src: ONIGIRI_URL, alt: 'Grilled yakiniku onigiri' },
  noodles: { src: CURRY_URL, alt: 'Curry udon with shrimp tempura' },
  sets: { src: KARAAGE_URL, alt: 'Karaage chicken with dipping sauce' },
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
const CAPACITY = 600;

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
  if (pages.length % 2 === 1) pages.push({ kind: 'notes' });
  else { pages.push({ kind: 'notes' }); pages.push({ kind: 'end' }); }
  return pages;
}

const ink = 'text-sumi';
const faded = 'text-slate';

function Folio({ n, side }: { n: number; side: 'left' | 'right' }) {
  return <p className={`absolute bottom-6 ${side === 'left' ? 'left-8' : 'right-8'} text-xs ${faded}`}>{n}</p>;
}

function RunningHead({ book, side, title }: { book: Book; side: 'left' | 'right'; title?: string }) {
  return (
    <p className={`label ${faded} ${side === 'right' ? 'text-right' : ''}`}>
      {side === 'left' ? `Binchoyaki · ${book === 'dinner' ? 'Dinner' : 'Lunch'}` : title}
    </p>
  );
}

function PageView({ page, index, side, book, pages, onJump, fill = true }: { page: Page; index: number; side: 'left' | 'right'; book: Book; pages: Page[]; onJump: (i: number) => void; fill?: boolean }) {
  const gutter = side === 'left'
    ? 'bg-[linear-gradient(to_left,rgba(19,17,16,0.16),rgba(19,17,16,0)_9%)]'
    : 'bg-[linear-gradient(to_right,rgba(19,17,16,0.16),rgba(19,17,16,0)_9%)]';
  let body: ReactNode = null;

  if (page.kind === 'cover') {
    body = (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <img src={MARK_URL} alt="" className="w-40" />
        <p className={`display-md mt-14 text-5xl ${ink}`}>{book === 'dinner' ? 'Dinner' : 'Lunch'}</p>
        <p className={`mt-4 text-sm ${faded}`}>{book === 'dinner' ? 'Tuesday to Saturday from 4:00 PM' : 'Tuesday to Saturday, 11:00 AM to 2:00 PM'}</p>
        <p className={`label mt-16 ${faded}`}>2226 10th St · Sacramento</p>
      </div>
    );
  } else if (page.kind === 'contents') {
    const entries = pages.map((p, i) => ({ p, i })).filter((x): x is { p: Extract<Page, { kind: 'title' }>; i: number } => x.p.kind === 'title');
    const notesAt = pages.findIndex((p) => p.kind === 'notes');
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title="Contents" />
        <h2 className={`display-md mt-10 text-5xl ${ink}`}>Contents</h2>
        <ol className="mt-10 space-y-4">
          {[...entries.map((e) => ({ label: e.p.section.title, i: e.i })), { label: 'Good to know', i: notesAt }].map((e) => (
            <li key={e.label}>
              <button type="button" onClick={() => onJump(e.i)} className={`group flex w-full items-baseline gap-3 text-left text-lg ${ink}`}>
                <span className="group-hover:underline underline-offset-4">{e.label}</span>
                <span aria-hidden="true" className="flex-1 border-b border-dotted border-sumi/35" />
                <span className="text-base">{e.i + 1}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    );
  } else if (page.kind === 'title') {
    const photo = photos[page.section.id];
    if (photo) {
      return (
        <div className={`relative overflow-hidden bg-sumi ${fill ? 'h-full' : 'min-h-[620px]'}`}>
          <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-sumi via-sumi/30 to-sumi/10" />
          {page.section.jp && <span lang="ja" aria-hidden="true" className="brush tate absolute right-8 top-8 text-[clamp(4.5rem,8vw,7.5rem)] text-white">{page.section.jp}</span>}
          <div className="absolute inset-x-8 bottom-10 text-white md:inset-x-10">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/75">Binchoyaki · {book === 'dinner' ? 'Dinner' : 'Lunch'}</p>
            <h2 className="display mt-3 text-[clamp(2.25rem,3.6vw,3.5rem)]">{page.section.title}</h2>
            {page.section.note && <p className="mt-3 max-w-xs text-[15px] text-white/80">{page.section.note}</p>}
          </div>
        </div>
      );
    }
    body = (
      <div className="flex h-full flex-col">
        <RunningHead book={book} side={side} title={page.section.title} />
        <div className="flex flex-1 flex-col justify-center">
          {page.section.jp && <span lang="ja" aria-hidden="true" className={`brush block text-8xl ${ink}`}>{page.section.jp}</span>}
          <h2 className={`display mt-8 text-[clamp(2.25rem,3.6vw,3.5rem)] ${ink}`}>{page.section.title}</h2>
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
                <h3 className="text-[17px]">{dish.name}</h3>
                <span aria-hidden="true" className="min-w-6 flex-1 border-b border-dotted border-sumi/35" />
                <span className="text-[17px]">{dish.price}</span>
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
        <h2 className={`display-md mt-10 text-4xl ${ink}`}>Good to know</h2>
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
        <img src={MARK_URL} alt="" className="w-16 opacity-25" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#f3f0ea] px-8 pb-14 pt-8 md:px-10 ${fill ? 'h-full' : 'min-h-[620px]'} ${gutter}`}>
      {body}
      {page.kind !== 'cover' && page.kind !== 'end' && <Folio n={index + 1} side={side} />}
    </div>
  );
}

function ListView({ sections, book }: { sections: Section[]; book: Book }) {
  return (
    <div className="mx-auto max-w-4xl">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`list-${section.id}`} className="border-t border-white/15 py-12">
          <h2 id={`list-${section.id}`} className="display-md text-4xl text-white">{section.title}</h2>
          {section.note && <p className="mt-3 text-ash">{section.note}</p>}
          <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
            {section.dishes.map((dish) => (
              <li key={dish.name} className="border-b border-white/10 py-4">
                <div className="flex items-baseline gap-4 text-white"><h3 className="flex-1 text-lg">{dish.name}</h3><span>{dish.price}</span></div>
                {dish.desc && <p className="mt-1 text-[15px] text-ash">{dish.desc}</p>}
                {dish.add?.map((a) => <p key={a} className="text-sm text-ash">{a}</p>)}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="border-t border-white/15 pt-8 text-[15px] leading-relaxed text-ash">
        Extras: {book === 'dinner' ? dinnerExtras : lunchExtras}. {book === 'dinner' && '$25 minimum order per person (excluding children). Limit of 2 split checks per table. An automatic 20% gratuity is added to all bills. '}
        Prices subject to change. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
      </p>
    </div>
  );
}

function useIsWide() {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

const TURN_MS = 700;

export default function Menu() {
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
  const blank = <div className="h-full bg-[#f3f0ea]" />;
  const render = (i: number, side: 'left' | 'right') => (pages[i] ? <PageView page={pages[i]} index={i} side={side} {...pageProps} /> : blank);

  // During a forward turn the new right page sits underneath; backward, the new left page does.
  const leftIndex = turn?.dir === -1 ? at - 2 : at;
  const rightIndex = turn?.dir === 1 ? at + 3 : at + 1;
  const status = wide
    ? `Pages ${at + 1} and ${Math.min(at + 2, pages.length)} of ${pages.length}`
    : `Page ${at + 1} of ${pages.length}`;

  return (
    <SitePage title="Menu | Binchoyaki Sacramento">
      <section className="bg-sumi px-5 pb-20 pt-14 text-white md:px-10 md:pt-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div className="flex items-end gap-5"><span lang="ja" aria-hidden="true" className="brush tate text-5xl text-white/85">品書</span><h1 className="display text-[clamp(3rem,6vw,5.5rem)] text-white">Menu</h1></div>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Choose a menu" className="flex gap-2">
              {(['dinner', 'lunch'] as const).map((b) => (
                <button key={b} type="button" aria-pressed={book === b} onClick={() => setBook(b)}
                  className={`rounded-full px-5 py-2 text-sm transition-colors ${book === b ? 'bg-white text-sumi' : 'border border-white/35 text-white hover:border-white'}`}>
                  {b === 'dinner' ? 'Dinner' : 'Lunch'}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setView(view === 'book' ? 'list' : 'book')} className="px-2 text-sm text-ash underline underline-offset-4 hover:text-white">
              {view === 'book' ? 'Read as a list' : 'Open as a book'}
            </button>
          </div>
        </div>

        {view === 'list' ? (
          <div className="mt-14"><ListView sections={sections} book={book} /></div>
        ) : (
          <div className="mx-auto mt-14 max-w-6xl">
            <div aria-roledescription="menu book" aria-label={`${book === 'dinner' ? 'Dinner' : 'Lunch'} menu`} className="relative mx-auto [perspective:2400px]">
              {/* Page edges: stacked hairlines suggest the book's thickness */}
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-[6px] left-[6px] right-[6px] top-[6px] border border-[#cfc9bf] bg-[#ddd7cd]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-[3px] left-[3px] right-[3px] top-[3px] border border-[#d9d3ca] bg-[#e8e3da]" />

              {wide ? (
                <div className="relative grid grid-cols-2 [grid-template-rows:100%]" style={{ height: PAGE_H }}>
                  <div className="relative min-h-0 overflow-hidden">{render(leftIndex, 'left')}</div>
                  <div className="relative min-h-0 overflow-hidden">{render(rightIndex, 'right')}</div>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-sumi/15" />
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
              <button type="button" onClick={() => goTo(at - step)} disabled={!canPrev} className="rounded-full border border-white/35 px-5 py-2.5 text-sm text-white transition-colors hover:border-white disabled:opacity-30">
                <span aria-hidden="true">←</span> Previous
              </button>
              <p aria-live="polite" className="text-sm text-ash">{status}</p>
              <button type="button" onClick={() => goTo(at + step)} disabled={!canNext} className="rounded-full border border-white/35 px-5 py-2.5 text-sm text-white transition-colors hover:border-white disabled:opacity-30">
                Next <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center gap-6 border-t border-white/10 pt-10">
          <PillButton href={LINKS.order} external>Order online</PillButton>
          <a href={LINKS.dinnerMenu} {...ext} className="text-[15px] text-white underline underline-offset-4">Dinner menu (PDF)<NewTab /></a>
          <a href={LINKS.lunchMenu} {...ext} className="text-[15px] text-white underline underline-offset-4">Lunch menu (PDF)<NewTab /></a>
        </div>
      </section>
    </SitePage>
  );
}
