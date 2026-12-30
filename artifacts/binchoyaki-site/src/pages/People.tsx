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

export default function People() {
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
      {/* People hero: two portraits, names over them */}
      <section className="relative grid min-h-[100svh]">
        <div className="relative overflow-hidden"><img {...pic(CRAIG_URL)} fetchPriority="high" alt="Chef Craig Takehara" className="absolute inset-0 h-full w-full object-cover object-[center_26%]" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 via-30% to-background/15 to-65%" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:px-12 md:pb-24 lg:px-24">
          <FadeIn className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em] text-white">THE PEOPLE / BEHIND THE FIRE</span></div>
            <h1 className="mt-8 font-serif text-[14vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white md:text-[8rem]">Craig <span className="text-primary italic">&amp;</span> Tokiko</h1>
          </FadeIn>
        </div>
      </section>

      {/* Craig */}
      <section className="px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.28em] text-primary">CHEF AND CO-OWNER</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,11vw,3rem)] md:text-[clamp(2rem,4.8vw,3rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] text-white">Craig’s road <span className="text-primary italic">to Sacramento.</span></h2>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-6 md:col-start-7">
            <p className="font-serif text-2xl leading-snug text-white/90 md:text-3xl">Chef and co-owner Craig Takehara trained at Le Cordon Bleu, worked across a range of kitchens, and studied sumiyaki in Japan.</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">His efforts earned a James Beard Award semifinalist nod for Best Chef: California.</p>
          </FadeIn>
        </div>
      </section>

      {/* Tokiko */}
      <section className="border-t border-white/10 bg-card px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-6">
            <p className="font-serif text-2xl leading-snug text-white/90 md:text-3xl">Co-owner and GM Tokiko Sawada is a Le Cordon Bleu graduate with 14 years spanning sous chef, pastry chef, and management roles across Orange County, LA, and beyond.</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">She is the reason the whole operation runs as smoothly as it does.</p>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-4 md:col-start-9 md:text-right">
            <p className="font-mono text-[10px] tracking-[0.28em] text-primary">CO-OWNER AND GM</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,11vw,3rem)] md:text-[clamp(2rem,4.8vw,3rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] text-white">Tokiko’s side <span className="text-primary italic">of the kitchen.</span></h2>
          </FadeIn>
        </div>
      </section>

      {/* Together */}
      <section className="relative flex min-h-[70svh] items-end overflow-hidden px-6 pb-16 md:px-12 lg:px-24">
        <img {...pic(COUNTER_URL)} alt="Counter seats facing the open kitchen" loading="lazy" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <FadeIn className="relative z-10 mx-auto w-full max-w-6xl">
          <p className="max-w-2xl font-serif text-3xl leading-snug text-white md:text-4xl">The room, the grill, and the welcome all begin with Tokiko and Craig.</p>
          <a href={LINKS.reserve} target="_blank" rel="noreferrer" className="mt-8 inline-flex bg-primary px-6 py-3 font-mono text-xs tracking-[0.2em] text-primary-foreground hover:bg-white hover:text-background">RESERVE A TABLE <span aria-hidden="true">&nbsp;↗</span><span className="sr-only"> (opens in new tab)</span></a>
        </FadeIn>
      </section>
      </main>
      <SiteFooter />
    </div>
  );
}
