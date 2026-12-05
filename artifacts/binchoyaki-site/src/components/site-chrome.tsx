import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';
import LOGO_URL from '@assets/binchoyaki/logo-light.png';
import MARK_URL from '@assets/binchoyaki/mark-light.png';

export const ext = { target: '_blank', rel: 'noreferrer' } as const;
export const NewTab = () => <span className="sr-only"> (opens in new tab)</span>;

const pages = [
  { href: '/menu', label: 'Menu' },
  { href: '/story', label: 'Our Story' },
  { href: '/catering', label: 'Catering' },
];

/** Pill links. Ember fill is the only use of ember on the site. */
export function PillButton({ href, children, external = false, tone = 'ember' }: { href: string; children: ReactNode; external?: boolean; tone?: 'ember' | 'outline-light' | 'outline-dark' }) {
  const styles = {
    ember: 'bg-ember text-sumi hover:bg-[#f0703f]',
    'outline-light': 'border border-white/50 text-white hover:border-white',
    'outline-dark': 'border border-sumi/40 text-sumi hover:border-sumi',
  }[tone];
  return (
    <a href={href} {...(external ? ext : {})} className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors ${styles}`}>
      {children}
      {external && <NewTab />}
    </a>
  );
}

export function SiteNav() {
  const [location] = useLocation();
  return (
    <>
      <a href="#main" className="skip-link">SKIP TO CONTENT</a>
      <header className="absolute inset-x-0 top-0 z-40 bg-gradient-to-b from-black/55 to-transparent px-5 pb-10 pt-5 text-white md:px-10 md:pt-7 lg:pr-24">
        <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <a href={`${BASE}/`} aria-label="Binchoyaki home" className="shrink-0">
            <img src={LOGO_URL} alt="" className="h-11 w-auto md:h-14" />
          </a>
          <ul className="order-3 flex w-full gap-6 text-[15px] md:order-2 md:w-auto md:gap-9">
            {pages.map((page) => {
              const current = location === page.href;
              return (
                <li key={page.href}>
                  <a href={`${BASE}${page.href}`} aria-current={current ? 'page' : undefined} className={`border-b pb-1 transition-colors ${current ? 'border-white' : 'border-transparent hover:border-white/60'}`}>
                    {page.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="order-2 flex items-center gap-5 md:order-3">
            <a href={LINKS.giftCardBuy} {...ext} className="hidden text-[15px] underline-offset-4 hover:underline lg:inline">Gift cards<NewTab /></a>
            <a href={LINKS.order} {...ext} className="hidden text-[15px] underline-offset-4 hover:underline sm:inline">Order online<NewTab /></a>
            <PillButton href={LINKS.reserve} external>Reserve</PillButton>
          </div>
        </nav>
      </header>
    </>
  );
}

/** Signature: the chopstick sleeve. A slim black band down the right edge, like the sleeves on every Binchoyaki table. */
export function Sleeve() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-0 z-30 hidden w-14 flex-col items-center justify-between bg-[#0c0b0a] py-8 lg:flex">
      <span className="h-6 w-px bg-white/25" />
      <span className="whitespace-nowrap text-[13px] font-medium tracking-[0.42em] text-white [writing-mode:vertical-rl]">
        BINCHOYAKI<span className="text-white/45">&nbsp;&nbsp;&nbsp;IZAKAYA DINING</span>
      </span>
      <img src={MARK_URL} alt="" className="h-9 w-9" />
    </div>
  );
}

export function SiteFooter() {
  const link = 'transition-colors hover:text-white';
  return (
    <footer className="bg-[#0c0b0a] px-5 pb-10 pt-20 text-ash md:px-10">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src={LOGO_URL} alt="Binchoyaki Izakaya Dining" className="h-16 w-auto" />
          <p className="mt-8 max-w-xs text-[15px] leading-relaxed">
            {CONTACT.street}<br />{CONTACT.city}<br />
            <a href={CONTACT.phoneHref} className={link}>{CONTACT.phone}</a><br />
            <a href={`mailto:${CONTACT.email}`} className={link}>{CONTACT.email}</a>
          </p>
        </div>
        <div className="text-[15px] md:col-span-3">
          <p className="label text-white/70">Hours</p>
          <dl className="mt-5 space-y-3 leading-relaxed">
            {HOURS.map((day) => (
              <div key={day.days}>
                <dt className="text-white">{day.days}</dt>
                {day.lines.map((line) => <dd key={line.label}>{line.label} {line.time}</dd>)}
              </div>
            ))}
          </dl>
        </div>
        <div className="text-[15px] md:col-span-4">
          <p className="label text-white/70">Visit</p>
          <ul className="mt-5 space-y-2">
            <li><a href={`${BASE}/menu`} className={link}>Menu</a></li>
            <li><a href={`${BASE}/story`} className={link}>Our Story</a></li>
            <li><a href={`${BASE}/catering`} className={link}>Catering</a></li>
            <li><a href={LINKS.order} {...ext} className={link}>Order online<NewTab /></a></li>
            <li><a href={LINKS.reserve} {...ext} className={link}>Reservations<NewTab /></a></li>
            <li><a href={LINKS.giftCardBuy} {...ext} className={link}>Buy a gift card<NewTab /></a></li>
            <li><a href={LINKS.giftCardBalance} {...ext} className={link}>Gift card balance<NewTab /></a></li>
            <li><a href={LINKS.rewards} {...ext} className={link}>Join Bincho Bucks<NewTab /></a></li>
            <li><a href={LINKS.emailSignup} {...ext} className={link}>Email list<NewTab /></a></li>
            <li><a href={LINKS.instagram} {...ext} className={link}>Instagram<NewTab /></a></li>
          </ul>
        </div>
      </div>
      <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Takehara Concepts INC. All rights reserved.</p>
        <div className="flex flex-wrap gap-6">
          <a href={`${BASE}/privacy`} className={link}>Privacy</a>
          <a href={`${BASE}/terms`} className={link}>Terms</a>
          <a href={`${BASE}/accessibility`} className={link}>Accessibility</a>
          <span>Built by Studio 1801</span>
        </div>
      </div>
    </footer>
  );
}

/** Page wrapper: nav, sleeve, main landmark, footer. */
export function SitePage({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = title;
    document.documentElement.classList.add('dark');
    window.scrollTo(0, 0);
  }, [title]);
  return (
    <div className="min-h-screen bg-sumi text-[#efebe5]">
      <SiteNav />
      <Sleeve />
      <main id="main" className="lg:pr-14">{children}</main>
      <div className="lg:pr-14"><SiteFooter /></div>
    </div>
  );
}

/** Full-bleed photo header shared by inner pages. */
export function PageHero({ image, alt, title, intro, position = 'center' }: { image: string; alt: string; title: ReactNode; intro?: ReactNode; position?: string }) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden px-5 pb-12 pt-40 md:px-10 md:pb-16">
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-gradient-to-t from-sumi via-sumi/45 to-sumi/30" />
      <div className="relative z-10 max-w-5xl">
        <h1 className="display text-[clamp(3.25rem,9vw,9.5rem)] text-white">{title}</h1>
        {intro && <div className="mt-8 max-w-xl text-lg leading-relaxed text-white/85">{intro}</div>}
      </div>
    </section>
  );
}
