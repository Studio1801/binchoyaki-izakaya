import { useEffect, type ReactNode } from 'react';
import { SiteFooter, SiteNav } from '@/components/site-chrome';
import { BASE, CONTACT } from '@/lib/site';
import { isFirstSavedView } from '@/lib/boot';

const UPDATED = 'December 2026';

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    // On a saved page the visitor may already be scrolling: leave them where they are.
    if (!isFirstSavedView()) window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="noise-overlay" />
      <SiteNav />
      <main id="main" className="px-6 pb-24 pt-44 md:px-12 lg:px-24">
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-[10px] tracking-[0.28em] text-primary">LAST UPDATED / {UPDATED.toUpperCase()}</span>
          <h1 className="mt-8 font-serif text-[clamp(2.25rem,11vw,3.75rem)] font-semibold uppercase leading-[0.86] tracking-[-0.05em] md:text-7xl lg:text-8xl">{title}</h1>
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

const OWNER = 'Takehara Concepts INC';

function H3({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-serif text-lg text-white">{children}</h3>;
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-primary">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

const ext = { target: '_blank', rel: 'noreferrer' } as const;
const NewTab = () => <span className="sr-only"> (opens in new tab)</span>;
const linkCls = 'text-primary underline underline-offset-4';

export function Privacy() {
  return (
    <LegalPage title="Privacy">
      <p>{OWNER}, which operates Binchoyaki (“we”, “us”, or “our”), respects your privacy. This Privacy Policy explains what personal information we collect through our website, binchoyaki.com (the “Site”), and when you interact with us online or in person (together, our “Services”), how we use and share it, and the choices and rights you have.</p>
      <p>We may update this policy from time to time. The date at the top shows the latest version. If we make a material change, we will post it here before it takes effect.</p>

      <Block heading="1. Information we collect and why">
        <p>The Site itself has no accounts, sign-in, or forms. We collect the following categories of personal information:</p>
        <List items={[
          <><strong className="text-white">Identifiers and contact details</strong>, such as your name, email address, and phone number, when you call, email, or message us, place a catering order, or make a request. We use these to respond to you, fulfil orders and bookings, and provide customer service.</>,
          <><strong className="text-white">Commercial information</strong>, such as what you ordered or booked, when you order or book with us directly. We use this to fulfil your order, handle refunds, and keep business records.</>,
          <><strong className="text-white">Internet and device activity</strong>, such as IP address, browser and device type, pages viewed, and time on the Site, collected automatically. We use this to keep the Site secure and working, and to understand how it is used.</>,
          <><strong className="text-white">Approximate location</strong> inferred from your IP address (city or region level only). We use this for analytics. We do not collect precise location through the Site.</>,
          <><strong className="text-white">Employment information</strong>, if you contact us about a job or as a vendor. We use this only to consider your application or manage the business relationship.</>,
        ]} />
        <p>We do not collect sensitive personal information through the Site, and we do not use any personal information to infer characteristics about you. Payment card details are entered on our ordering and reservation partners’ pages, not on the Site, and we do not receive full card numbers from them.</p>
        <p>We may also use or disclose information when required by law, court order, or government request; to protect the rights, safety, and property of our guests, staff, and business; to enforce our terms; and in connection with a sale or transfer of the business.</p>
      </Block>

      <Block heading="2. Where we get it">
        <List items={['Directly from you, when you contact us, order, or book.', 'Automatically, through cookies and similar technologies on the Site.', 'From the service providers that run our online ordering, gift cards, rewards, email list, and reservations (see section 5).']} />
      </Block>

      <Block heading="3. Cookies and analytics">
        <p>Cookies are small files stored on your device. The Site uses only cookies and similar technologies that are needed for the Site to work, and analytics cookies that help us understand how visitors use it. We do not use advertising or retargeting cookies, tracking pixels from ad networks, or cross-site behavioral advertising.</p>
        <p>We use Google Analytics, a service of Google LLC. It may record your IP address, approximate location, device and browser, visit time and length, and the pages you view. Google handles this data under its own privacy policy. You can opt out by installing the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" {...ext} className={linkCls}>Google Analytics opt-out browser add-on<NewTab /></a>, or by blocking cookies in your browser. Blocking cookies does not stop you from using the Site.</p>
        <H3>Do Not Track and Global Privacy Control</H3>
        <p>Because we do not sell or share personal information for targeted advertising, there is nothing for those signals to opt you out of on the Site. We nonetheless honor the Global Privacy Control (GPC) signal as a valid opt-out request for your browser, as required in California and other states.</p>
      </Block>

      <Block heading="4. How long we keep it">
        <p>We keep personal information only as long as needed for the purposes above: to run our business and serve you, to meet legal, tax, and accounting requirements, or to resolve disputes and protect our rights. When it is no longer needed, we delete it or make it anonymous. Where information is used for more than one purpose, we keep it until the longest of those purposes ends.</p>
      </Block>

      <Block heading="5. Who we share it with">
        <p>We share personal information only with service providers who help us run the restaurant and are bound to use it only for that purpose:</p>
        <List items={[
          <><strong className="text-white">Toast</strong>: online ordering, payments, gift cards, the Bincho Bucks rewards program, and our email list.</>,
          <><strong className="text-white">Resy</strong>: reservations.</>,
          <><strong className="text-white">Google</strong>: website analytics.</>,
          <><strong className="text-white">SiteGround</strong>: website hosting and our email.</>,
        ]} />
        <p>When you use Toast or Resy you leave our Site, and the information you give them is also handled under their own privacy policies.</p>
        <H3>We do not sell or share your personal information</H3>
        <p>We do not sell personal information for money or anything else of value, and we do not share it for cross-context behavioral (targeted) advertising, as those terms are defined under California and other US state privacy laws. We do not sell or share the personal information of anyone under 16. We do not sell personal information as defined under Nevada law. We do not share phone numbers collected for text message opt-in with third parties for their marketing. We may use information that has been made anonymous or combined so it cannot identify anyone.</p>
      </Block>

      <Block heading="6. Your California privacy rights">
        <p>If you live in California, the California Consumer Privacy Act (CCPA), as amended, gives you these rights:</p>
        <List items={[
          <><strong className="text-white">Right to know.</strong> Ask what personal information we have collected about you, the sources, why we collected it, who we disclosed it to, and the specific pieces we hold.</>,
          <><strong className="text-white">Right to delete.</strong> Ask us to delete personal information we collected from you, subject to legal exceptions.</>,
          <><strong className="text-white">Right to correct.</strong> Ask us to correct inaccurate information.</>,
          <><strong className="text-white">Right to opt out of sale or sharing.</strong> We do not sell or share personal information, but you may still send us a request, and we honor the Global Privacy Control signal.</>,
          <><strong className="text-white">Right to limit use of sensitive personal information.</strong> We do not use sensitive personal information for any purpose that this right applies to.</>,
          <><strong className="text-white">Right to non-discrimination.</strong> We will not deny you service, charge you a different price, or give you a different level of service for using your rights.</>,
        ]} />
        <H3>Shine the Light</H3>
        <p>Under California Civil Code Section 1798.83, California residents may ask for a list of third parties we disclosed personal information to for their direct marketing in the prior calendar year. We do not make such disclosures, but you may ask us to confirm this by contacting us and asking for “The California Shine the Light Notice.”</p>
      </Block>

      <Block heading="7. Privacy rights in other states">
        <p>If you live in Colorado, Connecticut, Delaware, Florida, Indiana, Iowa, Kentucky, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Rhode Island, Tennessee, Texas, Utah, Virginia, or another state with a similar law, you may have the right to:</p>
        <List items={['Confirm whether we process your personal data, and access it.', 'Get a copy of your personal data in a portable format.', 'Correct inaccurate personal data.', 'Delete your personal data, subject to exceptions.', 'Opt out of targeted advertising, the sale of personal data, and profiling that produces legal or similarly significant effects. We do none of these, but you may still send a request.', 'Ask for a list of the third parties we disclosed your personal data to (available in Minnesota, Montana, Oregon, and other states that provide it).', 'Appeal our decision if we deny your request.']} />
        <p>To appeal, reply to our decision or email us with “Privacy appeal” in the subject line. We will respond within the time required by your state’s law. If you are not satisfied with the outcome, you may contact your state attorney general.</p>
      </Block>

      <Block heading="8. How to make a request">
        <p>Email <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Privacy request')}`} className={linkCls}>{CONTACT.email}</a> with “Privacy request” in the subject line, or call {CONTACT.phone}. Tell us which right you want to use.</p>
        <p>To protect you, we will verify your identity by matching two or three pieces of information you give us against our records. We will only use that information to verify your request. You may use an authorized agent to make a request for you. We may ask the agent for proof of your permission and ask you to verify your identity directly.</p>
        <p>We will confirm receipt within 10 business days and respond within 45 days. If we need more time, up to another 45 days, we will tell you why. Requests are free unless they are clearly excessive or repetitive.</p>
      </Block>

      <Block heading="9. Emails and text messages">
        <p>If you join our email list or rewards program, we may send you news and offers. Every marketing email has an unsubscribe link, or you can contact us to stop them. You may still receive messages about an order or booking you made. Opting out never affects the service you receive.</p>
        <p>If we offer text messages and you opt in, you can reply STOP at any time to unsubscribe, or HELP for help. Message and data rates may apply.</p>
      </Block>

      <Block heading="10. Links and social media">
        <p>The Site links to services we do not control, such as Toast, Resy, Google Maps, and Instagram. Their own privacy policies apply when you use them. If you follow, like, or message us on social media, that platform may share information with us under its settings, and what you post may be public.</p>
      </Block>

      <Block heading="11. Security">
        <p>We use reasonable safeguards, including encrypted (HTTPS) connections and limited access, to protect personal information from loss, misuse, and unauthorized access. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>
      </Block>

      <Block heading="12. Children">
        <p>The Site is not directed to children under 16, and we do not knowingly collect personal information from them. If you believe a child under 16 has given us personal information, please contact us and we will promptly delete it. If you are a resident of Colorado, Delaware, or Montana and under 18, or of New Jersey and under 17, and we learn your age, we will delete your personal data or ask your parent or guardian for consent before processing it.</p>
      </Block>

      <Block heading="13. Accessibility of this policy">
        <p>If you need this policy in another format, such as large print or read aloud over the phone, please contact us.</p>
      </Block>

      <Block heading="14. Contact us">
        {contactLine}
        <p>{OWNER}, doing business as Binchoyaki.</p>
      </Block>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Terms">
      <p>These Terms of Service apply to binchoyaki.com (the “Site”), operated by {OWNER}, doing business as Binchoyaki (“we”, “us”, or “our”). By using the Site you agree to these terms. If you do not agree, please do not use the Site.</p>

      <Block heading="1. Menu, prices, and hours">
        <p>We work to keep menus, prices, and hours accurate, but they can change without notice, and items depend on availability. The prices and hours shown on our ordering and reservation pages, or confirmed by our staff, are the ones that apply. If we find a pricing error, we will contact you before charging the corrected amount.</p>
      </Block>

      <Block heading="2. Online orders">
        <p>Online orders are placed through Toast, and Toast’s terms also apply.</p>
        <H3>Cancellation</H3>
        <p>You can change or abandon your order any time before you submit payment. Once we confirm an order we start preparing it, so confirmed orders cannot be cancelled. If something is urgent, call us right away at {CONTACT.phone} and we will do what we can.</p>
        <H3>Refunds and problems with an order</H3>
        <p>If an order has missing, wrong, or unsatisfactory items, please contact us. We may offer a replacement item, a credit toward a future order, or a partial or full refund, at our discretion. Refunds go back to the payment method used for the order.</p>
        <H3>Availability, pickup, and delivery</H3>
        <p>All orders depend on availability. If an item is out of stock, we will contact you to discuss options. Estimated pickup or delivery times are given when you order. We make every effort to meet them but cannot guarantee them. Where delivery is offered, it is limited to an area around the restaurant, delivery fees may apply, and you can add instructions at checkout.</p>
      </Block>

      <Block heading="3. Reservations">
        <p>Reservations are made through Resy, and Resy’s terms and any cancellation or no-show policy shown at booking apply. If your plans change, please cancel or call us so we can offer the table to another guest.</p>
      </Block>

      <Block heading="4. Catering">
        <p>Catering orders are confirmed directly with our team by email. A gratuity is added to catering orders as listed on our catering menus. Prices may change without notice until your order is confirmed.</p>
      </Block>

      <Block heading="5. Gift cards and rewards">
        <p>Gift cards and the Bincho Bucks rewards program are provided through Toast. Gift cards are subject to California law and Toast’s terms, and are not redeemable for cash except where California law requires it. Rewards terms, including how points are earned and redeemed, are shown when you sign up and may change.</p>
      </Block>

      <Block heading="6. Text messages">
        <p>If we offer text messages and you opt in, you may receive offers, order updates, and other marketing messages. Message frequency varies, and message and data rates may apply. Reply STOP at any time to unsubscribe, and we will send one message confirming it. Reply HELP for help, or contact us. Carriers are not liable for delayed or undelivered messages. See our <a href={`${BASE}/privacy`} className={linkCls}>Privacy Policy</a> for how we handle your information.</p>
      </Block>

      <Block heading="7. Allergies and food safety">
        <p>Our kitchen handles common allergens, including shellfish, fish, soy, wheat, sesame, eggs, and dairy, and we cannot guarantee any dish is free of them. Please tell us about any allergy before you order. Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.</p>
      </Block>

      <Block heading="8. Using the Site">
        <p>Please do not misuse the Site, for example by trying to disrupt it, access it without permission, or copy it in bulk with automated tools. The text, photos, logo, and design on the Site belong to us or are used with permission, and you may not reuse them without our written consent.</p>
      </Block>

      <Block heading="9. Links to other sites">
        <p>The Site links to services we do not control, such as Toast, Resy, Google Maps, and Instagram. We are not responsible for their content, availability, or practices.</p>
      </Block>

      <Block heading="10. Disclaimer and limit of liability">
        <p>The Site is provided “as is” and “as available”. To the fullest extent allowed by law, we make no warranties about the Site and are not liable for indirect or consequential losses arising from its use. Nothing in these terms limits any rights you have under California consumer protection law that cannot be waived.</p>
      </Block>

      <Block heading="11. Governing law and changes">
        <p>These terms are governed by the laws of the State of California. Any dispute will be handled in the courts located in Sacramento County, California, unless the law requires otherwise. We may update these terms, and the date at the top shows the latest version.</p>
      </Block>

      <Block heading="12. Contact us">
        {contactLine}
      </Block>
    </LegalPage>
  );
}

export function Accessibility() {
  return (
    <LegalPage title="Accessibility">
      <p>Binchoyaki wants everyone to be able to find our menu, hours, and location, and to order or book a table with ease. Accessibility needs vary, and we are committed to improving the experience for every guest.</p>

      <Block heading="Our standard">
        <p>We aim for binchoyaki.com to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, the standard commonly used for the Americans with Disabilities Act (ADA). We test the Site with automated tools and by hand, including keyboard-only use, and we review it whenever we make changes.</p>
      </Block>

      <Block heading="What we have done">
        <List items={[
          'Every page can be used with a keyboard alone, with a visible focus outline and a “Skip to content” link.',
          'Text and buttons meet WCAG contrast requirements.',
          'Photos have text descriptions, and decorative images are hidden from screen readers.',
          'Pages are built with proper headings and landmarks so screen readers can move through them easily.',
          'You can zoom pages up to 200% without losing content.',
          'The Site respects the “reduce motion” setting on your device, and the moving photo strip on The Grill page has a pause button.',
          'Links that open another website say so for screen reader users.',
          'Phone numbers and email addresses are clickable, so you can reach us in one tap.',
        ]} />
      </Block>

      <Block heading="Known limitations">
        <p>Our menus are also offered as PDF downloads. They are tagged for screen readers, but some assistive technology may still find them harder to use than a web page. Our dinner and lunch menus can be read on our <a href={`${BASE}/menu`} className={linkCls}>Menu page</a>, where “Read as a list” shows everything in one simple list, and we are happy to read any menu to you or send it in another format.</p>
        <p>Online ordering, gift cards, rewards, and our email list run on Toast, and reservations run on Resy. Maps and social media come from Google and Instagram. These services are managed by those companies, and we cannot control how accessible they are, although we choose partners with accessibility in mind.</p>
      </Block>

      <Block heading="Another way to order or book">
        <p>If anything on the Site or our partners’ pages is hard to use, call us at <a href={CONTACT.phoneHref} className={linkCls}>{CONTACT.phone}</a> during opening hours and we will take your order, reservation, or catering request by phone, or answer any question about the menu.</p>
      </Block>

      <Block heading="Tell us about a problem">
        <p>If you run into an accessibility barrier, please email <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Accessibility feedback')}`} className={linkCls}>{CONTACT.email}</a> with “Accessibility” in the subject, or call us. Please tell us the page, what you were trying to do, and the device or assistive technology you use, if you are comfortable sharing it.</p>
        <p>We aim to reply within 2 business days, and we will work to fix the problem and help you in the meantime.</p>
        {contactLine}
      </Block>
    </LegalPage>
  );
}
