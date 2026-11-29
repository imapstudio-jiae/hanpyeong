import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Header({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) {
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#main" className="brand-logo" aria-label="한평책빵 메인으로 이동">
            <img
              src={SITE_CONFIG.logoSrc}
              alt={SITE_CONFIG.logoAlt}
              className="brand-logo__mark"
            />
            <span className="brand-logo__text">
              <span className="brand-logo__ko">{SITE_CONFIG.brandNameKo}</span>
              <span className="brand-logo__en">{SITE_CONFIG.brandNameEn}</span>
            </span>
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

          <a
            href={SITE_CONFIG.smartstoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            스마트스토어
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>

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
        <div className="mobile-drawer" role="dialog" aria-label="모바일 내비게이션">
          <nav className="mobile-drawer__nav">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-drawer__link"
                onClick={handleNavClick}
              >
                <span>{item.label}</span>
                <span className="mobile-drawer__sub">{item.labelKo}</span>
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
              한평책빵 스마트스토어 바로가기
              <ArrowUpRight size={16} />
            </a>
            <a href="mailto:hanpyeong01@naver.com" className="btn btn--outline">
              hanpyeong01@naver.com
            </a>
          </div>
        </div>
      )}
    </>
  );
}

