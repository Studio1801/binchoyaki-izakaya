import { useEffect, type ReactNode } from 'react';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { CONTACT } from '@/lib/site';

const UPDATED = 'December 2026';

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.title = `${title} | Binchoyaki Sacramento`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main" className="px-6 pb-24 pt-44 md:px-12 lg:px-24">
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[10px] tracking-[0.28em] text-primary">LAST UPDATED / {UPDATED.toUpperCase()}</span>
          <h1 className="mt-8 font-serif text-6xl font-semibold uppercase leading-[0.86] tracking-[-0.05em] md:text-8xl">{title}</h1>
          <div className="legal mt-14 space-y-8 text-sm leading-relaxed text-foreground/80 md:text-base">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-white">{heading}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

const contactLine = (
  <p>
    Binchoyaki, {CONTACT.street}, {CONTACT.city}. Phone {CONTACT.phone}. Email{' '}
    <a href={`mailto:${CONTACT.email}`} className="text-primary underline underline-offset-4">{CONTACT.email}</a>.
  </p>
);

export function Privacy() {
  return (
    <LegalPage title="Privacy">
      <p>This policy explains what information the Binchoyaki website (binchoyaki.com) collects and how it is used.</p>
      <Block heading="What we collect">
        <p>This website has no accounts or sign-up forms of its own. When you email or call us, we receive the details you choose to share, such as your name, email address, phone number, and the details of your request, and we use them only to reply and to handle your order or booking.</p>
        <p>Like most websites, our hosting provider and analytics tools may record basic technical information when you visit, such as your browser type, device, approximate location, and the pages you view. We use this to understand how the site is used and to keep it working well.</p>
      </Block>
      <Block heading="Analytics and cookies">
        <p>We may use Google Analytics to measure visits. Google Analytics uses cookies to collect information in a way that does not directly identify you. You can learn how Google uses this data at policies.google.com/technologies/partner-sites, and you can block cookies in your browser settings.</p>
      </Block>
      <Block heading="Ordering, reservations, gift cards, and rewards">
        <p>Online ordering, gift cards, our Bincho Bucks rewards program, and our email list are provided by Toast. Reservations are provided by Resy. When you use these services you leave our website, and the information you give them is handled under their own privacy policies.</p>
      </Block>
      <Block heading="Sharing">
        <p>We do not sell your personal information. We share it only with the service providers above as needed to run the restaurant, or when required by law.</p>
      </Block>
      <Block heading="Your choices">
        <p>You can ask us what information we hold about you, or ask us to correct or delete it, by contacting us. California residents may have additional rights under the California Consumer Privacy Act, and we will honor requests made under it.</p>
      </Block>
      <Block heading="Children">
        <p>This website is not directed at children under 13, and we do not knowingly collect their information.</p>
      </Block>
      <Block heading="Changes and contact">
        <p>We may update this policy from time to time. The date at the top shows the latest version.</p>
        {contactLine}
      </Block>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Terms">
      <p>By using the Binchoyaki website (binchoyaki.com) you agree to these terms.</p>
      <Block heading="Menu, prices, and hours">
        <p>We work to keep menus, prices, and hours accurate, but they can change without notice. Items and specials depend on availability. The prices and hours on our ordering and reservation pages, or confirmed by our staff, are the ones that apply.</p>
      </Block>
      <Block heading="Orders, reservations, and catering">
        <p>Online orders, gift cards, and rewards are handled by Toast, and reservations by Resy. Their own terms apply when you use them. Catering orders are confirmed directly with our team, and a gratuity is added as listed on the catering menu.</p>
      </Block>
      <Block heading="Allergies and food safety">
        <p>Our kitchen handles common allergens, including shellfish, fish, soy, wheat, sesame, eggs, and dairy. Please tell us about any allergy before ordering. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.</p>
      </Block>
      <Block heading="Content">
        <p>The text, photos, logo, and design on this website belong to Binchoyaki or are used with permission. Please do not copy or reuse them without asking us first.</p>
      </Block>
      <Block heading="Links to other sites">
        <p>This website links to services we do not control, such as Toast, Resy, Google Maps, and Instagram. We are not responsible for their content or how they work.</p>
      </Block>
      <Block heading="Liability">
        <p>This website is provided as is. To the extent allowed by law, Binchoyaki is not liable for any loss arising from use of the website or from errors in its content.</p>
      </Block>
      <Block heading="Governing law and contact">
        <p>These terms are governed by the laws of the State of California. We may update them from time to time.</p>
        {contactLine}
      </Block>
    </LegalPage>
  );
}

export function Accessibility() {
  return (
    <LegalPage title="Accessibility">
      <p>Binchoyaki wants everyone to be able to find our menu, hours, and location, and to order or book a table with ease. We aim for our website to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.</p>
      <Block heading="What we have done">
        <p>The site can be used with a keyboard alone, and a skip link jumps straight to the main content. Text and buttons meet contrast guidelines. Photos have text descriptions. Pages can be zoomed, and they respect the reduced motion setting on your device. The moving photo strip on the homepage has a pause button.</p>
        <p>Full menus are also offered as PDF downloads. If a PDF is hard to read with your device, contact us and we will read the menu to you or send it in another format.</p>
      </Block>
      <Block heading="Services from other companies">
        <p>Online ordering, gift cards, rewards, and our email list run on Toast, and reservations run on Resy. These pages are managed by those companies. If you have trouble with them, call us and we will take your order or reservation by phone.</p>
      </Block>
      <Block heading="Tell us if something does not work">
        <p>We review this site regularly, but some parts may still be hard to use. If you run into a problem, please tell us the page and what happened, and we will work to fix it and help you in the meantime.</p>
        {contactLine}
      </Block>
    </LegalPage>
  );
}
