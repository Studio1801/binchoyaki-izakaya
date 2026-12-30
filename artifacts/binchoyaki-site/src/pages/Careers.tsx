import { useEffect } from 'react';
import { FadeIn } from '@/components/fade-in';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { CONTACT, LINKS } from '@/lib/site';

import COUNTER_URL from '@assets/binchoyaki/photos/open-kitchen-counter.jpg';
import TEAPOT_URL from '@assets/binchoyaki/photos/teapot.jpg';
import { pic } from '@/lib/img';
import { isFirstSavedView } from '@/lib/boot';

const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Job application')}&body=${encodeURIComponent('Name:\nPhone:\nRole I am interested in:\nA few sentences about me:\n\n(Please attach your resume as a PDF.)')}`;

export default function Careers() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    // On a saved page the visitor may already be scrolling: leave them where they are.
    if (!isFirstSavedView()) window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main">
        {/* Hero: words over a narrow photo band */}
        <section className="px-6 pb-16 pt-44 md:px-12 md:pt-52 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <FadeIn>
              <div className="flex items-center gap-3 text-primary"><span className="h-px w-10 bg-primary" /><span className="font-mono text-[10px] tracking-[0.28em]">WE’RE HIRING / SACRAMENTO</span></div>
              <h1 className="mt-8 font-serif text-[13vw] font-semibold uppercase leading-[0.84] tracking-[-0.06em] text-white md:text-[8rem]">Join the <span className="text-primary italic">crew.</span></h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/85">Join a growing team with a love for food.</p>
            </FadeIn>
          </div>
        </section>
        <div className="relative h-[42svh] min-h-[280px] overflow-hidden">
          <img {...pic(COUNTER_URL)} alt="The open kitchen counter at Binchoyaki" className="absolute inset-0 h-full w-full object-cover object-[50%_45%] saturate-[1.1]" />
        </div>

        {/* How to apply */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12">
            <FadeIn className="md:col-span-6">
              <h2 className="font-serif text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.05em] text-white">Apply <span className="text-primary italic">today.</span></h2>
              <ol className="mt-10 space-y-6">
                {[
                  'Email us your resume as a PDF.',
                  'Add a few sentences about yourself, and the role you are after.',
                  'Include your full name and phone number so we can reach you.',
                ].map((step, i) => (
                  <li key={step} className="flex gap-5 border-t border-white/15 pt-5">
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    <span className="text-lg text-white/90">{step}</span>
                  </li>
                ))}
              </ol>
              <a href={mailto} className="mt-10 inline-flex bg-primary px-7 py-4 font-mono text-xs tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white hover:text-background">
                EMAIL YOUR APPLICATION
              </a>
              <p className="mt-4 text-sm text-muted-foreground">Or drop by and say hello: 2226 10th St, Sacramento. {CONTACT.phone}</p>
            </FadeIn>
            <FadeIn delay={0.1} className="md:col-span-5 md:col-start-8">
              <img {...pic(TEAPOT_URL)} alt="A teapot on the Binchoyaki counter" loading="lazy" className="aspect-[4/5] w-full object-cover saturate-[1.1]" />
            </FadeIn>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
