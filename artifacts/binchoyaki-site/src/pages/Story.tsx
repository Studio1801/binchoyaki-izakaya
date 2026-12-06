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

export default function Story() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const [stripPaused, setStripPaused] = useState(false);
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '30%']);
  const imageY1 = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '15%']);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '-15%']);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.title = 'Our Story | Binchoyaki Sacramento';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main">
      {/* Story hero: split, words left, tall room photo right */}
      <section className="grid min-h-[100svh] md:grid-cols-12">
        <div className="flex flex-col justify-end px-6 pb-16 pt-44 md:col-span-6 md:px-12 md:pb-24 lg:px-24">
          <FadeIn>
            <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">OUR STORY / SINCE 2009</span></div>
            <h1 className="mt-8 font-serif text-[15vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white sm:text-8xl md:text-[7.5rem]">Fire, craft, <br /><span className="text-primary italic">a seat.</span></h1>
            <p className="mt-10 max-w-md text-lg leading-relaxed text-foreground/85">Binchoyaki started with a simple idea: bring the Japanese art of charcoal grilling to Sacramento and build a place where everyone feels welcome around the fire.</p>
          </FadeIn>
        </div>
        <div className="relative min-h-[60svh] md:col-span-6">
          <img src={POURING_URL} alt="The open kitchen counter at Binchoyaki" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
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
                src={TRIO_URL} 
                alt="Tuna, pickled greens, and tomatoes on a long plate" 
                className="w-full h-full object-cover contrast-110"
              />
            </motion.div>
          </div>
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
                  href={`${BASE}/menu`}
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

      {/* More of us */}
      <section className="border-t border-white/10 px-6 py-14 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-2xl text-white">James Beard semifinalist. Covered by KCRA, Eater and the Sacramento Bee.</p>
          <div className="flex gap-6 font-mono text-xs tracking-[0.2em]">
            <a href={`${BASE}/press`} className="border-b border-primary pb-1 text-primary hover:text-white">PRESS →</a>
            <a href={`${BASE}/careers`} className="border-b border-white/40 pb-1 text-white hover:text-primary">WE’RE HIRING →</a>
          </div>
        </div>
      </section>

      {/* People teaser */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-24">
        <a href={`${BASE}/people`} className="group mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 md:col-span-6">
            <img src={CRAIG_URL} alt="Craig Takehara" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <img src={DINING_URL} alt="Tokiko Sawada" loading="lazy" className="mt-12 aspect-[3/4] w-full object-cover" />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">THE PEOPLE</span></div>
            <p className="mt-6 font-serif text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white">Two chefs. <span className="text-primary italic">One table.</span></p>
            <p className="mt-6 text-muted-foreground">Meet Craig and Tokiko, and how they came to 10th Street.</p>
            <span className="mt-8 inline-block border-b border-primary pb-1 font-mono text-xs tracking-[0.2em] text-primary group-hover:text-white">MEET CRAIG AND TOKIKO →</span>
          </div>
        </a>
      </section>
      </main>
      <SiteFooter />
    </div>
  );
}
