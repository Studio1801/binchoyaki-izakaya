import { FadeIn } from '@/components/fade-in';
import { useLocation } from 'wouter';
import { useEffect, useState } from 'react';
import { BASE, CONTACT, LINKS } from '@/lib/site';
import LOGO_URL from '@assets/binchoyaki/logo-crisp-light.svg';
import { pic } from '@/lib/img';
import { useLiveValue } from '@/lib/boot';

const ext = { target: '_blank', rel: 'noreferrer' } as const;

const NAV = [
  { href: '/menu', label: 'Menu' },
  { href: '/story', label: 'Our Story' },
  { href: '/catering', label: 'Catering' },
];

function NavLinks() {
  const [location] = useLocation();
  const here = (href: string) => location === href || (href === '/story' && (location === '/people' || location === '/grill'));
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-widest md:gap-7 md:text-xs">
      {NAV.map((n) => (
        <a key={n.href} href={`${BASE}${n.href}`} aria-current={here(n.href) ? 'page' : undefined}
          className={`border-b pb-1 transition-colors ${here(n.href) ? 'border-primary text-white' : 'border-transparent hover:border-primary'}`}>{n.label}</a>
      ))}
      <a href={LINKS.reserve} {...ext} className="bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-white hover:text-background">Reserve<span className="sr-only"> (opens in new tab)</span></a>
    </div>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
    <a href="#main" className="skip-link">SKIP TO CONTENT</a>
    <nav aria-label="Main" className={`fixed top-0 w-full z-40 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between text-white gap-4 transition-[background-color,padding] duration-300 ${scrolled ? 'bg-[#141110]/95 py-3 backdrop-blur border-b border-white/10' : 'py-6 nav-shade'}`}>
      <a href={`${BASE}/`} aria-label="Binchoyaki home" className="shrink-0">
        <img {...pic(LOGO_URL)} alt="" className="h-10 w-auto object-contain md:h-12" />
      </a>
      <NavLinks />
    </nav>
    </>
  );
}

export function SiteFooter() {
  const year = useLiveValue(() => new Date().getFullYear(), __BUILD_YEAR__);
  const link = 'hover:text-primary transition-colors text-muted-foreground';
  return (
    <footer className="py-24 px-6 border-t border-border/50 flex flex-col items-center justify-center gap-8 bg-card relative overflow-hidden">
      <FadeIn direction="none" className="relative z-10 flex flex-col items-center gap-8 w-full max-w-2xl mx-auto text-center">
        <img {...pic(LOGO_URL)} alt="Binchoyaki Izakaya Dining" className="h-16 w-auto object-contain sm:h-20 md:h-28" />

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-mono text-[10px] md:text-xs tracking-widest">
          <a href={`${BASE}/menu`} className={link}>Menu</a>
          <a href={`${BASE}/story`} className={link}>Our Story</a>
          <a href={`${BASE}/grill`} className={link}>The Grill</a>
          <a href={`${BASE}/visit`} className={link}>Visit</a>
          <a href={`${BASE}/catering`} className={link}>Catering</a>
          <a href={LINKS.order} {...ext} className={link}>Order Online<span className="sr-only"> (opens in new tab)</span></a>
          <a href={LINKS.reserve} {...ext} className={link}>Reservations<span className="sr-only"> (opens in new tab)</span></a>
          <a href={LINKS.instagram} {...ext} className={link}>Instagram<span className="sr-only"> (opens in new tab)</span></a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-mono text-[10px] tracking-[0.18em] text-primary">
          <a href={LINKS.giftCardBuy} {...ext} className="hover:text-white transition-colors">BUY A GIFT CARD <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></a>
          <a href={LINKS.rewards} {...ext} className="hover:text-white transition-colors">JOIN BINCHO BUCKS <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></a>
          <a href={LINKS.emailSignup} {...ext} className="hover:text-white transition-colors">EMAIL LIST <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></a>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {CONTACT.street}, {CONTACT.city}<br />
          <a href={CONTACT.phoneHref} className="hover:text-primary">{CONTACT.phone}</a>
          {' / '}
          <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">{CONTACT.email}</a>
        </p>

        <div className="flex gap-6 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          <a href={`${BASE}/privacy`} className="hover:text-primary">PRIVACY</a>
          <a href={`${BASE}/terms`} className="hover:text-primary">TERMS</a>
          <a href={`${BASE}/accessibility`} className="hover:text-primary">ACCESSIBILITY</a>
        </div>

        <p className="text-xs text-muted-foreground">© {year} Takehara Concepts INC. All rights reserved.</p>
        <p className="font-watermark text-sm text-muted-foreground tracking-wide mt-2">Built by Studio 1801</p>
      </FadeIn>
    </footer>
  );
}
