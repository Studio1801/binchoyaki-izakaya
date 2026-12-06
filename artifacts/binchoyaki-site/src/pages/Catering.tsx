import { useEffect } from 'react';
import { SiteFooter, SiteNav, external } from '@/components/site-chrome';
import { CONTACT, LINKS } from '@/lib/site';

import HERO_URL from '@assets/binchoyaki/photos/table-spread-overhead.webp';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.webp';

type Item = { name: string; price: string; note?: string };

// From "Catering Menu" PDF. Trays serve 3-4 people unless priced per piece.
const kitchenMenu: { title: string; items: Item[] }[] = [
  {
    title: 'Salad',
    items: [
      { name: 'Mixed Greens', price: '$25', note: 'Mixed leafy greens, black sesame dressing' },
      { name: 'Chicken Salad', price: '$38', note: 'Greens, carrots, mandarin oranges, shredded chicken, fried wonton skin, sesame dressing' },
      { name: 'Macaroni Salad', price: '$25', note: 'Elbow macaroni, onions, carrots, mayo' },
    ],
  },
  {
    title: 'Appetizer',
    items: [
      { name: 'Teriyaki Chicken Wings', price: '$50', note: 'Wings and drumettes tossed in teriyaki sauce' },
      { name: 'Assorted Sashimi', price: '$180', note: 'Assorted sashimi, ponzu sauce' },
      { name: 'Shrimp Tempura', price: '$2 / pc', note: 'With dipping sauce' },
      { name: 'Korokke', price: '$1.50 / pc', note: 'Breaded Japanese mashed potatoes, katsu sauce' },
      { name: 'Veggie and Chicken Gyoza', price: '$1 / pc', note: 'Sweet chili and soy vinegar sauces' },
      { name: 'Pork Lumpia', price: '$1 / pc', note: 'Sweet chili and soy vinegar sauces' },
      { name: 'Vegetable Spring Roll', price: '$1 / pc', note: 'Sweet chili and soy vinegar sauces' },
    ],
  },
  {
    title: 'Entree',
    items: [
      { name: 'Japanese Meatloaf', price: '$70', note: 'Ground beef, sweet onions, mushroom hayashi gravy' },
      { name: 'Japanese Meatballs', price: '$65', note: 'Ground beef, sweet onions, au jus' },
      { name: 'Niku Jaga', price: '$55', note: 'Rib eye, carrots, potatoes, onions, shirataki, sweet soy broth' },
      { name: 'Gyudon Beef', price: '$75', note: 'Thin sliced beef, sweet onions, ginger sweet soy broth' },
      { name: 'Kalua Pork Cabbage', price: '$60', note: 'Braised pork shoulder with cabbage' },
      { name: 'Garlic Shrimp', price: '$43', note: 'Butter, garlic, parsley' },
      { name: 'Chicken and Broccoli', price: '$60', note: 'Sauteed chicken thighs, broccoli, gravy' },
      { name: 'Sumiyaki Chicken Thighs', price: '$10 / pc', note: 'Grilled chicken thighs, 10 year aged tare' },
      { name: 'Miso Marinated Salmon', price: '$13 / pc', note: 'Basil and miso marinated, cream sauce' },
      { name: 'Yakiniku Steak', price: '$17 / pc', note: 'NY steak, yakiniku sauce' },
    ],
  },
  {
    title: 'Noodles and Rice',
    items: [
      { name: 'Sukiyaki Udon', price: '$50', note: 'Rib eye, onions, mushrooms, scallions, ginger soy, no broth' },
      { name: 'Chicken Hibachi Noodles', price: '$50', note: 'Pan fried noodles, chicken, onions' },
      { name: 'Shrimp Hibachi Noodles', price: '$50', note: 'Pan fried noodles, shrimp, onions' },
      { name: 'Chicken Pasta Gratin', price: '$40', note: 'Penne, bechamel, veggies, cheese' },
      { name: 'Bacon Fried Rice', price: '$38', note: 'Bacon, onion, veggies, garlic' },
      { name: 'Veggie Fried Rice', price: '$33', note: 'Assorted veggies' },
      { name: 'Steamed Rice', price: '$15', note: 'California grown local rice' },
    ],
  },
  {
    title: 'Onigiri',
    items: [
      { name: 'Yakiniku', price: '$8' },
      { name: 'SPAM', price: '$6' },
      { name: 'Tsuna Mayo', price: '$6' },
      { name: 'Ebi Mayo', price: '$6' },
      { name: 'Harami Sake Goma', price: '$6' },
      { name: 'Kyuri (V)', price: '$5' },
      { name: 'Umeboshi (V)', price: '$5' },
      { name: 'Sea Salt (V)', price: '$5' },
    ],
  },
];

// From "Binchoyaki x Lou's Sushi" PDF.
const lousPlatters = [
  { name: 'The Sactown', price: '$110', serves: '3-4 people / 32 pieces', items: ['Cucumber Avocado Roll', 'California Roll', 'Spicy Tuna Roll', 'Salmon Avocado Roll', 'Binchoyaki Salad', 'Gyoza 12 pcs (pork or veggie)', 'Sukiyaki Udon (beef or veggie)'] },
  { name: 'The Midtown', price: '$200', serves: '6-8 people / 64 pieces', items: ['1 Cucumber Avocado Roll', '2 California Rolls', '2 Spicy Tuna Rolls', '2 Salmon Avocado Rolls', '1 Shrimp Tempura Roll', 'Binchoyaki Salad', 'Gyoza 25 pcs (pork or veggie)', 'Sukiyaki Udon (beef or veggie)'] },
  { name: 'The Capitol', price: '$310', serves: '10-12 people / 96 pieces', items: ['2 Shrimp Tempura Rolls', '2 Cucumber Avocado Rolls', '3 California Rolls', '3 Spicy Tuna Rolls', '2 Salmon Avocado Rolls', 'Binchoyaki Salad', 'Gyoza 50 pcs (pork or veggie)', 'Sukiyaki Udon (beef or veggie)'] },
  { name: 'The Gluten Free', price: '$115', serves: '3-4 people / 32 pieces', items: ['Cucumber Avocado Roll', 'California Roll', 'Spicy Tuna Roll', 'Salmon Avocado Roll', 'Binchoyaki Salad', 'Sukiyaki Udon (beef or veggie)', 'Agedashi Tofu 12 pcs'] },
];

const lousExtras: Item[] = [
  { name: 'Japanese Fried Chicken', price: '$35' },
  { name: 'Blistered Shishito Peppers', price: '$20' },
  { name: 'Potato Salad (16 oz)', price: '$15' },
  { name: 'Sunomono (16 oz)', price: '$14' },
  { name: 'Awase Miso (32 oz)', price: '$12' },
  { name: 'Garlic Edamame', price: '$10' },
  { name: 'Spicy Garlic Edamame', price: '$1' },
  { name: 'Edamame', price: '$9' },
  { name: 'Arabiki Sausage Corn Dog (each)', price: '$6.50' },
];

// From "The Athletics Roll" PDF.
const athleticsRolls = [
  { name: 'Joe Marty', top: 'Salmon, creamy garlic', inside: 'Shrimp tempura, lemon, scallop' },
  { name: 'Hank Aaron', top: 'Tuna, crunchy chili garlic, ponzu', inside: 'Crab, tempura shishito' },
  { name: 'Babe Ruth', top: 'Albacore, crunchy chili garlic, ponzu', inside: 'Spicy tuna, asparagus' },
  { name: 'Joey D (GF)', top: 'Seared tuna, spicy mayo', inside: 'Spicy tuna, jalapeno' },
  { name: 'Willie Mays', top: 'Shiso, tuna, ponzu', inside: 'Salmon and cucumber' },
  { name: 'Mickey Mantle', top: 'Salmon, unagi sauce', inside: 'Crab, tempura shrimp' },
];

const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Catering order')}`;

function ItemList({ items }: { items: Item[] }) {
  return <ul className="dish-list">{items.map(item => <li key={item.name}><h4>{item.name}</h4><span>{item.price}</span>{item.note && <p>{item.note}</p>}</li>)}</ul>;
}

export default function Catering() {
  const mailto = `mailto:${CONTACT.email}?subject=Binchoyaki%20catering`;
  useEffect(() => {
    document.title = 'Catering | Binchoyaki Sacramento';
    const id = window.location.hash.slice(1);
    if (['kitchen', 'lous', 'athletics'].includes(id)) {
      const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, []);

  return <>
    <SiteNav />
    <main id="main" className="catering">
      <section className="rail intro catering-intro">
        <div className="intro-heading">
          <div><p className="label">Catering in Sacramento</p><h1>Feed <em>the whole room.</em></h1></div>
          <div className="intro-aside"><p>Kitchen trays, platters with Lou’s Sushi, and the Athletics Roll for game day.</p><a className="text-link" href={mailto}>Ask about catering</a></div>
        </div>
        <figure><img className="hero-photo" src={HERO_URL} alt="A Binchoyaki spread of skewers, tacos, salad, and noodles" width="1200" height="800" fetchPriority="high" /></figure>
        <nav className="catering-index" aria-label="Catering menu sections"><a href="#kitchen">Kitchen trays</a><a href="#lous">Lou’s Sushi</a><a href="#athletics">Athletics Roll</a><a href={CONTACT.phoneHref}>Call {CONTACT.phone}</a></nav>
      </section>

      <section id="kitchen" className="rail section-space catering-section">
        <div className="section-heading"><h2>Kitchen trays</h2><div><p>Trays serve 3 to 4 unless priced per piece.</p><a href={LINKS.cateringMenu} {...external} className="text-link">Kitchen tray menu (PDF)</a></div></div>
        <div className="plain-menu catering-menu">{kitchenMenu.map(group => <section key={group.title}><h3>{group.title}</h3><ItemList items={group.items}/></section>)}</div>
      </section>

      <section id="lous" className="catering-lous section-space">
        <div className="rail">
          <div className="lous-hero">
            <figure><img src={SASHIMI_URL} alt="Sashimi platter with edible flowers" width="1200" height="800" loading="lazy"/></figure>
            <div><p className="label">Binchoyaki × Lou’s Sushi</p><h2>Sushi platters</h2><a href={LINKS.lousMenu} {...external} className="text-link">Platter menu (PDF)</a></div>
          </div>
          <div className="plain-menu catering-menu">
            {lousPlatters.map(platter => <section key={platter.name}><div className="platter-heading"><h3>{platter.name}</h3><span>{platter.price}</span></div><p>{platter.serves}</p><ul className="platter-items">{platter.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}
            <section><h3>Add-ons</h3><ItemList items={lousExtras}/></section>
          </div>
        </div>
      </section>

      <section id="athletics" className="rail section-space catering-section">
        <div className="section-heading"><div><p className="label">Game day</p><h2>The Athletics Roll</h2></div><div><p>Six rolls, 48 pieces, for 5 to 6 people. <strong>$250</strong></p><a href={LINKS.athleticsMenu} {...external} className="text-link">Athletics Roll menu (PDF)</a></div></div>
        <div className="catering-rolls">
          <ul className="dish-list">{athleticsRolls.map(roll => <li key={roll.name}><h4>{roll.name}</h4><p>Top: {roll.top}<br/>Inside: {roll.inside}</p></li>)}</ul>
          <div className="roll-note"><h3>Also includes</h3><ul className="platter-items"><li>Binchoyaki salad with black sesame dressing</li><li>30 pieces of gyoza (pork or veggie)</li><li>Chicken hibachi noodles</li><li>Awase miso soup</li></ul></div>
        </div>
      </section>
      <section className="visit-section section-space">
        <div className="rail catering-contact">
          <div><p className="label">Place an order</p><h2>Get in touch.</h2><div className="visit-actions"><a className="action" href={CONTACT.phoneHref}>Call {CONTACT.phone}</a><a href={mailto} className="text-link">Email the restaurant</a></div></div>
          <p>A 20% gratuity is added to all catering orders (18% for the Athletics Roll). Prices are subject to change without notice. Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.</p>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
