import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#main" className="footer-logo">
              <img
                src={SITE_CONFIG.logoSrc}
                alt={SITE_CONFIG.logoAlt}
                className="footer-logo__mark"
              />
              <span className="brand-logo__text">
                <span className="brand-logo__ko" style={{ color: 'var(--color-bg-main)' }}>
                  {SITE_CONFIG.brandNameKo}
                </span>
                <span className="brand-logo__en" style={{ color: 'rgba(244, 242, 246, 0.65)' }}>
                  {SITE_CONFIG.brandNameEn}
                </span>
              </span>
            </a>
            <p className="footer-brand-desc">{SITE_CONFIG.identity}</p>
          </div>

          <div>
            <h2 className="footer-heading">SITEMAP</h2>
            <ul className="footer-links">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    {item.label} · {item.labelKo}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.smartstoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  스마트스토어 <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">OFFICIAL CHANNELS</h2>
            <ul className="footer-links">
              {SITE_CONFIG.channels.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={ch.href}
                    target={ch.id === 'email' ? undefined : '_blank'}
                    rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    <span>{ch.name}:</span>
                    <span style={{ opacity: 0.78 }}>{ch.value}</span>
                    {ch.id !== 'email' && <ArrowUpRight size={13} />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2014–2026 HANPYEONG BOOKBANG (한평책빵). All rights reserved.</span>
          <span>책과 작가의 확장을 기획합니다 · hanpyeong01@naver.com</span>
        </div>
      </div>
    </footer>
  );
}

