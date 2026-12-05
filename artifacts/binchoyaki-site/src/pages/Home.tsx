import { FadeIn } from '@/components/fade-in';
import { NewTab, PillButton, SitePage, ext } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';

import HERO_URL from '@assets/binchoyaki/photos/full-table-spread-overhead.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import KOI_URL from '@assets/binchoyaki/photos/dining-room-koi-mural.jpg';
import STOREFRONT_URL from '@assets/binchoyaki/photos/storefront-night.jpg';

const favourites = [
  { name: 'Blistered Peppers', note: 'Shishito, garlic soy, bonito flakes', price: '16' },
  { name: 'Beeru Ebi Tacos', note: 'Beer battered shrimp, kimchee aioli', price: '15' },
  { name: 'Tori Karapon', note: 'Japanese fried chicken, ponzu, grain mustard', price: '21' },
  { name: 'Chicken Skin Fried Rice', note: 'Crispy skin, scallions, white truffle oil', price: '24' },
];

export default function Home() {
  return (
    <SitePage title="Binchoyaki Izakaya Dining | Sacramento">
      {/* Hero: full-bleed table, type anchored bottom left */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-12 pt-44 md:px-10 md:pb-16">
        <img src={HERO_URL} alt="A Binchoyaki table: sashimi, skewers, tacos, onigiri, and small plates" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sumi via-sumi/40 to-sumi/25" />
        <div className="relative z-10 w-full">
          <h1 className="display max-w-[14ch] text-[clamp(3.5rem,9.6vw,10.5rem)] text-white">
            Japanese soul food in the heart of Sacramento.
          </h1>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-white/85">Sumiyaki grilling over imported binchotan charcoal, small plates, noodles, and sake, at {CONTACT.street}.</p>
            <div className="flex flex-wrap gap-3">
              <PillButton href={LINKS.reserve} external>Reserve a table</PillButton>
              <PillButton href={LINKS.order} external tone="outline-light">Order online</PillButton>
            </div>
          </div>
        </div>
      </section>

      {/* The charcoal: centred stack with photos scattered around it, on concrete */}
      <section className="relative overflow-hidden bg-concrete px-5 py-28 text-sumi md:px-10 md:py-40">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span lang="ja" className="block font-[family-name:var(--font-jp)] text-6xl text-sumi md:text-7xl">炭</span>
          <h2 className="display-md mt-8 text-[clamp(2.25rem,5vw,4.5rem)]">The charcoal that started it all.</h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-slate">
            Binchotan is a dense white charcoal imported from Japan that burns upward of 1,000 degrees, giving every skewer a flavor that is genuinely hard to put into words.
          </p>
          <div className="mt-10 flex justify-center">
            <PillButton href={`${BASE}/story`} tone="outline-dark">Read our story</PillButton>
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="mx-auto mt-16 max-w-5xl md:mt-20">
          <img src={GRILL_URL} alt="Skewers cooking over binchotan charcoal" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        </FadeIn>
      </section>

      {/* Menu teaser: type left, photo right */}
      <section className="grid md:grid-cols-12">
        <div className="px-5 py-24 md:col-span-5 md:px-10 md:py-32">
          <FadeIn>
            <h2 className="display-md text-[clamp(2.25rem,4.4vw,4rem)] text-white">Share a few plates. Order at your own pace.</h2>
            <ul className="mt-12 border-t border-white/15">
              {favourites.map((item) => (
                <li key={item.name} className="flex items-baseline gap-4 border-b border-white/15 py-4">
                  <span className="flex-1">
                    <span className="block text-lg text-white">{item.name}</span>
                    <span className="block text-sm text-ash">{item.note}</span>
                  </span>
                  <span className="text-lg text-white">${item.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillButton href={`${BASE}/menu`} tone="outline-light">See the full menu</PillButton>
              <PillButton href={LINKS.order} external>Order online</PillButton>
            </div>
          </FadeIn>
        </div>
        <div className="relative min-h-[60svh] md:col-span-7">
          <img src={TACOS_URL} alt="Beeru ebi tacos with cabbage, microgreens, and lemon" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      {/* The room: edge to edge photo with a quote */}
      <section className="relative flex min-h-[90svh] items-end overflow-hidden px-5 pb-14 md:px-10">
        <img src={KOI_URL} alt="The Binchoyaki dining room with its koi mural" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-sumi/90 via-sumi/55 to-sumi/10" />
        <FadeIn className="relative z-10 ml-auto max-w-2xl text-right">
          <p className="label text-white/75">How we think about a good night out</p>
          <p className="display-md mt-5 text-[clamp(1.9rem,3.6vw,3.25rem)] text-white">Share small plates, order at your own pace, and linger over drinks. That is the izakaya spirit we want you to feel every time you walk through the door.</p>
        </FadeIn>
      </section>

      {/* Visit: hours dominate, rotated label down the left */}
      <section className="bg-concrete px-5 py-24 text-sumi md:px-10 md:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="hidden md:col-span-1 md:flex">
            <span className="label rotate-180 text-slate [writing-mode:vertical-rl]">Visit us</span>
          </div>
          <FadeIn className="md:col-span-6">
            <h2 className="display-md text-[clamp(2.25rem,4.4vw,4rem)]">Find us on 10th Street.</h2>
            <dl className="mt-12 divide-y divide-sumi/15 border-y border-sumi/15">
              {HOURS.map((day) => (
                <div key={day.days} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-lg">{day.days}</dt>
                  <dd className="space-y-2">
                    {day.lines.map((line) => (
                      <p key={line.label}>
                        <span className="text-lg">{line.label} {line.time}</span>
                        {line.last && <span className="block text-sm text-slate">{line.last}</span>}
                      </p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-slate">Online ordering follows the hours above. Dinner reservations are highly recommended.</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="label text-slate">Address</p>
                <p className="mt-3 text-lg">{CONTACT.street}<br />{CONTACT.city}</p>
                <a href={LINKS.maps} {...ext} className="mt-3 inline-block underline underline-offset-4">Open in Maps<NewTab /></a>
              </div>
              <div>
                <p className="label text-slate">Say hello</p>
                <p className="mt-3 text-lg">
                  <a href={CONTACT.phoneHref} className="underline-offset-4 hover:underline">{CONTACT.phone}</a><br />
                  <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">{CONTACT.email}</a>
                </p>
              </div>
            </div>
            <p className="mt-10 border-t border-sumi/15 pt-6 text-[15px] text-slate">
              Planning a party? <a href={`${BASE}/catering`} className="text-sumi underline underline-offset-4">See catering</a>. Giving a gift? <a href={LINKS.giftCardBuy} {...ext} className="text-sumi underline underline-offset-4">Buy a gift card<NewTab /></a>.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-5">
            <img src={STOREFRONT_URL} alt="The Binchoyaki storefront at night" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
        </div>
      </section>
    </SitePage>
  );
}
