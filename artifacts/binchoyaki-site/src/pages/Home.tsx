import { FadeIn } from '@/components/fade-in';
import { NewTab, PillButton, SitePage, TateLabel, ext } from '@/components/site-chrome';
import { BASE, CONTACT, HOURS, LINKS } from '@/lib/site';

import STOREFRONT_URL from '@assets/binchoyaki/photos/storefront-night.jpg';
import GRILL_URL from '@assets/binchoyaki/photos/binchotan-grill-skewers.jpg';
import SPREAD from '@assets/binchoyaki/photos/full-table-spread-overhead.jpg';
import COALS from '@assets/binchoyaki/photos/glowing-charcoal.jpg';
import SKEWERS from '@assets/binchoyaki/photos/skewer-platter-overhead.jpg';
import SKEWERS_TALL from '@assets/binchoyaki/photos/skewers-closeup-shishito-shiitake.jpg';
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
      <section className="arrival" aria-labelledby="hero-title">
        <div className="arrival-heading"><span className="doorway-script" lang="ja">居酒屋</span>
          <h1 id="hero-title" className="display"><span className="sr-only">Binchoyaki: </span>Izakaya dining on 10th Street.</h1>
          <p className="label">Sacramento, California</p></div>
        <img className="night" src={STOREFRONT_URL} alt="Diners at Binchoyaki behind the illuminated storefront windows." fetchPriority="high" />
        <div className="arrival-foot"><span>2226 10th Street</span><a href={`${BASE}/menu`}>Explore the menu</a></div>
      </section>
      <section className="study"><div className="study-title"><p className="label">The charcoal grill</p><h2 className="display">From ember to plate.</h2>
        <p>At the counter, skewers of meat and vegetables cook over Japanese binchotan charcoal.</p><a href={`${BASE}/story`}>Read our story</a></div>
        <div className="study-frames">
          <figure><img src={COALS} alt="Ash-covered charcoal glowing red at the edges." loading="lazy"/><figcaption>01 / The embers</figcaption></figure>
          <figure><img src={GRILL_URL} alt="Skewers of meat, okra and peppers lined up over the grill." loading="lazy"/><figcaption>02 / Over the coals</figcaption></figure>
          <figure><picture><source media="(max-width: 600px)" srcSet={SKEWERS_TALL}/><img src={SKEWERS} alt="Finished skewers served with peppers and lemon." loading="lazy"/></picture><figcaption>03 / At the table</figcaption></figure>
        </div>
      </section>
      <section className="table-chapter"><img src={SPREAD} alt="A table of shared plates with grilled skewers, sashimi, noodles and vegetables." loading="lazy"/>
        <div className="table-copy"><div><p className="label">On the menu</p><h2 className="display">A table to share.</h2>
        <PillButton href={`${BASE}/menu`} tone="outline-dark">View the menu</PillButton></div>
        <ul>{favourites.map(item => <li key={item.name}><div>{item.name}<small>{item.note}</small></div><span>${item.price}</span></li>)}</ul></div>
      </section>
      {/* 5. Visit: information table on paper, vertical label left */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <TateLabel en="Visit us" className="md:col-span-12" />
          <FadeIn className="md:col-span-7">
            <h2 className="display-md text-[clamp(2rem,3.6vw,3.25rem)]">Find us on 10th Street.</h2>
            <dl className="mt-10 border-t border-white/15">
              {HOURS.map((day) => (
                <div key={day.days} className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[9rem_1fr]">
                  <dt>{day.days}</dt>
                  <dd className="space-y-2">
                    {day.lines.map((line) => (
                      <p key={line.label}>{line.label} {line.time}{line.last && <span className="block text-sm text-ash">{line.last}</span>}</p>
                    ))}
                  </dd>
                </div>
              ))}
              <div className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[9rem_1fr]">
                <dt>Address</dt>
                <dd>{CONTACT.street}, {CONTACT.city}<br /><a href={LINKS.maps} {...ext} className="text-sm underline underline-offset-4">Open in Maps<NewTab /></a></dd>
              </div>
              <div className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[9rem_1fr]">
                <dt>Contact</dt>
                <dd><a href={CONTACT.phoneHref} className="hover:underline">{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a></dd>
              </div>
            </dl>
            <p className="mt-5 text-sm text-ash">Online ordering follows the hours above. Dinner reservations are highly recommended.</p>
            <p className="mt-6 text-[15px] text-ash">
              Planning a party? <a href={`${BASE}/catering`} className="text-[#efe9e1] underline underline-offset-4">See catering</a>. Giving a gift? <a href={LINKS.giftCardBuy} {...ext} className="text-[#efe9e1] underline underline-offset-4">Buy a gift card<NewTab /></a>.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="md:col-span-4 md:col-start-9">
            <img src={KOI_URL} alt="Tables beside the red koi mural in the dining room" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </FadeIn>
        </div>
      </section>
    </SitePage>
  );
}
