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

export default function Home() {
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
      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex flex-col justify-end overflow-hidden pb-12 md:pb-24 px-6 md:px-12 lg:px-24 pt-32">
        {/* Background Image */}
        <motion.div 
          className="absolute inset-0 z-0 w-full h-full"
          style={{ y: heroY }}
        >
          <div className="absolute inset-0 bg-background/35 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
          <img 
            {...pic(HERO_URL)} fetchPriority="high" 
            alt="A full Binchoyaki table: sashimi, skewers, tacos, and small plates" 
            className="w-full h-full object-cover opacity-90 object-center saturate-[1.15]"
          />
        </motion.div>
        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 text-white/65 md:flex">
          <span lang="ja" className="font-serif text-5xl font-light">炭</span>
          <span className="[writing-mode:vertical-rl] font-mono text-[9px] tracking-[0.5em]">SUMI</span>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-start gap-6">
          <FadeIn delay={0.2} duration={1}>
            <h1 className="text-[12vw] sm:text-7xl md:text-8xl lg:text-[11vw] font-serif font-bold leading-[0.9] tracking-tighter text-white uppercase">
              THE GRILL IS <br />
              <span className="text-primary italic font-normal lowercase">the heartbeat.</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.4} className="mt-4 md:mt-8 max-w-xl">
            <p className="text-base sm:text-lg md:text-2xl font-light text-foreground/90 leading-snug">
              Japanese soul food in the heart of Sacramento. Sumiyaki grilling over imported binchotan charcoal.
            </p>
          </FadeIn>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <a
              href={LINKS.reserve}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex justify-center items-center gap-4 px-8 py-4 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-widest overflow-hidden text-center"
            >
              <span className="relative z-10 flex items-center gap-2">
                Reserve a Table <span aria-hidden="true">↗</span>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
            <span className="sr-only"> (opens in new tab)</span></a>
            
            <a
              href={LINKS.order}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex justify-center items-center gap-4 px-8 py-4 border border-white/35 bg-background/70 backdrop-blur-sm text-foreground font-mono text-sm uppercase tracking-widest hover:border-primary transition-colors text-center"
            >
              Order Online
            <span className="sr-only"> (opens in new tab)</span></a>
          </div>
        </div>
      </section>

      {/* Explore: one door per page */}
      <section aria-labelledby="explore-title" className="px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">STEP INSIDE</span></div>
              <h2 id="explore-title" className="mt-6 font-serif text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white sm:text-6xl">Where to <span className="text-primary italic">start.</span></h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Lunch Tuesday to Saturday, dinner into the night. Reservations recommended.</p>
          </FadeIn>
          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-12">
            {[
              { href: `${BASE}/menu`, img: SKEWER_CLOSE_URL, alt: 'Yakitori, stuffed shiitake, and shishito peppers', n: '01', title: 'The Menu', note: 'Small plates, rice, noodles. Open the book.', span: 'md:col-span-7', ratio: 'aspect-[16/11]' },
              { href: `${BASE}/grill`, img: RAMEN_DETAIL_URL, alt: 'Skewers over binchotan charcoal', n: '02', title: 'The Charcoal Grill', note: 'Why binchotan, and how we cook over it.', span: 'md:col-span-5 md:mt-24', ratio: 'aspect-[4/5]' },
              { href: `${BASE}/story`, img: GRILL_URL, alt: 'The Binchoyaki dining room with its koi mural', n: '03', title: 'Our Story', note: 'A restaurant with roots on 10th Street.', span: 'md:col-span-5', ratio: 'aspect-[4/5]' },
              { href: `${BASE}/catering`, img: SASHIMI_URL, alt: 'Sashimi platter', n: '04', title: 'Catering', note: 'Trays, sushi platters, and game day rolls.', span: 'md:col-span-7 md:mt-24', ratio: 'aspect-[16/11]' },
            ].map((d, i) => (
              <FadeIn key={d.n} delay={i * 0.05} className={d.span}>
                <a href={d.href} className="group block">
                  <div className={`${d.ratio} overflow-hidden bg-card`}>
                    <img {...pic(d.img)} alt={d.alt} loading="lazy" className="h-full w-full object-cover saturate-[1.1] transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-5 flex items-baseline gap-4 border-t border-white/15 pt-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-primary">{d.n}</span>
                    <span className="flex-1">
                      <span className="block font-serif text-3xl text-white transition-colors group-hover:text-primary">{d.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{d.note}</span>
                    </span>
                    <span aria-hidden="true" className="font-serif text-2xl text-white/60 transition-colors group-hover:text-primary">→</span>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Visit strip */}
      <section className="border-t border-white/10 bg-[#171412] px-6 py-14 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-2xl text-white md:text-3xl">2226 10th St, Sacramento</p>
            <p className="mt-2 text-sm text-muted-foreground">Tue to Sat · Lunch 11 to 2 · Dinner from 4 · Sun and Mon online to-go 9 to 2</p>
          </div>
          <a href={`${BASE}/visit`} className="w-fit border border-white/40 px-6 py-3 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary hover:text-primary">HOURS AND DIRECTIONS →</a>
        </div>
      </section>
      </main>
      <SiteFooter />
    </div>
  );
}
