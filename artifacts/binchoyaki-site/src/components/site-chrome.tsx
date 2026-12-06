import { FadeIn } from '@/components/fade-in';
import { BASE, CONTACT, LINKS } from '@/lib/site';
import LOGO_URL from '@assets/binchoyaki/logo-light.png';

const ext = { target: '_blank', rel: 'noreferrer' } as const;

export function SiteNav() {
  return (
    <>
    <a href="#main" className="skip-link">SKIP TO CONTENT</a>
    <nav aria-label="Main" className="fixed top-0 w-full z-40 px-6 py-6 md:px-12 flex flex-col md:flex-row items-center justify-between text-white gap-4">
      <a href={`${BASE}/`} aria-label="Binchoyaki home" className="shrink-0">
        <img src={LOGO_URL} alt="" className="h-10 w-auto object-contain md:h-12" />
      </a>
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 font-mono text-[10px] md:text-xs tracking-widest">
        <a href={`${BASE}/menu`} className="hover:text-primary transition-colors">Menu</a>
        <a href={`${BASE}/story`} className="hover:text-primary transition-colors">Our Story</a>
        <a href={`${BASE}/catering`} className="hover:text-primary transition-colors">Catering</a>
        <a href={LINKS.order} {...ext} className="hover:text-primary transition-colors">Order Online<span className="sr-only"> (opens in new tab)</span></a>
        <a href={LINKS.reserve} {...ext} className="hover:text-primary transition-colors">Reserve<span className="sr-only"> (opens in new tab)</span></a>
      </div>
    </nav>
    </>
  );
}

export function SiteFooter() {
  const link = 'hover:text-primary transition-colors text-muted-foreground';
  return (
    <footer className="py-24 px-6 border-t border-border/50 flex flex-col items-center justify-center gap-8 bg-card relative overflow-hidden">
      <FadeIn direction="none" className="relative z-10 flex flex-col items-center gap-8 w-full max-w-2xl mx-auto text-center">
        <img src={LOGO_URL} alt="Binchoyaki Izakaya Dining" className="h-16 w-auto object-contain sm:h-20 md:h-28" />

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-mono text-[10px] md:text-xs tracking-widest">
          <a href={`${BASE}/menu`} className={link}>Menu</a>
          <a href={`${BASE}/story`} className={link}>Our Story</a>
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

        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Takehara Concepts INC. All rights reserved.</p>
        <p className="font-watermark text-sm text-muted-foreground tracking-wide mt-2">Built by Studio 1801</p>
      </FadeIn>
    </footer>
  );
}
