import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Header({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 720) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="brand-logo" aria-label="한평책빵 처음으로">
            <img
              src={SITE_CONFIG.logoMarkSrc}
              alt={SITE_CONFIG.logoAlt}
              className="brand-logo__mark"
            />
            <span className="brand-logo__name">{SITE_CONFIG.brandName}</span>
          </a>

          <nav className="desktop-nav" aria-label="주 메뉴">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`desktop-nav__link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="모바일 메뉴">
          <nav className="mobile-drawer__nav">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-drawer__link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href={SITE_CONFIG.smartstoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              스마트스토어 바로가기
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="btn btn--outline">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
