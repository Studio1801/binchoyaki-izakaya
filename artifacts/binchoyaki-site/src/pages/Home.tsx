import { useEffect } from 'react';
import { SiteFooter, SiteNav, external } from '@/components/site-chrome';
import { MenuBook } from '@/components/menu-book';
import { CONTACT, HOURS, LINKS } from '@/lib/site';
import hero from '@assets/binchoyaki/photos/full-table-spread-overhead.webp';
import heroSmall from '@assets/binchoyaki/photos/hero-650.webp';
import grill from '@assets/binchoyaki/photos/binchotan-grill-skewers.webp';
import skewers from '@assets/binchoyaki/photos/skewer-platter-overhead.webp';
import counter from '@assets/binchoyaki/photos/counter-seats-tulips.webp';
import room from '@assets/binchoyaki/photos/dining-room-koi-mural.webp';
import storefront from '@assets/binchoyaki/photos/storefront-night.webp';
import sake from '@assets/binchoyaki/photos/rihaku-nigori-sake.webp';
import craig from '@assets/binchoyaki/craig.webp';
import tokiko from '@assets/binchoyaki/dining.webp';

export default function Home() {
  useEffect(() => {
    document.title = 'Binchoyaki Izakaya Dining | Sacramento';
    if (window.location.hash === '#menu' || window.location.hash === '#visit' || window.location.hash === '#chefs') {
      const id = window.location.hash.slice(1);
      const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, []);

  return <>
    <SiteNav />
    <main id="main">
      <section className="intro rail home-intro" aria-labelledby="home-title">
        <div className="intro-heading">
          <div><p className="label">Izakaya dining <span className="intro-dot" aria-hidden="true">·</span> Sacramento</p>
            <h1 id="home-title">The grill is <em>the heartbeat.</em></h1>
          </div>
          <div className="intro-aside">
            <p>Japanese small plates, sake, and skewers over binchotan charcoal.</p>
            <a href="#menu" className="text-link">Explore the menu</a>
          </div>
        </div>
        <figure>
          <img className="hero-photo" src={hero} srcSet={`${heroSmall} 650w, ${hero} 1200w`} sizes="(max-width: 700px) 92vw, (max-width: 1600px) 92vw, 1450px" width="1200" height="887" alt="Skewers, tacos, sashimi and noodles spread across a Binchoyaki table" fetchPriority="high" />
          <figcaption className="photo-note"><span>At the table</span><a href={LINKS.maps} {...external}>2226 10th St, Sacramento</a></figcaption>
        </figure>
      </section>

      <MenuBook />

      <section className="grill-section section-space" aria-labelledby="grill-title">
        <div className="rail grill-layout">
          <figure className="grill-main"><img src={grill} alt="Vegetables and skewers cooking over Binchoyaki’s charcoal grill" loading="lazy" width="1200" height="800"/><figcaption className="photo-note">Over the binchotan</figcaption></figure>
          <div className="grill-copy"><p className="label">Sumiyaki cooking</p><h2 id="grill-title">A kitchen built<br className="desktop-only" /> around charcoal.</h2><p>Binchotan burns hot and clean. It’s how the kitchen chars a shishito, crisps a chicken skewer, and sends out small plates one by one.</p>
            <figure className="grill-detail"><img src={skewers} alt="Charcoal-grilled skewers, shishito peppers and stuffed shiitake on a platter" loading="lazy" width="1200" height="800"/><figcaption className="photo-note">Off the grill</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="rail room-section section-space" id="chefs" aria-labelledby="room-title">
        <figure className="room-wide room-mural"><img src={room} alt="The Binchoyaki dining room and its red koi mural" width="1200" height="800" loading="lazy" /></figure>
        <figure className="room-wide room-counter"><img src={counter} alt="Tulips along Binchoyaki’s open-kitchen counter" width="1200" height="800" loading="lazy" /></figure>
        <div className="room-narrative">
          <div><p className="label">Southside Park, Sacramento</p><h2 id="room-title">On 10th Street.</h2></div>
          <p>Craig Takehara and Tokiko Sawada met in culinary school in Pasadena. They came back to Craig’s hometown and opened an izakaya near Sacramento’s historic Japantown. Craig tends the charcoal. Tokiko looks after the room.</p>
        </div>
        <div className="room-diptych">
          <figure className="counter-photo"><img src={counter} alt="Tulips and seats along the Binchoyaki counter" width="1200" height="800" loading="lazy" /><figcaption className="photo-note">At the counter</figcaption></figure>
          <figure className="mural-detail"><img src={room} alt="Binchoyaki’s red koi mural" width="1200" height="800" loading="lazy" /><figcaption className="photo-note">In the dining room</figcaption></figure>
          <figure className="sake-photo"><img src={sake} alt="A bottle of Rihaku nigori sake" width="800" height="1200" loading="lazy" /><figcaption className="photo-note">Rihaku nigori</figcaption></figure>
          <div className="hosts">
            <figure><img src={craig} alt="Craig Takehara in front of the koi mural" width="320" height="400" loading="lazy"/><figcaption>Craig Takehara<span>Chef / owner</span></figcaption></figure>
            <figure><img src={tokiko} alt="Tokiko Sawada smiling at the counter" width="320" height="400" loading="lazy"/><figcaption>Tokiko Sawada<span>General manager / co-owner</span></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="visit-section section-space" id="visit" aria-labelledby="visit-title">
        <div className="rail">
          <div className="visit-grid">
            <div>
              <p className="label">Plan your visit</p>
              <h2 id="visit-title">See you on<br className="desktop-only" /> 10th Street.</h2>
              <address>{CONTACT.street}<br />{CONTACT.city}</address>
              <a href={LINKS.maps} {...external} className="text-link">Get directions</a>
              <div className="visit-actions"><a href={LINKS.reserve} {...external} className="action">Reserve a table</a><a href={CONTACT.phoneHref} className="text-link">{CONTACT.phone}</a></div>
            </div>
            <div className="visit-times">
              <h3>Hours</h3>
              {HOURS.filter(day => day.days !== 'Sun - Mon').map(day => <div className="day-row" key={day.days}>
                <strong>{day.days === 'Wed - Sat' ? 'Wednesday to Saturday' : day.days}</strong>
                <div>{day.lines.map(line => <p key={line.label}><b>{line.label}</b> {line.time}<small>{line.last}</small></p>)}</div>
              </div>)}
              <div className="day-row"><strong>Sunday & Monday</strong><p>Online takeout only, {HOURS[2].lines[0].time}</p></div>
              <p className="hours-note">Check the <a href={LINKS.order} {...external}>online ordering page</a> for current pickup availability.</p>
            </div>
          </div>
          <figure className="visit-photo"><img src={storefront} alt="Binchoyaki’s street entrance lit up after dark" width="1200" height="800" loading="lazy"/></figure>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
