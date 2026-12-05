import { FadeIn } from '@/components/fade-in';
import { PageHero, PillButton, SitePage, TateLabel } from '@/components/site-chrome';
import { BASE, LINKS } from '@/lib/site';

import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import SKEWERS_URL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';
import TOKIKO_URL from '@assets/binchoyaki/dining.jpg';
import SPREAD_URL from '@assets/binchoyaki/photos/table-spread-overhead.jpg';

export default function Story() {
  return (
    <SitePage title="Our Story | Binchoyaki Sacramento">
      <PageHero
        jp="物語" en="Our story" brush="火と技"
        image={GRILL_URL}
        alt="Skewers cooking over binchotan charcoal"
        title="Fire, craft, and a seat at the table."
        intro="Binchoyaki started with a simple idea: bring the Japanese art of charcoal grilling to Sacramento and build a place where everyone feels welcome around the fire."
      />

      {/* The charcoal: paper meets indigo */}
      <section className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-1/2 bg-sumi md:left-[55%] md:top-0" />
        <div className="relative grid gap-10 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <FadeIn className="md:col-span-5">
            <TateLabel jp="備長炭" en="Binchotan" />
            <h2 className="display-md mt-8 text-[clamp(2rem,3.6vw,3.25rem)]">The charcoal that started it all.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">Binchotan is a dense white charcoal imported from Japan that burns upward of 1,000 degrees, giving every skewer a flavor that is genuinely hard to put into words.</p>
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-5 md:col-start-7">
            <img src={SKEWERS_URL} alt="Grilled chicken, stuffed shiitake, and shishito peppers" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
        </div>
      </section>

      {/* Craig on indigo: portrait left, words right */}
      <section className="bg-sumi px-5 py-24 text-white md:px-10 md:py-32">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-4 md:col-start-2">
            <img src={CRAIG_URL} alt="Chef Craig Takehara" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
          <FadeIn delay={0.1} className="md:col-span-5 md:col-start-7">
            <TateLabel jp="料理長" en="Chef and co-owner" light />
            <h2 className="display-md mt-8 text-[clamp(2rem,3.6vw,3.25rem)]">Craig’s road to Sacramento.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ash">Chef and co-owner Craig Takehara trained at Le Cordon Bleu, worked across a range of kitchens, and studied sumiyaki in Japan. His efforts earned a James Beard Award semifinalist nod for Best Chef: California.</p>
          </FadeIn>
        </div>
      </section>

      {/* Tokiko on paper: inverted */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <FadeIn className="order-2 md:order-1 md:col-span-5 md:col-start-2">
            <TateLabel jp="女将" en="Co-owner and GM" />
            <h2 className="display-md mt-8 text-[clamp(2rem,3.6vw,3.25rem)]">Tokiko’s side of the kitchen.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">Co-owner and GM Tokiko Sawada is a Le Cordon Bleu graduate with 14 years spanning sous chef, pastry chef, and management roles across Orange County, LA, and beyond. She is the reason the whole operation runs as smoothly as it does.</p>
          </FadeIn>
          <FadeIn delay={0.1} className="order-1 md:order-2 md:col-span-4 md:col-start-8">
            <img src={TOKIKO_URL} alt="Tokiko Sawada in the Binchoyaki kitchen" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
        </div>
      </section>

      {/* A good night out: full bleed with brush */}
      <section className="relative flex min-h-[85svh] items-center justify-center overflow-hidden px-5 py-28 text-center md:px-10">
        <img src={SPREAD_URL} alt="A table of skewers, salad, noodles, and small plates" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-sumi/75" />
        <FadeIn className="relative z-10 max-w-3xl text-white">
          <span lang="ja" aria-hidden="true" className="brush block text-[clamp(3rem,6vw,5rem)]">一期一会</span>
          <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-white/80">How we think about a good night out</p>
          <p className="display-md mt-5 text-[clamp(1.75rem,3.2vw,2.75rem)]">Share small plates, order at your own pace, and linger over drinks. That is the izakaya spirit we want you to feel every time you walk through the door.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <PillButton href={LINKS.reserve} external>Reserve a table</PillButton>
            <PillButton href={`${BASE}/menu`} tone="outline-light">Open the menu</PillButton>
          </div>
        </FadeIn>
      </section>

    </SitePage>
  );
}
