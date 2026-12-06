import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';
import LOGO_LIGHT from '@assets/binchoyaki/logo-light.png';
import LOGO_INK from '@assets/binchoyaki/logo-color.png';

export const ext = { target: '_blank', rel: 'noreferrer' } as const;
export const NewTab = () => <span className="sr-only"> (opens in new tab)</span>;

const pages = [
  { href: '/menu', jp: 'お品書き', en: 'Menu' },
  { href: '/story', jp: '物語', en: 'Our Story' },
  { href: '/catering', jp: '仕出し', en: 'Catering' },
];

/** Pill links. Shu (seal red) fill is reserved for the main action. */
export function PillButton({ href, children, external = false, tone = 'ember' }: { href: string; children: ReactNode; external?: boolean; tone?: 'ember' | 'outline-light' | 'outline-dark' }) {
  const styles = {
    ember: 'bg-ember text-black hover:bg-[#f0703f]',
    'outline-light': 'border border-white/50 text-white hover:border-white',
    'outline-dark': 'border border-sumi/40 text-sumi hover:border-sumi',
  }[tone];
  return (
    <a href={href} {...(external ? ext : {})} className={`inline-flex items-center justify-center rounded-sm px-6 py-3 text-sm tracking-[0.04em] transition-colors ${styles}`}>
      {children}
      {external && <NewTab />}
    </a>
  );
}

/** Small section label (English only). */
export function TateLabel({ en, light = false, className = '' }: { jp?: string; en: string; light?: boolean; className?: string }) {
  return <p className={`label ${light ? 'text-white/75' : 'text-ash'} ${className}`}>{en}</p>;
}

/**
 * Header on paper, like a printed booklet: place name down the left edge,
 * logo centred, vertical page names on the right.
 */
export function SiteNav() {
  const [location] = useLocation();
  return (
    <>
      <a href="#main" className="skip-link">SKIP TO CONTENT</a>
      <header className={location === '/' ? 'doorway-nav' : 'absolute inset-x-0 top-0 z-40 bg-gradient-to-b from-black/70 to-transparent px-5 pb-12 pt-5 text-white md:px-10 md:pt-6'}>
        <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <a href={`${BASE}/`} aria-label="Binchoyaki home" className="shrink-0">
            <img src={location === '/' ? LOGO_INK : LOGO_LIGHT} alt="" className="h-12 w-auto md:h-14" />
          </a>
          <ul className="order-3 flex w-full gap-6 text-[15px] md:order-2 md:w-auto md:gap-9">
            {pages.map((page) => {
              const current = location === page.href;
              return (
                <li key={page.href}>
                  <a href={`${BASE}${page.href}`} aria-current={current ? 'page' : undefined} className={`border-b pb-1 transition-colors ${current ? 'border-white' : 'border-transparent hover:border-white/50'}`}>{page.en}</a>
                </li>
              );
            })}
          </ul>
          <div className="order-2 flex items-center gap-5 md:order-3">
            <a href={LINKS.order} {...ext} className="hidden text-[15px] underline-offset-4 hover:underline sm:inline">Order online<NewTab /></a>
            <PillButton href={LINKS.reserve} external>Reserve</PillButton>
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  const link = 'transition-colors hover:text-white';
  return (
    <footer className="bg-[#0c0a09] px-5 pb-10 pt-20 text-ash md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <img src={LOGO_LIGHT} alt="Binchoyaki Izakaya Dining" className="h-20 w-auto" />
        <p className="mt-8 text-[15px] leading-relaxed">
          {CONTACT.street}, {CONTACT.city}<br />
          <a href={CONTACT.phoneHref} className={link}>{CONTACT.phone}</a>{' · '}
          <a href={`mailto:${CONTACT.email}`} className={link}>{CONTACT.email}</a>
        </p>
        <dl className="mt-8 grid gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
          {HOURS.map((day) => (
            <div key={day.days}>
              <dt className="text-white">{day.days}</dt>
              {day.lines.map((line) => <dd key={line.label}>{line.label} {line.time}</dd>)}
            </div>
          ))}
        </dl>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] text-white">
          <li><a href={`${BASE}/menu`} className="hover:underline underline-offset-4">Menu</a></li>
          <li><a href={`${BASE}/story`} className="hover:underline underline-offset-4">Our Story</a></li>
          <li><a href={`${BASE}/catering`} className="hover:underline underline-offset-4">Catering</a></li>
          <li><a href={LINKS.order} {...ext} className="hover:underline underline-offset-4">Order online<NewTab /></a></li>
          <li><a href={LINKS.reserve} {...ext} className="hover:underline underline-offset-4">Reservations<NewTab /></a></li>
          <li><a href={LINKS.giftCardBuy} {...ext} className="hover:underline underline-offset-4">Gift cards<NewTab /></a></li>
        </ul>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <li><a href={LINKS.rewards} {...ext} className={link}>Join Bincho Bucks<NewTab /></a></li>
          <li><a href={LINKS.emailSignup} {...ext} className={link}>Email list<NewTab /></a></li>
          <li><a href={LINKS.instagram} {...ext} className={link}>Instagram<NewTab /></a></li>
        </ul>
      </div>
      <div className="mt-16 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-xs md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Takehara Concepts INC. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href={`${BASE}/privacy`} className={link}>Privacy</a>
          <a href={`${BASE}/terms`} className={link}>Terms</a>
          <a href={`${BASE}/accessibility`} className={link}>Accessibility</a>
          <span>Built by Studio 1801</span>
        </div>
      </div>
    </footer>
  );
}

/** Page wrapper: header, main landmark, footer. Paper is the base surface. */
export function SitePage({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = title;
    document.documentElement.classList.add('dark');
    window.scrollTo(0, 0);
  }, [title]);
  return (
    <div className="min-h-screen bg-sumi text-[#efe9e1]">
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

/** Inner page header: full-bleed photo, title over a charcoal fade. */
export function PageHero({ image, alt, title, intro, en, position = 'center' }: { image: string; alt: string; title: ReactNode; intro?: ReactNode; en: string; position?: string }) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden px-5 pb-14 pt-40 md:px-10 md:pb-20">
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-sumi via-sumi/55 to-sumi/25" />
      <div className="relative z-10 max-w-4xl">
        <TateLabel en={en} light />
        <h1 className="display mt-5 text-[clamp(2.75rem,6.5vw,6rem)] text-white">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</div>}
      </div>
    </section>
  );
}
