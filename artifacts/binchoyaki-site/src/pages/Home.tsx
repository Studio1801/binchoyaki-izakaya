import { useEffect, useState } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { CONTACT, HOURS, LINKS } from '@/lib/site';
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
    document.title = 'Binchoyaki Izakaya Dining | Sacramento';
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
          <div className="absolute inset-0 bg-background/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
          <img 
            src={HERO_URL} 
            alt="A full Binchoyaki table: sashimi, skewers, tacos, and small plates" 
            className="w-full h-full object-cover opacity-60 object-center"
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

      {/* Concept Section */}
      <section className="py-24 md:py-40 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center gap-8">
            <FadeIn>
              <div className="flex items-center gap-3 text-primary">
                <span className="h-px w-10 bg-primary" />
                <span className="font-mono text-[10px] tracking-[0.28em]">THE STORY / SACRAMENTO</span>
              </div>
              <h2 className="mt-8 text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.05em] sm:text-5xl md:text-7xl">
                Restaurant <br />
                <span className="text-primary italic">with roots.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Craig Takehara came home to Sacramento after training in fine-dining French and Japanese kitchens in Southern California. At culinary school in Pasadena, he met Tokiko Sawada, and the idea of building a restaurant together stayed with them.
              </p>
              <p className="mt-5 text-base sm:text-lg text-foreground/80 leading-relaxed">
                They moved back in 2009, choosing a quieter life and a place close to family. After two years of planning, they opened Binchoyaki on 10th Street, near the remnants of Sacramento’s postwar Japantown.
              </p>
              <p className="mt-5 text-base sm:text-lg text-foreground/80 leading-relaxed">
                Their answer to the usual Japanese restaurant template was an izakaya built around small cooked plates, fine-dining technique, and the glow of a 1,000-degree binchotan grill.
              </p>
            </FadeIn>
          </div>
          
          <div className="lg:col-span-7 relative h-[50vh] md:h-[80vh] w-full overflow-hidden">
            <motion.div style={{ y: imageY1, scale: 1.1 }} className="absolute inset-0 w-full h-full">
              <img 
                src={RAMEN_DETAIL_URL} 
                alt="Skewers cooking over binchotan charcoal" 
                className="w-full h-full object-cover contrast-110"
              />
            </motion.div>
          </div>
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
        <div tabIndex={0} aria-label="Photo strip of dishes" className={`grill-line overflow-hidden${stripPaused ? ' is-paused' : ''}`}>
          <div className="grill-line-track flex w-max gap-3 md:gap-4">
            {[...grillLine, ...grillLine].map((photo, index) => (
              <figure key={index} className="shrink-0" aria-hidden={index >= grillLine.length}>
                <img src={photo.src} alt={index < grillLine.length ? photo.label : ''} loading="lazy" className="h-[260px] w-auto object-cover md:h-[400px]" />
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section id="chefs" className="relative overflow-hidden border-y border-border/50 bg-card px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/5" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn>
            <div className="flex items-center gap-3 text-primary">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] tracking-[0.28em]">THE PEOPLE / BEHIND THE FIRE</span>
            </div>
            <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl md:text-8xl">
                Two chefs. <br />
                <span className="text-primary italic">One table.</span>
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:pb-2">
                The room, the grill, and the welcome all begin with Tokiko and Craig.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-8">
            <FadeIn delay={0.1} className="group order-2 md:order-2 md:mt-16">
              <div className="relative aspect-[1.18/1] overflow-hidden bg-background">
                <img
                  src={DINING_URL}
                  alt="Tokiko Sawada in the Binchoyaki dining room"
                  className="h-full w-full object-cover grayscale contrast-125 brightness-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent px-5 pb-5 pt-24">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">TOKIKO / FRONT OF HOUSE</span>
                </div>
              </div>
              <div className="mt-5 border-t border-white/15 pt-4">
                <h3 className="font-serif text-3xl text-white">Tokiko Sawada</h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">General Manager / Co-owner</p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Born in Japan and raised in Southern California, Tokiko brings pastry training and years of guest-facing experience to the room. Her care shapes the pace, welcome, and details of the Binchoyaki experience.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="group order-1 md:order-1 md:mt-0">
              <div className="relative aspect-[1.18/1] overflow-hidden bg-background">
                <img
                  src={CRAIG_URL}
                  alt="Craig Takehara smiling in the Binchoyaki dining room"
                  className="h-full w-full object-cover grayscale contrast-125 brightness-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent px-5 pb-5 pt-24">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">CRAIG / AT THE GRILL</span>
                </div>
              </div>
              <div className="mt-5 border-t border-white/15 pt-4">
                <h3 className="font-serif text-3xl text-white">Craig Takehara</h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Chef / Owner</p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  A Sacramento native, Craig trained across French and Japanese kitchens before bringing his craft home. He treats the binchotan grill as both science and theater, building a menu with precision and personality.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Ritual Section */}
      <section className="relative min-h-[68vh] overflow-hidden border-y border-border/50">
        <div className="absolute inset-0">
          <img
            src={POURING_URL}
            alt="The open kitchen counter at Binchoyaki"
            className="h-full w-full object-cover object-center brightness-[0.65] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-background/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/20" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-6xl items-end px-6 py-24 md:px-12 md:py-32 lg:px-24">
          <div className="grid w-full items-end gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
            <FadeIn>
              <div className="flex items-center gap-3 text-primary">
                <span className="h-px w-10 bg-primary" />
                <span className="font-mono text-[10px] tracking-[0.28em]">THE RITUAL / FROM THE KITCHEN</span>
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

      {/* Menu Section */}
      <section id="menu" className="relative overflow-hidden border-y border-border/50 bg-card px-6 py-24 md:px-12 md:py-36 lg:px-24">
        <div className="pointer-events-none absolute -right-1/4 top-1/4 h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn>
            <div className="flex items-center gap-3 text-primary">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-[10px] tracking-[0.28em]">THE MENU / FROM THE FIRE</span>
            </div>
            <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <h2 className="max-w-3xl font-serif text-5xl font-semibold uppercase leading-[0.86] tracking-[-0.06em] sm:text-7xl md:text-8xl">
                Made to <br />
                <span className="text-primary italic">share.</span>
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:pb-2">
                Sara plates, rice, noodles, and lunch sets for the whole table.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-x-16 md:gap-y-16">
            {menuCategories.map((category, index) => (
              <FadeIn key={category} delay={index * 0.05}>
                {categoryPhotos[category] && (
                  <div className="mb-6 aspect-[16/10] overflow-hidden">
                    <img src={categoryPhotos[category].src} alt={categoryPhotos[category].alt} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-primary uppercase">{category}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <div className="mt-3 border-y border-white/10">
                  {menuHighlights.filter((item) => item.category === category).map((item) => (
                    <article key={item.name} className="border-b border-white/10 py-5 last:border-b-0">
                      <div className="flex items-baseline gap-4">
                        <h3 className="min-w-0 flex-1 font-serif text-xl font-bold text-white">{item.name}</h3>
                        <span className="shrink-0 text-right font-mono text-xs text-primary">{item.price}</span>
                      </div>
                      <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                    </article>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.25} className="mt-14 flex flex-col items-start gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              A few favorites from lunch and dinner. See the full menus for everything, including kids, rolls, and dessert.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href={LINKS.dinnerMenu} target="_blank" rel="noreferrer" className="border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">DINNER MENU (PDF)<span className="sr-only"> (opens in new tab)</span></a>
              <a href={LINKS.lunchMenu} target="_blank" rel="noreferrer" className="border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">LUNCH MENU (PDF)<span className="sr-only"> (opens in new tab)</span></a>
            <a href={LINKS.order} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-primary px-6 py-4 font-mono text-[10px] tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
              ORDER ONLINE <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in new tab)</span></a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Vibe Section */}
      <section className="py-24 md:py-40 px-6 md:px-12 lg:px-24 bg-card relative overflow-hidden">
        
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative h-[50vh] md:h-[80vh] w-full mt-8 lg:mt-0 overflow-hidden">
            <motion.div style={{ y: imageY2, scale: 1.1 }} className="absolute inset-0 w-full h-full">
              <img 
                src={GRILL_URL} 
                alt="The Binchoyaki dining room with its koi mural" 
                className="h-full w-full object-cover saturate-125 contrast-110 brightness-95"
              />
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-24">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">THE ROOM / GOOD COMPANY</span>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center gap-8">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight uppercase leading-none">
                Warm. <br />
                Smoky. <br />
                <span className="italic font-normal text-primary lowercase">Alive.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Step away from the ordinary. Our dining room is an intimate, energetic space where the glow of the grill meets the hum of conversation. Whether it’s a quick lunch or a lingering dinner, the experience is always crafted with intention.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
                <a
                  href="#menu"
                className="inline-flex items-center gap-3 font-mono text-sm text-primary uppercase tracking-widest hover:text-white transition-colors"
              >
                View the Menu <span aria-hidden="true">↗</span>
                </a>
            </FadeIn>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 md:mt-24 md:grid-cols-12 md:gap-4">
          <FadeIn className="col-span-2 md:col-span-7">
            <figure>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={COUNTER_URL} alt="Counter seats facing the open kitchen" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/50">THE COUNTER / FRONT ROW TO THE GRILL</figcaption>
            </figure>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-5 md:mt-24">
            <figure>
              <div className="aspect-[3/4] overflow-hidden">
                <img src={STOREFRONT_URL} alt="Binchoyaki storefront at night on 10th Street" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/50">10TH STREET / AFTER DARK</figcaption>
            </figure>
          </FadeIn>
          <FadeIn delay={0.2} className="md:col-span-4 md:col-start-3 md:-mt-32">
            <figure>
              <div className="aspect-[3/4] overflow-hidden">
                <img src={SAKE_URL} alt="Rihaku nigori sake" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/50">SAKE / NIGORI</figcaption>
            </figure>
          </FadeIn>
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
                src={SANDWICH_URL}
                alt="Skewers, shishito peppers, and shiitake on a black platter"
                className="h-full w-full object-cover brightness-90 contrast-125 transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-24">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">OFF THE GRILL / FOR THE TABLE</span>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 border-b border-r border-primary/60" />
          </FadeIn>
        </div>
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
