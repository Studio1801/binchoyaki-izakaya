import { useEffect, useRef, useState } from 'react';
import tacos from '@assets/binchoyaki/photos/tempura-tacos.webp';
import rice from '@assets/binchoyaki/photos/yaki-onigiri.webp';
import noodles from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.webp';
import lunch from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.webp';
import { menuHighlights } from '@/lib/menu';
import { LINKS } from '@/lib/site';
import { external } from '@/components/site-chrome';

const leaves = [
  { label: 'Sara plates', category: 'Sara Plates', name: 'Beeru Ebi Tacos', alt: 'Two shrimp tempura tacos with cabbage and microgreens', src: tacos },
  { label: 'Rice', category: 'Shime Rice', name: 'Yakiniku Onigiri', alt: 'Two grilled onigiri wrapped with nori', src: rice },
  { label: 'Noodles', category: 'Shime Noodles', name: 'Curry Udon', alt: 'Curry udon with shrimp tempura', src: noodles },
  { label: 'Lunch sets', category: 'Lunch Sets', name: 'Yakitori', alt: 'Yakitori skewers with shiitake and shishito', src: lunch },
];

function DishList({ category }: {category: string}) {
  return <ul className="dish-list">{menuHighlights.filter(dish => dish.category === category).map(dish =>
    <li key={dish.name}><h4>{dish.name}</h4><span>{dish.price}</span><p>{dish.description}</p></li>)}</ul>;
}

export function MenuBook() {
  const [page, setPage] = useState(0);
  const [view, setView] = useState<'book' | 'list'>('book');
  const [direction, setDirection] = useState(1);
  const mounted = useRef(false);
  const [turned, setTurned] = useState(false);
  const leaf = leaves[page];

  function turn(next: number) {
    if (page === next) return;
    setDirection(next > page ? 1 : -1);
    setTurned(true);
    setPage(next);
  }

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const timer = window.setTimeout(() => {
      const next = leaves[(page + 1) % leaves.length];
      const image = new Image();
      image.src = next.src;
    }, 300);
    return () => window.clearTimeout(timer);
  }, [page]);

  return <section className="rail section-space menu-section" id="menu" aria-labelledby="menu-title">
    <div className="section-heading">
      <div><p className="label">Lunch & dinner</p><h2 id="menu-title">The menu</h2></div>
      <p>Begin with a few plates for the table. Finish with rice or noodles.</p>
    </div>
    <div className="menu-toolbar">
      <div className="menu-tabs" role="group" aria-label="Menu categories">
        {leaves.map((item, index) =>
          <button key={item.category} onClick={() => {turn(index); if (view === 'list') document.getElementById('list-' + index)?.scrollIntoView({block: 'nearest'});}} type="button" aria-pressed={view === 'book' ? index === page : undefined}>{item.label}</button>
        )}
      </div>
      <button className="mode-switch" type="button" aria-pressed={view === 'list'} onClick={() => { setTurned(false); setView(view === 'book' ? 'list' : 'book'); }}>{view === 'book' ? 'List view' : 'Book view'}</button>
    </div>
    <div className="menu-binding">
      {view === 'book' ? <div className="menu-book">
        <figure key={leaf.src} className="menu-photo">
          <img src={leaf.src} alt={leaf.alt} loading={page === 0 ? 'lazy' : 'eager'} width="750" height="890" />
          <figcaption>{leaf.name}</figcaption>
        </figure>
        <div className="book-page">
          <div key={leaf.category} className={turned ? (direction > 0 ? 'leaf-next' : 'leaf-prev') : undefined}>
            <p className="book-identity">Binchoyaki Izakaya Dining</p>
            <h3>{leaf.category}</h3>
            <DishList category={leaf.category}/>
          </div>
          <div className="book-controls" aria-label="Turn menu page">
            <button type="button" aria-disabled={page === 0} onClick={() => page > 0 && turn(page - 1)}>Previous</button>
            <span aria-live="polite" aria-atomic="true"><span className="sr-only">{leaf.category}, page </span>{page + 1} / {leaves.length}</span>
            <button type="button" aria-disabled={page === leaves.length - 1} onClick={() => page < leaves.length - 1 && turn(page + 1)}>Next page</button>
          </div>
        </div>
      </div> : <div className="plain-menu" aria-label="Menu highlights">
        {leaves.map((item, index) => <section id={'list-' + index} key={item.category}>
          <h3>{item.category}</h3><DishList category={item.category} />
        </section>)}
      </div>}
    </div>
    <div className="menu-downloads">
      <p>Selected dishes from our menus.</p>
      <div><a className="text-link" href={LINKS.dinnerMenu} {...external}>Full dinner menu (PDF)</a><a className="text-link" href={LINKS.lunchMenu} {...external}>Full lunch menu (PDF)</a></div>
    </div>
  </section>;
}
