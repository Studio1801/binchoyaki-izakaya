import { FadeIn } from '@/components/fade-in';
import { PageHero, PillButton, SitePage } from '@/components/site-chrome';
import { BASE, LINKS } from '@/lib/site';

import KITCHEN_URL from '@assets/binchoyaki/photos/open-kitchen-counter.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';
import TOKIKO_URL from '@assets/binchoyaki/dining.jpg';
import SPREAD_URL from '@assets/binchoyaki/photos/table-spread-overhead.jpg';

export default function Story() {
  return (
    <SitePage title="Our Story | Binchoyaki Sacramento">
      <PageHero
        image={KITCHEN_URL}
        alt="The open kitchen counter at Binchoyaki"
        title={<>Fire, craft, and a seat at the table.</>}
        intro="Binchoyaki started with a simple idea: bring the Japanese art of charcoal grilling to Sacramento and build a place where everyone feels welcome around the fire."
      />

      {/* The charcoal: big photo left, type right, on concrete */}
      <section className="grid bg-concrete text-sumi md:grid-cols-12">
        <div className="relative min-h-[60svh] md:col-span-7">
          <img src={GRILL_URL} alt="Skewers cooking over glowing binchotan charcoal" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-10 px-5 py-20 md:col-span-5 md:px-12 md:py-28">
          <span lang="ja" className="font-[family-name:var(--font-jp)] text-7xl">備長炭</span>
          <FadeIn>
            <h2 className="display-md text-[clamp(2rem,3.6vw,3.5rem)]">The charcoal that started it all.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">Binchotan is a dense white charcoal imported from Japan that burns upward of 1,000 degrees, giving every skewer a flavor that is genuinely hard to put into words.</p>
          </FadeIn>
        </div>
      </section>

      {/* Craig: type left, portrait right */}
      <section className="px-5 py-24 md:px-10 md:py-36">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-6">
            <p className="label text-ash">Chef and co-owner</p>
            <h2 className="display mt-6 text-[clamp(3rem,7vw,7rem)] text-white">Craig’s road to Sacramento.</h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/80">Chef and co-owner Craig Takehara trained at Le Cordon Bleu, worked across a range of kitchens, and studied sumiyaki in Japan. His efforts earned a James Beard Award semifinalist nod for Best Chef: California.</p>
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-5 md:col-start-8">
            <img src={CRAIG_URL} alt="Chef Craig Takehara" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
        </div>
      </section>

      {/* Tokiko: inverted, portrait left, on concrete */}
      <section className="bg-concrete px-5 py-24 text-sumi md:px-10 md:py-36">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <img src={TOKIKO_URL} alt="Tokiko Sawada in the Binchoyaki dining room" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-6 md:col-start-7">
            <p className="label text-slate">Co-owner and general manager</p>
            <h2 className="display mt-6 text-[clamp(3rem,7vw,7rem)]">Tokiko’s side of the kitchen.</h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-slate">Co-owner and GM Tokiko Sawada is a Le Cordon Bleu graduate with 14 years spanning sous chef, pastry chef, and management roles across Orange County, LA, and beyond. She is the reason the whole operation runs as smoothly as it does.</p>
          </FadeIn>
        </div>
      </section>

      {/* A good night out: edge to edge photo, centred statement */}
      <section className="relative flex min-h-[90svh] items-center justify-center overflow-hidden px-5 py-28 text-center md:px-10">
        <img src={SPREAD_URL} alt="A table of skewers, salad, noodles, and small plates" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-sumi/70" />
        <FadeIn className="relative z-10 max-w-3xl">
          <p className="label text-white/75">How we think about a good night out</p>
          <p className="display-md mt-6 text-[clamp(2rem,4.2vw,3.75rem)] text-white">Share small plates, order at your own pace, and linger over drinks. That is the izakaya spirit we want you to feel every time you walk through the door.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <PillButton href={LINKS.reserve} external>Reserve a table</PillButton>
            <PillButton href={`${BASE}/menu`} tone="outline-light">See the menu</PillButton>
          </div>
        </FadeIn>
      </section>
    </SitePage>
  );
}
