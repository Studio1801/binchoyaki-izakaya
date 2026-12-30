import { useEffect, useState } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';
import { skewerGroups, skewerSets } from '@/lib/skewers';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import HERO_URL from '@assets/binchoyaki/photos/full-table-spread-overhead.jpg';
import RAMEN_DETAIL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import POURING_URL from '@assets/binchoyaki/photos/open-kitchen-counter.jpg';
import SANDWICH_URL from '@assets/binchoyaki/photos/skewer-platter-overhead.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/dining-room-koi-mural.jpg';
import DINING_URL from '@assets/binchoyaki/dining.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';
import SKEWER_CLOSE_URL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import TACO_CLOSE_URL from '@assets/binchoyaki/photos/tempura-taco-closeup.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import PEPPERS_URL from '@assets/binchoyaki/photos/shishito-peppers-bonito.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';
import TRIO_URL from '@assets/binchoyaki/photos/appetizer-trio-tuna-tomato.jpg';
import UNI_URL from '@assets/binchoyaki/photos/uni-ikura-noodles.jpg';
import CURRY_URL from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.jpg';
import SPREAD_URL from '@assets/binchoyaki/photos/table-spread-overhead.jpg';
import COUNTER_URL from '@assets/binchoyaki/photos/counter-seats-tulips.jpg';
import STOREFRONT_URL from '@assets/binchoyaki/photos/storefront-night.jpg';
import SAKE_URL from '@assets/binchoyaki/photos/rihaku-nigori-sake.jpg';
import TEAPOT_URL from '@assets/binchoyaki/photos/teapot.jpg';
import { pic } from '@/lib/img';
import { isFirstSavedView } from '@/lib/boot';

// Highlights from the 2026 dinner and lunch menus. Full menus are linked as PDFs.
const menuHighlights = [
  { category: 'Sara Plates', name: 'Blistered Peppers', description: 'Shishito peppers, garlic soy, bonito flakes.', price: '$16' },
  { category: 'Sara Plates', name: 'Beeru Ebi Tacos', description: 'Beer battered shrimps, cabbage, cilantro, pickled red onions, kimchee aioli.', price: '$15' },
  { category: 'Sara Plates', name: 'Tori Karapon', description: 'Japanese fried chicken, ponzu, grain mustard.', price: '$21' },
  { category: 'Sara Plates', name: 'Gindara Misoyaki', description: 'Basil and sake miso marinated black cod, mushrooms, leeks, miso emulsion.', price: '$28' },
  { category: 'Sara Plates', name: 'Sashimi', description: 'Seasonal fish selections, ponzu.', price: 'Half $32 / Full $45' },
  { category: 'Shime Rice', name: 'Yakiniku Onigiri', description: 'Rice ball, sliced ribeye, shichimi pepper, tare sauce, kewpie, nori wrapped.', price: '$8' },
  { category: 'Shime Rice', name: 'Chicken Skin Fried Rice', description: 'Crispy chicken skin, onion, garlic, scallions, seasonal greens, sprouts, sesame seeds, white truffle oil.', price: '$24' },
  { category: 'Shime Rice', name: 'Sake Don', description: 'Soy marinated salmon, kizami wasabi, ikura, scallions, sprouts, shredded nori over rice.', price: 'Half $30 / Full $42' },
  { category: 'Shime Rice', name: 'Katsu Don', description: 'Breaded pork cutlet, sweet onions, scallions, dashi soy, soft scrambled eggs over rice.', price: '$24' },
  { category: 'Shime Noodles', name: 'Curry Ramen or Udon', description: 'Two shrimp tempura, scallions, crème fraiche, braised beef and veggie curry broth.', price: '$25' },
  { category: 'Shime Noodles', name: 'Buta Moyashi Ramen', description: 'Thin sliced pork belly, bean sprouts, chili oil, scallions, miso broth.', price: '$22' },
  { category: 'Shime Noodles', name: 'Tan Tan Men', description: 'Spicy sesame ground beef and onion, menma, bean sprouts, scallions, chicken soy broth.', price: '$22' },
  { category: 'Shime Noodles', name: 'Tori Mazemen', description: 'Chicken thigh, mushrooms, onions, mitsuba, nori, thick ramen noodles, garlicky soy, no broth.', price: '$24' },
  { category: 'Lunch Sets', name: 'Yakitori', description: 'Negima (thigh), muneniku (breast), tsukune (ground chicken). With salad, rice, miso soup, potato salad, pickles.', price: '$31' },
  { category: 'Lunch Sets', name: 'Sumiyaki Chicken', description: 'Grilled jidori chicken thigh, yuzu kosho. With salad, rice, miso soup, potato salad, pickles.', price: '$24' },
  { category: 'Lunch Sets', name: 'Sake Shioyaki', description: 'Grilled salmon filet, grated daikon, ponzu. With salad, rice, miso soup, potato salad, pickles.', price: '$25' },
  { category: 'Lunch Sets', name: 'Karaage Chicken', description: 'Japanese style fried chicken, kewpie mayo, shichimi pepper. With salad, rice, miso soup, potato salad, pickles.', price: '$22' },
];
const menuCategories = [...new Set(menuHighlights.map((item) => item.category))];
const categoryPhotos: Record<string, { src: string; alt: string }> = {
  'Sara Plates': { src: TACOS_URL, alt: 'Beeru ebi tacos with cabbage and microgreens' },
  'Shime Rice': { src: ONIGIRI_URL, alt: 'Two grilled yakiniku onigiri' },
  'Shime Noodles': { src: CURRY_URL, alt: 'Curry udon with shrimp tempura' },
  'Lunch Sets': { src: SKEWER_CLOSE_URL, alt: 'Yakitori, stuffed shiitake, and shishito peppers' },
};

// The grill line: a slow strip of plates, like skewers moving along the binchotan.
const grillLine = [
  { src: SKEWER_CLOSE_URL, label: 'Yakitori / shiitake / shishito' },
  { src: SASHIMI_URL, label: 'Sashimi' },
  { src: PEPPERS_URL, label: 'Blistered peppers' },
  { src: TACO_CLOSE_URL, label: 'Beeru ebi tacos' },
  { src: KARAAGE_URL, label: 'Tori karapon' },
  { src: TRIO_URL, label: 'Small plates' },
  { src: UNI_URL, label: 'Uni and ikura' },
  { src: SPREAD_URL, label: 'For the table' },
  { src: TEAPOT_URL, label: 'Tea service' },
];

export default function Grill() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const [stripPaused, setStripPaused] = useState(false);
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '30%']);
  const imageY1 = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '15%']);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '-15%']);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    // On a saved page the visitor may already be scrolling: leave them where they are.
    if (!isFirstSavedView()) window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main">
      {/* Grill hero: centred word over the fire */}
      <section className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-6 pt-32 text-center">
        <img {...pic(RAMEN_DETAIL_URL)} fetchPriority="high" alt="Skewers cooking over binchotan charcoal" className="absolute inset-0 h-full w-full object-cover saturate-[1.15]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,17,16,0.55),rgba(20,17,16,0.92)_75%)]" />
        <FadeIn className="relative z-10">
          <p className="font-mono text-[10px] tracking-[0.3em] text-white">THE CHARCOAL GRILL</p>
          <h1 className="mt-6 font-serif text-[min(14vw,11rem)] font-semibold uppercase leading-[0.8] tracking-[-0.07em] text-white">Binchotan</h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85">Sumiyaki is the centuries-old Japanese art of grilling over charcoal. At Binchoyaki, that means imported binchotan, a white charcoal that burns clean and hot.</p>
          <p className="mt-10 font-mono text-[11px] tracking-[0.3em] text-white/70">1,000°F · NO FLAME · CLEAN HEAT</p>
        </FadeIn>
      </section>

      {/* What sumiyaki is */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20">
          <FadeIn>
            <p className="font-mono text-[10px] tracking-[0.28em] text-primary">01 / WHAT SUMIYAKI ACTUALLY IS</p>
            <p className="mt-6 font-serif text-3xl leading-snug text-white md:text-4xl">Sumiyaki is the centuries-old Japanese art of grilling over charcoal.</p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">At Binchoyaki, that means imported binchotan, a white charcoal that burns clean and hot.</p>
          </FadeIn>
          <FadeIn delay={0.1} className="md:pt-16">
            <p className="font-mono text-[10px] tracking-[0.28em] text-primary">02 / 1,000 DEGREES</p>
            <p className="mt-6 font-serif text-3xl leading-snug text-white md:text-4xl">Hotter than a standard grill.</p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Imported binchotan charcoal reaches upward of 1,000 degrees. That extreme heat is what gives every skewer its signature char and depth of flavor.</p>
          </FadeIn>
        </div>
      </section>

      {/* Skewer menu: a menu board, not a book */}
      <section aria-labelledby="skewers-title" className="border-y border-white/10 bg-[#171412] px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">03 / OFF THE BINCHOTAN</span></div>
              <h2 id="skewers-title" className="mt-6 font-serif text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white sm:text-6xl md:text-7xl">The skewer <span className="text-primary italic">board.</span></h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Priced per skewer. Tuesday to Saturday, 11 AM to 10 PM. Order a few of each and share.</p>
          </FadeIn>

          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {skewerSets.map((set) => (
              <div key={set.name} className="bg-[#1d1917] p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl text-white">{set.name}</h3>
                  <span className="font-mono text-sm text-primary">${set.price}</span>
                </div>
                {set.desc && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{set.desc}</p>}
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {skewerGroups.map((group) => (
              <FadeIn key={group.title}>
                <div className="flex items-center gap-3">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">{group.title}</h3>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-baseline gap-3 border-b border-white/10 py-3.5">
                      <span className="flex-1">
                        <span className="font-serif text-lg text-white">{item.name}</span>
                        {item.desc && <span className="block text-xs text-muted-foreground">{item.desc}</span>}
                      </span>
                      <span className="font-mono text-sm text-primary">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
          <p className="mt-10 text-xs text-muted-foreground">Chef Craig Takehara trained at Le Cordon Bleu and studied Japanese cuisine in Japan. Every skewer off this grill carries that work.</p>
        </div>
      </section>

      {/* Grill Line (signature photo strip) */}
      <section aria-label="Dishes from the Binchoyaki kitchen" className="border-y border-white/10 bg-[#1d1917] py-10 md:py-14">
        <div className="mb-6 flex items-center justify-between px-6 md:px-12 lg:px-24">
          <span className="font-mono text-[10px] tracking-[0.28em] text-primary">OFF THE BINCHOTAN</span>
          <button type="button" onClick={() => setStripPaused((p) => !p)} aria-pressed={stripPaused} className="font-mono text-[10px] tracking-[0.28em] text-white/60 hover:text-white">
            {stripPaused ? 'PLAY PHOTOS' : 'PAUSE PHOTOS'}
          </button>
        </div>
        <div role="group" tabIndex={0} aria-label="Photo strip of dishes" className={`grill-line overflow-hidden${stripPaused ? ' is-paused' : ''}`}>
          <div className="grill-line-track flex w-max gap-3 md:gap-4">
            {[...grillLine, ...grillLine].map((photo, index) => (
              <figure key={index} className="shrink-0" aria-hidden={index >= grillLine.length}>
                <img {...pic(photo.src)} alt={index < grillLine.length ? photo.label : ''} loading="lazy" className="h-[260px] w-auto object-cover md:h-[400px]" />
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Ritual Section */}
      <section className="relative min-h-[68vh] overflow-hidden border-y border-border/50">
        <div className="absolute inset-0">
          <img
            {...pic(POURING_URL)} loading="lazy"
            alt="The open kitchen counter at Binchoyaki"
            className="h-full w-full object-cover object-center brightness-[0.8] contrast-110 saturate-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/20" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-6xl items-end px-6 py-24 md:px-12 md:py-32 lg:px-24">
          <div className="grid w-full items-end gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
            <FadeIn>
              <div className="flex items-center gap-3 text-primary">
                <span className="h-px w-10 bg-primary" />
                <span className="font-mono text-[10px] tracking-[0.28em] text-white">THE RITUAL / FROM THE KITCHEN</span>
              </div>
              <h2 className="mt-8 max-w-3xl font-serif text-6xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] text-white sm:text-8xl md:text-[8.5rem]">
                Pour. <br />
                <span className="text-primary italic">Plate. Pass.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.15} className="max-w-sm border-l border-primary/60 pl-6 lg:mb-2">
              <p className="font-serif text-2xl leading-tight text-white sm:text-3xl">
                Every bowl starts with attention.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/65">
                From the first pour to the last bite, our kitchen keeps the room moving with quiet intention.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Table Section */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <FadeIn>
            <div className="flex items-center gap-3 text-primary">
              <span className="font-mono text-[10px] tracking-[0.28em]">LUNCH / DINNER / TAKEOUT</span>
              <span className="h-px w-10 bg-primary" />
            </div>
            <h2 className="mt-8 font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl md:text-8xl">
              Good food. <br />
              <span className="text-primary italic">No rush.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              Come by for a quick bowl, stay for another round. The menu moves from charcoal to comfort food without losing its point of view.
            </p>
            <a href={LINKS.order} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 border-b border-primary/60 pb-2 font-mono text-[10px] tracking-[0.2em] text-primary transition-colors hover:border-primary hover:text-white">
              ORDER ONLINE <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in new tab)</span></a>
          </FadeIn>
          <FadeIn delay={0.15} className="relative">
            <div className="relative aspect-[1.55/1] overflow-hidden">
              <img
                {...pic(SANDWICH_URL)} loading="lazy"
                alt="Skewers, shishito peppers, and shiitake on a black platter"
                className="h-full w-full object-cover saturate-[1.1] contrast-110 transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-24">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">OFF THE GRILL / FOR THE TABLE</span>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 border-b border-r border-primary/60" />
          </FadeIn>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  );
}
