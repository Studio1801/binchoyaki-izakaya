import { useEffect } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { CONTACT, LINKS } from '@/lib/site';

import HERO_URL from '@assets/binchoyaki/photos/table-spread-overhead.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import PLATTER_URL from '@assets/binchoyaki/photos/skewer-platter-overhead.jpg';
import PEPPERS_URL from '@assets/binchoyaki/photos/shishito-peppers-bonito.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import TRIO_URL from '@assets/binchoyaki/photos/appetizer-trio-tuna-tomato.jpg';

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

const eyebrow = 'font-mono text-[10px] tracking-[0.28em] text-primary';
const ext = { target: '_blank', rel: 'noreferrer' } as const;
const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Catering order')}`;

function Eyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 text-primary">
      <span className="h-px w-10 bg-primary" />
      <span className={eyebrow}>{children}</span>
    </div>
  );
}

function ItemRow({ item }: { item: Item }) {
  return (
    <div className="border-b border-white/10 py-4 last:border-b-0">
      <div className="flex items-baseline gap-4">
        <h4 className="min-w-0 flex-1 font-serif text-lg text-white">{item.name}</h4>
        <span className="shrink-0 font-mono text-xs text-primary">{item.price}</span>
      </div>
      {item.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.note}</p>}
    </div>
  );
}

export default function Catering() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.title = 'Catering | Binchoyaki Sacramento';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main">

      {/* Hero */}
      <section className="relative flex min-h-[88dvh] flex-col justify-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-24 lg:px-24">
        <div className="absolute inset-0">
          <img src={HERO_URL} alt="A Binchoyaki spread of skewers, tacos, salad, and noodles" className="h-full w-full object-cover saturate-[1.1] opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/30" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <FadeIn>
            <Eyebrow>CATERING / SACRAMENTO</Eyebrow>
            <h1 className="mt-8 font-serif text-[15vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white sm:text-8xl md:text-[9rem]">
              Feed the <br />
              <span className="text-primary italic">whole room.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-base leading-relaxed text-foreground/85 sm:text-lg">
              Trays from the Binchoyaki kitchen, sushi platters with Lou’s Sushi, and the Athletics Roll for game day. Call or email us to place an order.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={CONTACT.phoneHref} className="bg-primary px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
                CALL {CONTACT.phone}
              </a>
              <a href={mailto} className="border border-white/35 bg-background/60 px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary">
                EMAIL US
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Photo collage */}
      <section aria-label="Catering dishes" className="px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-20 lg:px-24">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
          {[
            { src: PLATTER_URL, alt: 'A platter of yakitori and vegetable skewers', label: 'Off the grill' },
            { src: TACOS_URL, alt: 'Beeru ebi tacos', label: 'Beeru ebi tacos' },
            { src: PEPPERS_URL, alt: 'Blistered shishito peppers', label: 'Blistered peppers' },
            { src: TRIO_URL, alt: 'Tuna, pickled greens, and tomatoes', label: 'Small plates' },
          ].map((p) => (
            <figure key={p.label} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-card">
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover saturate-[1.1] transition-transform duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Jump links */}
      <div className="sticky top-0 z-30 border-y border-white/10 bg-background/90 px-6 backdrop-blur md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto py-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
          <a href="#kitchen" className="shrink-0 hover:text-primary">01 KITCHEN TRAYS</a>
          <a href="#lous" className="shrink-0 hover:text-primary">02 X LOU’S SUSHI</a>
          <a href="#athletics" className="shrink-0 hover:text-primary">03 THE ATHLETICS ROLL</a>
        </div>
      </div>

      {/* Kitchen trays */}
      <section id="kitchen" className="scroll-mt-16 px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <FadeIn className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>01 / FROM OUR KITCHEN</Eyebrow>
              <h2 className="mt-8 font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl">
                Trays for <br />
                <span className="text-primary italic">3 to 4.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Tray prices serve 3 to 4 people. Some items are priced per piece, so order as many as you need.
              </p>
              <div className="mt-8 aspect-[4/5] max-w-sm overflow-hidden">
                <img src={KARAAGE_URL} alt="Karaage with dipping sauce" className="h-full w-full object-cover" />
              </div>
              <a href={LINKS.cateringMenu} {...ext} className="mt-8 inline-flex border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">
                DOWNLOAD TRAY MENU (PDF) ↗
              <span className="sr-only"> (opens in new tab)</span></a>
            </FadeIn>

            <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
              {kitchenMenu.map((group, index) => (
                <FadeIn key={group.title} delay={index * 0.05}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">{group.title}</span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>
                  <div className="mt-2">
                    {group.items.map((item) => <ItemRow key={item.name} item={item} />)}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lou's Sushi */}
      <section id="lous" className="scroll-mt-16 border-y border-border/50 bg-card px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>02 / BINCHOYAKI X LOU’S SUSHI</Eyebrow>
              <h2 className="mt-8 font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl md:text-8xl">
                Sushi <br />
                <span className="text-primary italic">platters.</span>
              </h2>
            </div>
            <div className="max-w-xs">
              <div className="aspect-[3/2] overflow-hidden">
                <img src={SASHIMI_URL} alt="Sashimi platter with edible flowers" className="h-full w-full object-cover" />
              </div>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {lousPlatters.map((platter, index) => (
              <FadeIn key={platter.name} delay={index * 0.05} className="bg-[#1d1917] p-6 sm:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl text-white sm:text-4xl">{platter.name}</h3>
                  <span className="font-serif text-3xl text-primary">{platter.price}</span>
                </div>
                <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">{platter.serves.toUpperCase()}</p>
                <ul className="mt-6 space-y-2 text-sm text-foreground/80">
                  {platter.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </FadeIn>
            ))}
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <FadeIn>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Add-ons</span>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Round out any platter with sides from our kitchen.
              </p>
              <a href={LINKS.lousMenu} {...ext} className="mt-8 inline-flex border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">
                DOWNLOAD PLATTER MENU (PDF) ↗
              <span className="sr-only"> (opens in new tab)</span></a>
            </FadeIn>
            <FadeIn delay={0.1} className="grid gap-x-12 sm:grid-cols-2">
              {lousExtras.map((item) => <ItemRow key={item.name} item={item} />)}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Athletics Roll */}
      <section id="athletics" className="scroll-mt-16 px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <FadeIn>
            <Eyebrow>03 / GAME DAY</Eyebrow>
            <h2 className="mt-8 font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl md:text-8xl">
              The Athletics <br />
              <span className="text-primary italic">Roll.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Created for the MLB Athletics players, now on our catering menu. Six rolls, 48 pieces, for 5 to 6 people.
            </p>
            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-serif text-6xl text-primary">$250</span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">6 ROLLS / 48 PIECES</span>
            </div>
            <p className="mt-8 font-mono text-[10px] tracking-[0.2em] text-primary">ALSO INCLUDES</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li>Binchoyaki Salad with black sesame dressing</li>
              <li>Gyoza 30 pcs (pork or veggie)</li>
              <li>Chicken Hibachi Noodles</li>
              <li>Awase Miso Soup</li>
            </ul>
            <a href={LINKS.athleticsMenu} {...ext} className="mt-8 inline-flex border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">
              DOWNLOAD ATHLETICS ROLL MENU (PDF) ↗
            <span className="sr-only"> (opens in new tab)</span></a>
          </FadeIn>

          <FadeIn delay={0.15} className="border-y border-white/10">
            {athleticsRolls.map((roll, index) => (
              <div key={roll.name} className="grid grid-cols-[2.5rem_1fr] border-b border-white/10 py-5 last:border-b-0">
                <span className="font-mono text-[10px] text-primary">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-xl text-white">{roll.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Top: {roll.top}<br />Inside: {roll.inside}</p>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Order */}
      <section className="relative overflow-hidden border-t border-border/50 bg-[#171412] px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-6xl items-end gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeIn>
            <Eyebrow>PLACE A CATERING ORDER</Eyebrow>
            <h2 className="mt-8 font-serif text-[16vw] font-semibold uppercase leading-[0.8] tracking-[-0.07em] sm:text-8xl md:text-[8rem]">
              Call <span className="text-primary italic">us.</span>
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={CONTACT.phoneHref} className="bg-primary px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
                {CONTACT.phone}
              </a>
              <a href={mailto} className="border border-white/35 px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary">
                {CONTACT.email.toUpperCase()}
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="aspect-[3/2] overflow-hidden">
              <img src={ONIGIRI_URL} alt="Two grilled rice balls" className="h-full w-full object-cover" />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              A 20% gratuity is added to all catering orders (18% for the Athletics Roll). Prices are subject to change without notice. Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.
            </p>
          </FadeIn>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  );
}
