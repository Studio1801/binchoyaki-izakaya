import { useEffect } from 'react';
import { useState } from 'react';
import { FadeIn } from '@/components/fade-in';
import { motion, useScroll, useTransform } from 'framer-motion';

// Using @assets alias to import attached assets directly
import LOGO_URL from '@assets/binchoyaki/logo-transparent.png';
import HERO_URL from '@assets/image_1787930771585.png';
import RAMEN_DETAIL_URL from '@assets/image_1787930787233.png';
import POURING_URL from '@assets/image_1787930752664.png';
import SANDWICH_URL from '@assets/image_1787930818852.png';
import GRILL_URL from '@assets/binchoyaki/grill.jpg';
import DINING_URL from '@assets/binchoyaki/dining.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';

type Panel = 'reserve' | 'order' | null;
type ReservationStep = 'details' | 'confirmed';
type OrderStep = 'menu' | 'details' | 'confirmed';

const orderMenu = [
  { id: 'edamame', category: 'A La Carte', name: 'Edamame', description: 'Boiled soybeans, sea salt.', price: 8.19 },
  { id: 'pickle-plate', category: 'A La Carte', name: 'Pickle Plate', description: 'Chef’s choice of assorted house made pickles.', price: 17.55 },
  { id: 'curry-udon', category: 'A La Carte', name: 'Curry Ramen or Udon', description: 'Two shrimp tempura, scallions, crème fraiche, braised beef and veggie curry broth.', price: 28.80 },
  { id: 'gindara-bento', category: 'Bento Box', name: 'Gindara Misoyaki Bento', description: 'Marinated black cod, mushrooms, leeks, miso emulsion, rice, salad, potato salad, pickles.', price: 35.10 },
  { id: 'karaage-bento', category: 'Bento Box', name: 'Karaage Bento', description: 'Japanese style fried chicken, kewpie mayo, shichimi spice peppers, rice, salad, potato salad, pickles.', price: 25.74 },
  { id: 'saba-bento', category: 'Bento Box', name: 'Saba Shioyaki Bento', description: 'Grilled mackerel filet, grated daikon, ponzu, rice, salad, potato salad, pickles.', price: 25.74 },
  { id: 'agedashi-tofu', category: 'Plates', name: 'Agedashi Tofu', description: 'Flash fried tofu, sweet ginger sauce, scallions.', price: 18.72 },
  { id: 'arabiki-corn-dogs', category: 'Plates', name: 'Arabiki Corn Dogs', description: 'Japanese sausages, cornmeal batter, spicy mustard.', price: 15.21 },
  { id: 'beeru-ebi-tacos', category: 'Plates', name: 'Beeru Ebi Tacos', description: 'Beer battered shrimps, cabbage, cilantro, pickled onions, kimchee aioli.', price: 17.55 },
  { id: 'blistered-peppers', category: 'Plates', name: 'Blistered Peppers', description: 'Shishito peppers, garlic, soy, bonito flakes.', price: 18.72 },
  { id: 'buta-ramen', category: 'Rice, Noodles, Soups', name: 'Buta Moyashi Ramen', description: 'Pork belly, bean sprouts, chili oil, scallions, miso broth.', price: 25.74 },
  { id: 'curry-rice', category: 'Rice, Noodles, Soups', name: 'Curry Rice', description: 'Braised beef and veggie curry, gohan.', price: 25.74 },
  { id: 'ebi-mayo-onigiri', category: 'Rice, Noodles, Soups', name: 'Ebi Mayo Onigiri', description: 'Rice ball with shrimp tempura and garlic aioli with nori.', price: 7.20 },
  { id: 'katsu-don', category: 'Rice, Noodles, Soups', name: 'Katsu Don', description: 'Breaded pork cutlet, soft scrambled egg, onion, mitsuba, scallions, sesame seeds, over rice.', price: 31.59 },
  { id: 'bonjiri', category: 'Sumiyaki', name: 'Bonjiri', description: 'Jidori chicken tail.', price: 6.44 },
  { id: 'hamachi', category: 'Sumiyaki', name: 'Hamachi', description: 'Yellowtail, grated daikon.', price: 22.23 },
  { id: 'kamo-negi', category: 'Sumiyaki', name: 'Kamo Negi', description: 'Duck breast, scallions, wasabi.', price: 10.53 },
  { id: 'kurobuta-pork-belly', category: 'Sumiyaki', name: 'Kurobuta Pork Belly', description: 'Black pork belly, grain mustard.', price: 8.78 },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [panel, setPanel] = useState<Panel>(null);
  const [reservationStep, setReservationStep] = useState<ReservationStep>('details');
  const [orderStep, setOrderStep] = useState<OrderStep>('menu');
  const [reservation, setReservation] = useState({ date: 'Friday, September 12', time: '7:00 PM', party: '2 guests' });
  const [order, setOrder] = useState<Record<string, number>>({});
  
  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const imageY1 = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  useEffect(() => {
    // Force dark mode class on html just in case
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    if (!panel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanel(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [panel]);

  function openReserve() {
    setReservationStep('details');
    setPanel('reserve');
  }

  function openOrder() {
    setOrderStep('menu');
    setPanel('order');
  }

  function closePanel() {
    setPanel(null);
  }

  function changeOrderQuantity(id: string, change: number) {
    setOrder((current) => {
      const nextQuantity = Math.max(0, (current[id] ?? 0) + change);
      const next = { ...current };
      if (nextQuantity === 0) delete next[id];
      else next[id] = nextQuantity;
      return next;
    });
  }

  const orderItems = orderMenu.filter((item) => order[item.id]);
  const orderCount = orderItems.reduce((total, item) => total + (order[item.id] ?? 0), 0);
  const orderTotal = orderItems.reduce((total, item) => total + item.price * (order[item.id] ?? 0), 0);
  const orderCategories = [...new Set(orderMenu.map((item) => item.category))];

  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 md:px-12 flex flex-col md:flex-row items-center justify-between text-white gap-4">
        <a href="#top" aria-label="Binchoyaki home" className="shrink-0 rounded-sm bg-white/90 px-2 py-1 shadow-sm">
          <img
            src={LOGO_URL}
            alt="Binchoyaki Izakaya Dining"
            className="h-9 w-auto object-contain md:h-10"
          />
        </a>
        <div className="flex items-center gap-4 md:gap-8 font-mono text-[10px] md:text-xs tracking-widest">
          <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
          <button type="button" onClick={openOrder} className="hover:text-primary transition-colors">Takeout</button>
          <button type="button" onClick={openReserve} className="hover:text-primary transition-colors">Reserve</button>
        </div>
      </nav>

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
            alt="Bowl of ramen with green onions and bean sprouts" 
            className="w-full h-full object-cover opacity-60 object-center"
          />
        </motion.div>
        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 text-white/65 md:flex">
          <span className="font-serif text-5xl font-light">炭</span>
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
              Modern Japanese dining in Sacramento. Sumiyaki over imported binchotan charcoal.
            </p>
          </FadeIn>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={openReserve}
              className="group relative inline-flex justify-center items-center gap-4 px-8 py-4 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-widest overflow-hidden text-center"
            >
              <span className="relative z-10 flex items-center gap-2">
                Reserve a Table <span aria-hidden="true">↗</span>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
            </button>
            
            <button
              type="button"
              onClick={openOrder}
              className="group relative inline-flex justify-center items-center gap-4 px-8 py-4 border border-white/35 bg-background/70 backdrop-blur-sm text-foreground font-mono text-sm uppercase tracking-widest hover:border-primary transition-colors text-center"
            >
              Order Takeout
            </button>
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
                alt="Close-up of a ramen bowl on a dark wood table" 
                className="w-full h-full object-cover filter grayscale-[30%] contrast-125"
              />
            </motion.div>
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
            alt="Tea being poured over a ramen bowl"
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
                Small plates, bentos, noodles, and sumiyaki for the whole table.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-x-12 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-x-16 md:gap-y-16">
            {orderCategories.map((category, index) => (
              <FadeIn key={category} delay={index * 0.05}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-primary">{category}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <div className="mt-3 border-y border-white/10">
                  {orderMenu.filter((item) => item.category === category).map((item) => (
                    <article key={item.id} className="border-b border-white/10 py-5 last:border-b-0">
                      <div className="flex items-baseline gap-4">
                        <h3 className="min-w-0 flex-1 font-serif text-xl font-bold text-white">{item.name}</h3>
                        <span className="w-[76px] shrink-0 text-right font-mono text-xs text-primary">${item.price.toFixed(2)}</span>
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
              Pull up a seat, order a few things, and let the table take its time.
            </p>
            <button type="button" onClick={openOrder} className="inline-flex items-center gap-3 bg-primary px-6 py-4 font-mono text-[10px] tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-background">
              ORDER TAKEOUT <span aria-hidden="true">↗</span>
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Vibe Section */}
      <section className="py-24 md:py-40 px-6 md:px-12 lg:px-24 bg-card relative overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 w-[150%] h-[150%] pointer-events-none opacity-20 filter blur-[100px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent" />
        
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative h-[50vh] md:h-[80vh] w-full mt-8 lg:mt-0 overflow-hidden">
            <motion.div style={{ y: imageY2, scale: 1.1 }} className="absolute inset-0 w-full h-full">
              <img 
                src={GRILL_URL} 
                alt="Steaming mushroom miso soup" 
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
                Step away from the ordinary. Our dining room is an intimate, energetic space where the glow of the grill meets the hum of conversation. Whether it's a quick lunch or a lingering dinner, the experience is always crafted with intention.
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
            <button type="button" onClick={openOrder} className="mt-8 inline-flex items-center gap-3 border-b border-primary/60 pb-2 font-mono text-[10px] tracking-[0.2em] text-primary transition-colors hover:border-primary hover:text-white">
              BROWSE TAKEOUT <span aria-hidden="true">↗</span>
            </button>
          </FadeIn>
          <FadeIn delay={0.15} className="relative">
            <div className="relative aspect-[1.55/1] overflow-hidden">
              <img
                src={SANDWICH_URL}
                alt="Binchoyaki sandwich with fries and a drink"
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
                <button type="button" onClick={openReserve} className="inline-flex items-center gap-3 bg-primary px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-background">
                  RESERVE A TABLE <span aria-hidden="true">↗</span>
                </button>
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
              <a href="https://maps.google.com/?q=2226+10th+St,+Sacramento,+CA+95818" target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-primary/50 pb-1 font-mono text-[10px] tracking-[0.18em] text-primary transition-colors hover:border-primary hover:text-white">
                OPEN IN MAPS <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-[#1d1917] p-6 sm:p-8">
              <div className="flex items-center justify-between text-primary">
                <span className="font-mono text-[10px] tracking-[0.22em]">02 / THE HOURS</span>
                <span className="font-serif text-2xl">◷</span>
              </div>
              <div className="mt-10 space-y-6">
                <div>
                  <div className="font-serif text-xl text-white">Tuesday</div>
                  <div className="mt-1 text-xs leading-relaxed text-muted-foreground">Lunch 11:00 AM - 2:00 PM<br />Dinner 4:00 PM - 9:00 PM</div>
                </div>
                <div>
                  <div className="font-serif text-xl text-white">Wed - Sat</div>
                  <div className="mt-1 text-xs leading-relaxed text-muted-foreground">Lunch 11:00 AM - 2:00 PM<br />Dinner 4:00 PM - 10:00 PM</div>
                </div>
              </div>
              <p className="mt-8 font-mono text-[10px] italic tracking-wide text-primary">* Dinner reservations highly recommended.</p>
            </FadeIn>

            <FadeIn delay={0.3} className="bg-[#1d1917] p-6 sm:p-8">
              <div className="flex items-center justify-between text-primary">
                <span className="font-mono text-[10px] tracking-[0.22em]">03 / SAY HELLO</span>
                <span className="font-serif text-2xl">↗</span>
              </div>
              <div className="mt-14">
                <a href="tel:9164699448" className="font-serif text-3xl text-white transition-colors hover:text-primary">(916) 469-9448</a>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Questions, celebrations, or just deciding what to order.</p>
              </div>
              <a href="https://instagram.com/binchoyaki" target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-primary/50 pb-1 font-mono text-[10px] tracking-[0.18em] text-primary transition-colors hover:border-primary hover:text-white">
                FOLLOW ON INSTAGRAM <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-border/50 flex flex-col items-center justify-center gap-8 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-primary/5 to-transparent pointer-events-none" />
        <FadeIn direction="none" className="relative z-10 flex flex-col items-center gap-8 w-full max-w-md mx-auto text-center">
          <div className="rounded-sm bg-white/90 px-3 py-2 shadow-sm">
            <img
              src={LOGO_URL}
              alt="Binchoyaki Izakaya Dining"
              className="h-16 w-auto object-contain sm:h-20 md:h-28"
            />
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-mono text-[10px] md:text-xs uppercase tracking-widest mb-8">
            <a href="#menu" className="hover:text-primary transition-colors text-muted-foreground">Menu</a>
            <button type="button" onClick={openOrder} className="hover:text-primary transition-colors text-muted-foreground">Takeout</button>
            <button type="button" onClick={openReserve} className="hover:text-primary transition-colors text-muted-foreground">Reservations</button>
            <a href="https://instagram.com/binchoyaki" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-muted-foreground">Instagram</a>
          </div>

          <p className="font-watermark text-sm text-muted-foreground tracking-wide mt-4">
            Built by Studio 1801
          </p>
        </FadeIn>
      </footer>

      {panel && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby={`${panel}-title`}>
          <button type="button" aria-label="Close" onClick={closePanel} className="absolute inset-0 cursor-default" />
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#1a1816] p-6 text-foreground shadow-2xl sm:p-10"
          >
            <button type="button" aria-label="Close dialog" onClick={closePanel} className="absolute right-5 top-4 font-mono text-2xl leading-none text-muted-foreground hover:text-white">
              ×
            </button>

            {panel === 'reserve' && reservationStep === 'details' && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setReservationStep('confirmed');
                }}
                className="pr-8"
              >
                <p className="font-mono text-[10px] tracking-[0.28em] text-primary">RESERVATIONS / BINCHOYAKI</p>
                <h2 id="reserve-title" className="mt-4 font-serif text-4xl font-bold uppercase leading-none sm:text-6xl">Reserve your seat.</h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">Choose your preferred time, then leave your details. This is an in-house reservation flow demo and does not place a live booking.</p>

                <div className="mt-9 grid gap-5 sm:grid-cols-3">
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">DATE</span>
                    <select value={reservation.date} onChange={(event) => setReservation({ ...reservation, date: event.target.value })} className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-primary">
                      <option>Friday, September 12</option>
                      <option>Saturday, September 13</option>
                      <option>Tuesday, September 16</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">TIME</span>
                    <select value={reservation.time} onChange={(event) => setReservation({ ...reservation, time: event.target.value })} className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-primary">
                      <option>5:30 PM</option>
                      <option>6:15 PM</option>
                      <option>7:00 PM</option>
                      <option>7:45 PM</option>
                      <option>8:30 PM</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">PARTY</span>
                    <select value={reservation.party} onChange={(event) => setReservation({ ...reservation, party: event.target.value })} className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-primary">
                      <option>2 guests</option>
                      <option>3 guests</option>
                      <option>4 guests</option>
                      <option>5 guests</option>
                      <option>6 guests</option>
                    </select>
                  </label>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">YOUR NAME</span>
                    <input required name="name" autoComplete="name" placeholder="Name" className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-muted-foreground focus:border-primary" />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">MOBILE</span>
                    <input required name="phone" autoComplete="tel" inputMode="tel" placeholder="(916) 000-0000" className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-muted-foreground focus:border-primary" />
                  </label>
                </div>

                <button type="submit" className="mt-10 w-full bg-primary px-6 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-background">REQUEST RESERVATION</button>
              </form>
            )}

            {panel === 'reserve' && reservationStep === 'confirmed' && (
              <div className="py-10 text-center sm:py-16">
                <p className="font-mono text-[10px] tracking-[0.28em] text-primary">REQUEST RECEIVED</p>
                <h2 id="reserve-title" className="mt-5 font-serif text-4xl font-bold uppercase leading-none sm:text-6xl">You are on the list.</h2>
                <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">Your request for {reservation.party} on {reservation.date} at {reservation.time} is ready for confirmation. A live version would send this to the host team.</p>
                <button type="button" onClick={closePanel} className="mt-10 border border-white/30 px-7 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary hover:text-primary">BACK TO BINCHOYAKI</button>
              </div>
            )}

            {panel === 'order' && orderStep === 'menu' && (
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-primary">TAKEOUT / BINCHOYAKI</p>
                <h2 id="order-title" className="mt-4 font-serif text-4xl font-bold uppercase leading-none sm:text-6xl">Order from the fire.</h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">A compact in-house ordering flow, built for pickup. Items and pricing are representative for this demo.</p>

                <div className="mt-8 space-y-8">
                  {orderCategories.map((category) => (
                    <section key={category}>
                      <div className="mb-3 flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-[0.22em] text-primary">{category}</span>
                        <span className="h-px flex-1 bg-white/10" />
                      </div>
                      <div className="divide-y divide-white/10 border-y border-white/10">
                        {orderMenu.filter((item) => item.category === category).map((item) => {
                          const quantity = order[item.id] ?? 0;
                          return (
                            <div key={item.id} className="flex gap-4 py-5">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-3">
                                  <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                                  <span className="font-mono text-xs text-primary">${item.price.toFixed(2)}</span>
                                </div>
                                <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                              </div>
                              <div className="flex w-[76px] shrink-0 self-center justify-end">
                                {quantity === 0 ? (
                                  <button type="button" onClick={() => changeOrderQuantity(item.id, 1)} className="h-9 w-[76px] border border-white/30 px-3 font-mono text-[10px] tracking-[0.16em] text-white transition-colors hover:border-primary hover:text-primary">ADD</button>
                                ) : (
                                  <div className="flex h-9 w-[76px] border border-white/30 font-mono text-xs">
                                    <button type="button" aria-label={`Remove ${item.name}`} onClick={() => changeOrderQuantity(item.id, -1)} className="w-[25px] text-muted-foreground hover:text-primary">−</button>
                                    <span className="grid flex-1 place-items-center text-white">{quantity}</span>
                                    <button type="button" aria-label={`Add ${item.name}`} onClick={() => changeOrderQuantity(item.id, 1)} className="w-[25px] text-muted-foreground hover:text-primary">+</button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-b border-white/20 pb-5">
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">{orderCount} ITEM{orderCount === 1 ? '' : 'S'}</span>
                  <strong className="font-serif text-2xl">${orderTotal.toFixed(2)}</strong>
                </div>
                <button type="button" disabled={!orderCount} onClick={() => setOrderStep('details')} className="mt-6 w-full bg-primary px-6 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-background disabled:cursor-not-allowed disabled:opacity-30">CONTINUE TO PICKUP</button>
              </div>
            )}

            {panel === 'order' && orderStep === 'details' && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setOrderStep('confirmed');
                }}
                className="pr-8"
              >
                <p className="font-mono text-[10px] tracking-[0.28em] text-primary">PICKUP DETAILS</p>
                <h2 id="order-title" className="mt-4 font-serif text-4xl font-bold uppercase leading-none sm:text-6xl">Almost there.</h2>
                <div className="mt-9 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">YOUR NAME</span>
                    <input required name="name" autoComplete="name" placeholder="Name" className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-muted-foreground focus:border-primary" />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">MOBILE</span>
                    <input required name="phone" autoComplete="tel" inputMode="tel" placeholder="(916) 000-0000" className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-muted-foreground focus:border-primary" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">PICKUP TIME</span>
                    <select className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-primary">
                      <option>Ready in 45 - 60 minutes</option>
                      <option>Pick up at 6:15 PM</option>
                      <option>Pick up at 6:45 PM</option>
                      <option>Pick up at 7:15 PM</option>
                    </select>
                  </label>
                </div>
                <div className="mt-9 flex items-center justify-between border-y border-white/10 py-5">
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">{orderCount} ITEMS</span>
                  <strong className="font-serif text-2xl">${orderTotal.toFixed(2)}</strong>
                </div>
                <button type="submit" className="mt-8 w-full bg-primary px-6 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-background">PLACE DEMO ORDER</button>
                <button type="button" onClick={() => setOrderStep('menu')} className="mt-4 w-full py-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground hover:text-white">BACK TO MENU</button>
              </form>
            )}

            {panel === 'order' && orderStep === 'confirmed' && (
              <div className="py-10 text-center sm:py-16">
                <p className="font-mono text-[10px] tracking-[0.28em] text-primary">ORDER RECEIVED</p>
                <h2 id="order-title" className="mt-5 font-serif text-4xl font-bold uppercase leading-none sm:text-6xl">Fire it up.</h2>
                <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">Your demo order of {orderCount} item{orderCount === 1 ? '' : 's'} totaling ${orderTotal.toFixed(2)} is queued for pickup. A live version would now take payment and send the ticket to the kitchen.</p>
                <button type="button" onClick={closePanel} className="mt-10 border border-white/30 px-7 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary hover:text-primary">BACK TO BINCHOYAKI</button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
