import { useEffect } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { BASE, LINKS } from '@/lib/site';

import HERO_URL from '@assets/binchoyaki/photos/open-kitchen-counter.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import SKEWERS_URL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';
import TOKIKO_URL from '@assets/binchoyaki/dining.jpg';
import KOI_URL from '@assets/binchoyaki/photos/dining-room-koi-mural.jpg';
import SAKE_URL from '@assets/binchoyaki/photos/rihaku-nigori-sake.jpg';
import SPREAD_URL from '@assets/binchoyaki/photos/table-spread-overhead.jpg';

function Eyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 text-primary">
      <span className="h-px w-10 bg-primary" />
      <span className="font-mono text-[10px] tracking-[0.28em]">{children}</span>
    </div>
  );
}

const h2 = 'font-serif text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white sm:text-6xl md:text-7xl';

export default function Story() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.title = 'Our Story | Binchoyaki Sacramento';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main">
        {/* Hero */}
        <section className="relative flex min-h-[88dvh] items-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-24 lg:px-24">
          <img src={HERO_URL} alt="The open kitchen counter at Binchoyaki" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <FadeIn>
              <Eyebrow>OUR STORY / SACRAMENTO</Eyebrow>
              <h1 className="mt-8 font-serif text-[13vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white sm:text-8xl md:text-[8.5rem]">
                Fire, craft, <br /><span className="text-primary italic">and a seat.</span>
              </h1>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-foreground/85">
                Binchoyaki started with a simple idea: bring the Japanese art of charcoal grilling to Sacramento and build a place where everyone feels welcome around the fire.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* The charcoal */}
        <section className="px-6 py-24 md:px-12 md:py-36 lg:px-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-16">
            <FadeIn className="md:col-span-5">
              <Eyebrow>01 / THE CHARCOAL</Eyebrow>
              <h2 className={`mt-8 ${h2}`}>The charcoal <br /><span className="text-primary italic">that started it all.</span></h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                Binchotan is a dense white charcoal imported from Japan that burns upward of 1,000 degrees, giving every skewer a flavor that is genuinely hard to put into words.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="grid grid-cols-5 gap-4 md:col-span-7">
              <img src={GRILL_URL} alt="Skewers cooking over binchotan charcoal" loading="lazy" className="col-span-3 aspect-[3/4] w-full object-cover saturate-[1.1]" />
              <img src={SKEWERS_URL} alt="Grilled chicken, stuffed shiitake, and shishito peppers" loading="lazy" className="col-span-2 mt-16 aspect-[3/4] w-full object-cover saturate-[1.1]" />
            </FadeIn>
          </div>
        </section>

        {/* Craig */}
        <section className="border-y border-white/10 bg-card px-6 py-24 md:px-12 md:py-36 lg:px-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-16">
            <FadeIn className="md:col-span-6">
              <img src={CRAIG_URL} alt="Chef Craig Takehara" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </FadeIn>
            <FadeIn delay={0.1} className="md:col-span-6">
              <Eyebrow>02 / CHEF AND CO-OWNER</Eyebrow>
              <h2 className={`mt-8 ${h2}`}>Craig’s road <br /><span className="text-primary italic">to Sacramento.</span></h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                Chef and co-owner Craig Takehara trained at Le Cordon Bleu, worked across a range of kitchens, and studied sumiyaki in Japan. His efforts earned a James Beard Award semifinalist nod for Best Chef: California.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Tokiko */}
        <section className="px-6 py-24 md:px-12 md:py-36 lg:px-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-16">
            <FadeIn className="order-2 md:order-1 md:col-span-6">
              <Eyebrow>03 / CO-OWNER AND GM</Eyebrow>
              <h2 className={`mt-8 ${h2}`}>Tokiko’s side <br /><span className="text-primary italic">of the kitchen.</span></h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                Co-owner and GM Tokiko Sawada is a Le Cordon Bleu graduate with 14 years spanning sous chef, pastry chef, and management roles across Orange County, LA, and beyond. She is the reason the whole operation runs as smoothly as it does.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="order-1 md:order-2 md:col-span-6">
              <img src={TOKIKO_URL} alt="Tokiko Sawada at work in the Binchoyaki kitchen" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </FadeIn>
          </div>
        </section>

        {/* A good night out */}
        <section className="relative overflow-hidden">
          <div className="grid md:grid-cols-12">
            <div className="relative min-h-[60svh] md:col-span-8">
              <img src={KOI_URL} alt="The Binchoyaki dining room with its koi mural" loading="lazy" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
            </div>
            <div className="flex flex-col justify-center gap-10 bg-card px-6 py-20 md:col-span-4 md:px-12">
              <FadeIn>
                <Eyebrow>04 / A GOOD NIGHT OUT</Eyebrow>
                <p className="mt-8 font-serif text-3xl leading-snug text-white md:text-4xl">Share small plates, order at your own pace, and linger over drinks.</p>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">That is the izakaya spirit we want you to feel every time you walk through the door.</p>
              </FadeIn>
              <img src={SAKE_URL} alt="Rihaku nigori sake" loading="lazy" className="aspect-[4/3] w-full object-cover saturate-[1.1]" />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative flex min-h-[60svh] items-center overflow-hidden px-6 py-24 md:px-12 lg:px-24">
          <img src={SPREAD_URL} alt="A table of skewers, salad, noodles, and small plates" loading="lazy" className="absolute inset-0 h-full w-full object-cover saturate-[1.1]" />
          <div className="absolute inset-0 bg-background/75" />
          <FadeIn className="relative z-10 mx-auto w-full max-w-6xl">
            <h2 className={h2}>Pull up <br /><span className="text-primary italic">a chair.</span></h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={LINKS.reserve} target="_blank" rel="noreferrer" className="bg-primary px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
                RESERVE A TABLE <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span>
              </a>
              <a href={`${BASE}/menu`} className="border border-white/40 px-7 py-4 text-center font-mono text-xs tracking-[0.2em] text-white transition-colors hover:border-primary">
                OPEN THE MENU
              </a>
            </div>
          </FadeIn>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
