import { useEffect } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { CONTACT, LINKS } from '@/lib/site';
import { PRESS } from '@/lib/skewers';

import PLATTER_URL from '@assets/binchoyaki/photos/uni-ikura-noodles.jpg';
import CRAIG_URL from '@assets/binchoyaki/craig.jpg';
import { pic } from '@/lib/img';
import { isFirstSavedView } from '@/lib/boot';

export default function Press() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    // On a saved page the visitor may already be scrolling: leave them where they are.
    if (!isFirstSavedView()) window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <SiteNav />
      <main id="main">
        {/* Masthead: typographic, like the front page of a paper */}
        <section className="px-6 pb-16 pt-44 md:px-12 md:pt-52 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <FadeIn>
              <div className="flex items-center justify-between border-y border-white/25 py-3 font-mono text-[10px] tracking-[0.28em] text-muted-foreground">
                <span>PRESS AND RECOGNITION</span>
                <span className="hidden sm:inline">SACRAMENTO, CA</span>
              </div>
              <h1 className="mt-12 font-serif text-[12vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white md:text-[7.5rem]">
                James Beard <br /><span className="text-primary italic">semifinalist.</span>
              </h1>
              <p className="mt-8 max-w-2xl font-serif text-2xl leading-snug text-white/85 md:text-3xl">Chef Craig Takehara, Best Chef: California.</p>
            </FadeIn>
          </div>
        </section>

        <section className="px-6 pb-24 md:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-12">
            <FadeIn className="md:col-span-7">
              <img {...pic(PLATTER_URL)} alt="Noodles with uni and ikura" className="aspect-[16/10] w-full object-cover saturate-[1.1]" />
            </FadeIn>
            <FadeIn delay={0.1} className="md:col-span-5">
              <img {...pic(CRAIG_URL)} alt="Chef Craig Takehara" className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-full" />
            </FadeIn>
          </div>
        </section>

        {/* Clippings */}
        <section aria-label="Coverage" className="border-t border-white/10 bg-[#171412] px-6 py-24 md:px-12 md:py-32 lg:px-24">
          <ol className="mx-auto max-w-6xl">
            {PRESS.map((item, i) => (
              <li key={item.outlet} className="border-b border-white/15">
                <FadeIn delay={i * 0.05} className="grid gap-6 py-12 md:grid-cols-12 md:gap-10">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-primary md:col-span-1">0{i + 1}</p>
                  <h2 className="font-serif text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-white md:col-span-4 md:text-5xl">{item.outlet}</h2>
                  <div className="md:col-span-6 md:col-start-7">
                    <p className="font-serif text-2xl text-white">{item.title}</p>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.note}</p>
                    <a href={item.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary transition-colors hover:text-white">
                      {item.cta.toUpperCase()} <span aria-hidden="true">&nbsp;↗</span><span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-12 max-w-6xl text-sm text-muted-foreground">Media inquiries: <a href={`mailto:${CONTACT.email}`} className="text-white underline underline-offset-4">{CONTACT.email}</a></p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
