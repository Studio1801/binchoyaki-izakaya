import { BASE, CONTACT, LINKS } from '@/lib/site';
import logo from '@assets/binchoyaki/logo-light.png';

export const external = { target: '_blank', rel: 'noreferrer' } as const;

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href={BASE + '/'} className={footer ? 'brand footer-brand' : 'brand nav-brand'} aria-label="Binchoyaki home">
      <img src={logo} alt="" width="320" height="172" loading={footer ? 'lazy' : 'eager'} />
    </a>
  );
}

export function SiteNav() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <nav aria-label="Main navigation" className="rail main-nav">
        <Brand />
        <div className="nav-middle"><a href={BASE + '/#menu'}>Menu</a><a href={BASE + '/catering'}>Catering</a><a href={BASE + '/#visit'}>Visit</a></div>
        <div className="nav-actions"><a href={LINKS.order} {...external}>Order online<span className="sr-only"> (new tab)</span></a><a className="action" href={LINKS.reserve} {...external}>Reserve<span className="sr-only"> (new tab)</span></a></div>
      </nav>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="rail footer-content">
      <Brand footer />
      <div className="footer-links">
        <a href={LINKS.instagram} {...external}>Instagram</a><a href={LINKS.giftCardBalance} {...external}>Gift cards</a><a href={LINKS.rewards} {...external}>Bincho Bucks</a><a href={LINKS.emailSignup} {...external}>Email list</a>
      </div>
      <div className="footer-links legal-links">
        <a href={BASE + '/privacy'}>Privacy</a><a href={BASE + '/terms'}>Terms</a><a href={BASE + '/accessibility'}>Accessibility</a><a href={`mailto:${CONTACT.email}`}>Contact</a>
      </div>
      <div className="footer-meta"><span>© {new Date().getFullYear()} Takehara Concepts INC.</span><span>Studio 1801</span></div>
    </div>
  </footer>;
}
