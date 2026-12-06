import { useEffect } from 'react';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { BASE } from '@/lib/site';

export default function NotFound() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.title = 'Page not found | Binchoyaki';
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main" className="flex min-h-[80dvh] flex-col justify-end px-6 pb-20 pt-40 md:px-12 lg:px-24">
        <span className="font-mono text-[10px] tracking-[0.28em] text-primary">404 / PAGE NOT FOUND</span>
        <h1 className="mt-8 font-serif text-[18vw] font-semibold uppercase leading-[0.8] tracking-[-0.06em] md:text-[10rem]">
          The grill <br />
          <span className="text-primary italic">is elsewhere.</span>
        </h1>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
          This page doesn’t exist. Head back to the homepage for the menu, hours, and reservations.
        </p>
        <a href={`${BASE}/`} className="mt-8 inline-flex w-fit border-b border-primary/60 pb-1 font-mono text-[10px] tracking-[0.2em] text-primary hover:text-white">
          BACK TO BINCHOYAKI
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
