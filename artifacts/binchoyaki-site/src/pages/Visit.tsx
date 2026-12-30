import { useEffect, useState } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';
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

export default function Visit() {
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
      {/* Visit hero: storefront at night, address huge */}
      <section className="relative flex min-h-[80svh] items-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-20 lg:px-24">
        <img {...pic(STOREFRONT_URL)} fetchPriority="high" alt="The Binchoyaki storefront at night on 10th Street" className="absolute inset-0 h-full w-full object-cover object-[50%_60%] saturate-[1.1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/10" />
        <FadeIn className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em] text-white">VISIT / SOUTHSIDE PARK</span></div>
          <h1 className="mt-8 font-serif text-[16vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white md:text-[8.5rem]">2226 <br /><span className="text-primary italic">10th St.</span></h1>
          <p className="mt-6 text-lg text-white/85">Sacramento, CA 95818</p>
        </FadeIn>
      </section>

      {/* Visit Section */}
      <section className="relative overflow-hidden border-t border-border/50 bg-[#171412] px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full border border-primary/10 md:h-96 md:w-96" />
        <div className="pointer-events-none absolute -right-12 top-24 h-48 w-48 rounded-full border border-primary/10 md:h-64 md:w-64" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid items-end gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
            <FadeIn>
              <div className="flex items-center gap-3 text-primary">
                <span className="h-px w-10 bg-primary" />
                <span className="font-mono text-[10px] tracking-[0.28em]">COME HUNGRY / LEAVE LATE</span>
              </div>
              <h2 className="mt-8 max-w-4xl font-serif text-[18vw] font-semibold uppercase leading-[0.78] tracking-[-0.08em] sm:text-8xl md:text-[9rem]">
                JOIN <span className="text-primary italic">US.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.15} className="lg:pb-2">
              <p className="max-w-sm font-serif text-2xl leading-tight text-foreground/90 sm:text-3xl">
                Pull up a chair. Stay for one more skewer.
              </p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Find us in Sacramento’s Southside Park neighborhood for charcoal, cold drinks, and a room built around good company.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href={LINKS.reserve} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-primary px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
                  RESERVE A TABLE <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span></a>
                <a href="tel:9164699448" className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary">
                  CALL (916) 469-9448
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:mt-28 md:grid-cols-3">
            <FadeIn delay={0.1} className="bg-[#1d1917] p-6 sm:p-8">
              <div className="flex items-center justify-between text-primary">
                <span className="font-mono text-[10px] tracking-[0.22em]">01 / FIND US</span>
                <span className="font-serif text-2xl">↘</span>
              </div>
              <div className="mt-14 font-serif text-2xl leading-tight text-white">
                2226 10th St<br />
                <span className="text-muted-foreground">Sacramento, CA 95818</span>
              </div>
              <a href={LINKS.maps} target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-primary/50 pb-1 font-mono text-[10px] tracking-[0.18em] text-primary transition-colors hover:border-primary hover:text-white">
                OPEN IN MAPS <span className="ml-2" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in new tab)</span></a>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-[#1d1917] p-6 sm:p-8">
              <div className="flex items-center justify-between text-primary">
                <span className="font-mono text-[10px] tracking-[0.22em]">02 / THE HOURS</span>
                <span className="font-serif text-2xl">◷</span>
              </div>
              <div className="mt-10 space-y-6">
                {HOURS.map((day) => (
                  <div key={day.days}>
                    <div className="font-serif text-xl text-white">{day.days}</div>
                    <div className="mt-1 space-y-1 text-xs leading-relaxed text-muted-foreground">
                      {day.lines.map((line) => (
                        <div key={line.label}>
                          {line.label} {line.time}
                          {line.last && <span className="block text-[11px] text-white/60">{line.last}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[11px] leading-relaxed text-white/60">Online ordering follows the hours above.</p>
              <p className="mt-4 font-mono text-[10px] italic tracking-wide text-primary">* Dinner reservations highly recommended.</p>
            </FadeIn>

            <FadeIn delay={0.3} className="bg-[#1d1917] p-6 sm:p-8">
              <div className="flex items-center justify-between text-primary">
                <span className="font-mono text-[10px] tracking-[0.22em]">03 / SAY HELLO</span>
                <span className="font-serif text-2xl">↗</span>
              </div>
              <div className="mt-14">
                <a href="tel:9164699448" className="font-serif text-3xl text-white transition-colors hover:text-primary">(916) 469-9448</a>
                <a href={`mailto:${CONTACT.email}`} className="mt-3 block font-serif text-xl text-white/80 transition-colors hover:text-primary">{CONTACT.email}</a>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Questions, celebrations, or just deciding what to order.</p>
              </div>
              <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-primary/50 pb-1 font-mono text-[10px] tracking-[0.18em] text-primary transition-colors hover:border-primary hover:text-white">
                FOLLOW ON INSTAGRAM <span className="ml-2" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in new tab)</span></a>
            </FadeIn>
          </div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  );
}
