import { FadeIn } from '@/components/fade-in';
import { NewTab, PillButton, SitePage, TateLabel, ext } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';

import COUNTER_URL from '@assets/binchoyaki/photos/open-kitchen-counter.jpg';
import STOREFRONT_URL from '@assets/binchoyaki/photos/storefront-night.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import KOI_URL from '@assets/binchoyaki/photos/dining-room-koi-mural.jpg';

const favourites = [
  { name: 'Blistered Peppers', note: 'Shishito, garlic soy, bonito flakes', price: '16' },
  { name: 'Beeru Ebi Tacos', note: 'Beer battered shrimp, kimchee aioli', price: '15' },
  { name: 'Tori Karapon', note: 'Japanese fried chicken, ponzu, grain mustard', price: '21' },
  { name: 'Chicken Skin Fried Rice', note: 'Crispy skin, scallions, white truffle oil', price: '24' },
];

export default function Home() {
  return (
    <SitePage title="Binchoyaki Izakaya Dining | Sacramento">
      {/* 1. Wide counter photo, headline below */}
      <section aria-labelledby="hero-title">
        <div className="relative h-[72svh] min-h-[420px] overflow-hidden">
          <img src={COUNTER_URL} alt="The open kitchen counter at Binchoyaki" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="px-5 py-16 md:px-10 md:py-24">
                    <FadeIn className="max-w-4xl">
            <h1 id="hero-title" className="display text-[clamp(3rem,7vw,6.5rem)]">The grill is the heartbeat.</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-slate">Japanese soul food in the heart of Sacramento. Sumiyaki grilling over imported binchotan charcoal.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillButton href={LINKS.reserve} external>Reserve a table</PillButton>
              <PillButton href={LINKS.order} external tone="outline-dark">Order online</PillButton>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. The charcoal: photo left, words right */}
      <section className="grid bg-sumi text-white md:grid-cols-2">
        <img src={GRILL_URL} alt="Skewers cooking over binchotan charcoal" loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
        <FadeIn className="flex flex-col justify-center px-5 py-20 md:px-14">
          <TateLabel en="The charcoal" light />
          <h2 className="display-md mt-5 text-[clamp(2rem,3.6vw,3.25rem)]">The charcoal that started it all.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">Binchotan is a dense white charcoal imported from Japan that burns upward of 1,000 degrees, giving every skewer a flavor that is genuinely hard to put into words.</p>
          <a href={`${BASE}/story`} className="mt-8 inline-block text-[15px] text-white underline underline-offset-4">Read our story</a>
        </FadeIn>
      </section>

      {/* 3. Menu: list left, photo right, on paper */}
      <section className="grid gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <FadeIn className="md:col-span-6">
          <TateLabel en="Menu" />
          <h2 className="display-md mt-5 text-[clamp(2rem,3.6vw,3.25rem)]">Share a few plates. Order at your own pace.</h2>
          <ul className="mt-10 border-t border-sumi/15">
            {favourites.map((item) => (
              <li key={item.name} className="flex items-baseline gap-3 border-b border-sumi/15 py-4">
                <span className="flex-1">
                  <span className="block text-lg">{item.name}</span>
                  <span className="block text-sm text-slate">{item.note}</span>
                </span>
                <span className="text-lg">{item.price}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillButton href={`${BASE}/menu`} tone="outline-dark">Open the menu</PillButton>
            <PillButton href={LINKS.order} external>Order online</PillButton>
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="md:col-span-5 md:col-start-8">
          <img src={TACOS_URL} alt="Beeru ebi tacos" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </FadeIn>
      </section>

      {/* 4. The room: full bleed photo with a quote */}
      <section className="relative flex min-h-[85svh] items-end overflow-hidden px-5 pb-14 md:px-10">
        <img src={KOI_URL} alt="The Binchoyaki dining room with its koi mural" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tl from-sumi/95 via-sumi/45 to-transparent" />
        <FadeIn className="relative z-10 ml-auto max-w-2xl text-white">
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/80">How we think about a good night out</p>
          <p className="display-md mt-5 text-[clamp(1.75rem,3vw,2.75rem)]">Share small plates, order at your own pace, and linger over drinks. That is the izakaya spirit we want you to feel every time you walk through the door.</p>
        </FadeIn>
      </section>

      {/* 5. Visit: information table on paper, vertical label left */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <TateLabel en="Visit us" className="md:col-span-12" />
          <FadeIn className="md:col-span-7">
            <h2 className="display-md text-[clamp(2rem,3.6vw,3.25rem)]">Find us on 10th Street.</h2>
            <dl className="mt-10 border-t border-sumi/15">
              {HOURS.map((day) => (
                <div key={day.days} className="grid gap-2 border-b border-sumi/15 py-5 sm:grid-cols-[9rem_1fr]">
                  <dt>{day.days}</dt>
                  <dd className="space-y-2">
                    {day.lines.map((line) => (
                      <p key={line.label}>{line.label} {line.time}{line.last && <span className="block text-sm text-slate">{line.last}</span>}</p>
                    ))}
                  </dd>
                </div>
              ))}
              <div className="grid gap-2 border-b border-sumi/15 py-5 sm:grid-cols-[9rem_1fr]">
                <dt>Address</dt>
                <dd>{CONTACT.street}, {CONTACT.city}<br /><a href={LINKS.maps} {...ext} className="text-sm underline underline-offset-4">Open in Maps<NewTab /></a></dd>
              </div>
              <div className="grid gap-2 border-b border-sumi/15 py-5 sm:grid-cols-[9rem_1fr]">
                <dt>Contact</dt>
                <dd><a href={CONTACT.phoneHref} className="hover:underline">{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a></dd>
              </div>
            </dl>
            <p className="mt-5 text-sm text-slate">Online ordering follows the hours above. Dinner reservations are highly recommended.</p>
            <p className="mt-6 text-[15px] text-slate">
              Planning a party? <a href={`${BASE}/catering`} className="text-sumi underline underline-offset-4">See catering</a>. Giving a gift? <a href={LINKS.giftCardBuy} {...ext} className="text-sumi underline underline-offset-4">Buy a gift card<NewTab /></a>.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-4 md:col-start-9">
            <img src={STOREFRONT_URL} alt="The Binchoyaki storefront at night" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </FadeIn>
        </div>
      </section>
    </SitePage>
  );
}
