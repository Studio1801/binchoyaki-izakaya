import { useState } from 'react';
import { FadeIn } from '@/components/fade-in';
import { NewTab, PillButton, SitePage, ext } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';

import HERO_URL from '@assets/binchoyaki/photos/full-table-spread-overhead.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import SKEWER_CLOSE_URL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
import PLATTER_URL from '@assets/binchoyaki/photos/skewer-platter-overhead.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import KOI_URL from '@assets/binchoyaki/photos/dining-room-koi-mural.jpg';
import STOREFRONT_URL from '@assets/binchoyaki/photos/storefront-night.jpg';
import COUNTER_URL from '@assets/binchoyaki/photos/counter-seats-tulips.jpg';
import PEPPERS_URL from '@assets/binchoyaki/photos/shishito-peppers-bonito.jpg';
import TACO_CLOSE_URL from '@assets/binchoyaki/photos/tempura-taco-closeup.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';
import TRIO_URL from '@assets/binchoyaki/photos/appetizer-trio-tuna-tomato.jpg';
import UNI_URL from '@assets/binchoyaki/photos/uni-ikura-noodles.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import SAKE_URL from '@assets/binchoyaki/photos/rihaku-nigori-sake.jpg';
import TEAPOT_URL from '@assets/binchoyaki/photos/teapot.jpg';
import CURRY_URL from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.jpg';

const favourites = [
  { name: 'Blistered Peppers', note: 'Shishito, garlic soy, bonito flakes', price: '16' },
  { name: 'Beeru Ebi Tacos', note: 'Beer battered shrimp, kimchee aioli', price: '15' },
  { name: 'Tori Karapon', note: 'Japanese fried chicken, ponzu, grain mustard', price: '21' },
  { name: 'Gindara Misoyaki', note: 'Basil and sake miso black cod', price: '28' },
  { name: 'Chicken Skin Fried Rice', note: 'Crispy skin, scallions, white truffle oil', price: '24' },
  { name: 'Curry Ramen or Udon', note: 'Two shrimp tempura, beef and veggie curry broth', price: '25' },
];

const strip = [
  { src: SKEWER_CLOSE_URL, label: 'Off the binchotan' },
  { src: SASHIMI_URL, label: 'Sashimi' },
  { src: PEPPERS_URL, label: 'Blistered peppers' },
  { src: TACO_CLOSE_URL, label: 'Beeru ebi tacos' },
  { src: KARAAGE_URL, label: 'Tori karapon' },
  { src: TRIO_URL, label: 'Small plates' },
  { src: UNI_URL, label: 'Uni and ikura' },
  { src: ONIGIRI_URL, label: 'Yaki onigiri' },
  { src: CURRY_URL, label: 'Curry udon' },
  { src: SAKE_URL, label: 'Nigori sake' },
  { src: TEAPOT_URL, label: 'Tea service' },
];

export default function Home() {
  const [paused, setPaused] = useState(false);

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
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-12 gap-4 md:mt-20">
          <FadeIn className="col-span-7 md:col-span-6">
            <img src={GRILL_URL} alt="Skewers cooking over binchotan charcoal" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </FadeIn>
          <FadeIn delay={0.1} className="col-span-5 mt-24 md:col-span-3 md:mt-40">
            <img src={SKEWER_CLOSE_URL} alt="Grilled chicken, stuffed shiitake, and shishito peppers" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </FadeIn>
          <FadeIn delay={0.2} className="col-span-8 col-start-3 md:col-span-3 md:col-start-auto md:-mt-10">
            <img src={PLATTER_URL} alt="A platter of skewers from above" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </FadeIn>
        </div>
      </section>

      {/* Photo strip */}
      <section aria-label="Dishes from the Binchoyaki kitchen" className="py-12 md:py-16">
        <div className="mb-5 flex items-center justify-between px-5 md:px-10">
          <p className="label text-ash">From the kitchen</p>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="label text-ash hover:text-white">
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
        <div tabIndex={0} aria-label="Photo strip of dishes" className={`grill-line overflow-hidden${paused ? ' is-paused' : ''}`}>
          <div className="grill-line-track flex w-max gap-3">
            {[...strip, ...strip].map((photo, index) => (
              <figure key={index} className="shrink-0" aria-hidden={index >= strip.length}>
                <img src={photo.src} alt={index < strip.length ? photo.label : ''} loading="lazy" className="h-[280px] w-auto object-cover md:h-[420px]" />
                <figcaption className="mt-3 text-sm text-ash">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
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

      {/* Catering teaser: inverted, photo left, on concrete */}
      <section className="grid bg-concrete text-sumi md:grid-cols-12">
        <div className="relative min-h-[55svh] md:col-span-6">
          <img src={SASHIMI_URL} alt="Sashimi platter with edible flowers" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex items-end px-5 py-24 md:col-span-6 md:px-14 md:py-32">
          <FadeIn>
            <h2 className="display-md text-[clamp(2.25rem,4.4vw,4rem)]">Bring Binchoyaki to the party.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">Trays from our kitchen for 3 to 4, sushi platters with Lou’s Sushi for up to 12, and the Athletics Roll for game day.</p>
            <div className="mt-10">
              <PillButton href={`${BASE}/catering`} tone="outline-dark">See catering</PillButton>
            </div>
          </FadeIn>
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

      {/* Gift cards band */}
      <section className="flex flex-col items-start justify-between gap-8 border-y border-white/10 px-5 py-14 md:flex-row md:items-center md:px-10">
        <div>
          <h2 className="display-md text-[clamp(1.9rem,3.4vw,3rem)] text-white">Give a night at the grill.</h2>
          <p className="mt-3 max-w-md text-ash">Digital gift cards from $5 to $500, sent by email or text, today or on the day you choose.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PillButton href={LINKS.giftCardBuy} external>Buy a gift card</PillButton>
          <PillButton href={LINKS.giftCardBalance} external tone="outline-light">Check a balance</PillButton>
        </div>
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
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-5">
            <img src={STOREFRONT_URL} alt="The Binchoyaki storefront at night" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={COUNTER_URL} alt="Counter seats facing the open kitchen" loading="lazy" className="mt-4 aspect-[16/10] w-3/4 object-cover" />
          </FadeIn>
        </div>
      </section>
    </SitePage>
  );
}
