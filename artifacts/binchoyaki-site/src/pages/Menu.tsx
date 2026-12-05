import { useState } from 'react';
import { NewTab, PageHero, PillButton, SitePage, ext } from '@/components/site-chrome';
import { LINKS } from '@/lib/site';
import { dinner, dinnerExtras, lunch, lunchExtras, type Section } from '@/lib/menu';

import HERO_URL from '@assets/binchoyaki/photos/skewer-platter-overhead.jpg';
import TACOS_URL from '@assets/binchoyaki/photos/tempura-tacos.jpg';
import ONIGIRI_URL from '@assets/binchoyaki/photos/yaki-onigiri.jpg';
import CURRY_URL from '@assets/binchoyaki/photos/curry-udon-shrimp-tempura.jpg';
import SASHIMI_URL from '@assets/binchoyaki/photos/sashimi-platter.jpg';
import KARAAGE_URL from '@assets/binchoyaki/photos/karaage.jpg';

const photos: Record<string, { src: string; alt: string }> = {
  sara: { src: TACOS_URL, alt: 'Beeru ebi tacos' },
  rice: { src: ONIGIRI_URL, alt: 'Grilled yakiniku onigiri' },
  noodles: { src: CURRY_URL, alt: 'Curry udon with shrimp tempura' },
  sets: { src: KARAAGE_URL, alt: 'Karaage chicken with dipping sauce' },
  don: { src: SASHIMI_URL, alt: 'Fresh sashimi' },
};

function MenuSection({ section, light }: { section: Section; light: boolean }) {
  const photo = photos[section.id];
  const sub = light ? 'text-slate' : 'text-ash';
  const rule = light ? 'border-sumi/15' : 'border-white/15';
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className={`scroll-mt-24 px-5 py-20 md:px-10 md:py-28 ${light ? 'bg-concrete text-sumi' : ''}`}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-10">
            {section.jp && <span lang="ja" aria-hidden="true" className="block font-[family-name:var(--font-jp)] text-5xl">{section.jp}</span>}
            <h2 id={`${section.id}-title`} className="display-md mt-4 text-[clamp(2.25rem,4vw,3.75rem)]">{section.title}</h2>
            {section.note && <p className={`mt-4 max-w-xs ${sub}`}>{section.note}</p>}
            {photo && <img src={photo.src} alt={photo.alt} loading="lazy" className="mt-8 hidden aspect-[4/5] w-full max-w-sm object-cover lg:block" />}
          </div>
        </div>
        <ul className="grid gap-x-12 lg:col-span-8 md:grid-cols-2">
          {section.dishes.map((dish) => (
            <li key={dish.name} className={`border-b py-5 ${rule}`}>
              <div className="flex items-baseline gap-4">
                <h3 className="flex-1 text-lg">{dish.name}</h3>
                <span className="shrink-0 text-lg">{dish.price}</span>
              </div>
              {dish.desc && <p className={`mt-1 text-[15px] leading-relaxed ${sub}`}>{dish.desc}</p>}
              {dish.add?.map((a) => <p key={a} className={`mt-1 text-sm ${sub}`}>{a}</p>)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Menu() {
  const [tab, setTab] = useState<'dinner' | 'lunch'>('dinner');
  const sections = tab === 'dinner' ? dinner : lunch;

  return (
    <SitePage title="Menu | Binchoyaki Sacramento">
      <PageHero
        image={HERO_URL}
        alt="Skewers, shishito peppers, and shiitake on a black platter"
        title="Menu"
        intro="Small plates to share, rice and noodles to finish, from lunch to late. Prices in US dollars."
      />

      {/* Tabs and jump links */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-sumi/95 px-5 backdrop-blur md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div role="tablist" aria-label="Choose a menu" className="flex gap-2">
            {(['dinner', 'lunch'] as const).map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                aria-controls="menu-panel"
                onClick={() => setTab(t)}
                className={`rounded-full px-5 py-2 text-sm transition-colors ${tab === t ? 'bg-white text-sumi' : 'border border-white/30 text-white hover:border-white'}`}
              >
                {t === 'dinner' ? 'Dinner' : 'Lunch'}
              </button>
            ))}
          </div>
          <nav aria-label="Menu sections" className="flex gap-5 overflow-x-auto text-sm text-ash">
            {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="shrink-0 hover:text-white">{s.title}</a>)}
          </nav>
        </div>
      </div>

      <div id="menu-panel" role="tabpanel" aria-label={tab === 'dinner' ? 'Dinner menu' : 'Lunch menu'}>
        {sections.map((section, i) => <MenuSection key={section.id} section={section} light={i % 2 === 1} />)}
      </div>

      {/* Notes */}
      <section className="px-5 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label text-ash">Good to know</p>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-white/80">
              <li>Extras: {tab === 'dinner' ? dinnerExtras : lunchExtras}.</li>
              <li>(v) vegetarian, (gf) gluten free. Please tell us about any allergy before ordering.</li>
              {tab === 'dinner' && <li>$25 minimum order per person at dinner (excluding children). Limit of 2 split checks per table.</li>}
              {tab === 'dinner' && <li>An automatic 20% gratuity is added to all bills.</li>}
              <li>All prices are subject to change without notice.</li>
              <li>Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions.</li>
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 md:col-span-4 md:col-start-9">
            <PillButton href={LINKS.order} external>Order online</PillButton>
            <a href={LINKS.dinnerMenu} {...ext} className="text-[15px] underline underline-offset-4">Dinner menu (PDF)<NewTab /></a>
            <a href={LINKS.lunchMenu} {...ext} className="text-[15px] underline underline-offset-4">Lunch menu (PDF)<NewTab /></a>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
