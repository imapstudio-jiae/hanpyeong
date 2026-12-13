import {
  Instagram,
  BookOpen,
  ShoppingBag,
  MessageCircle,
  Coffee,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const CHANNEL_ICONS = {
  instagram: Instagram,
  blog: BookOpen,
  smartstore: ShoppingBag,
  kakao: MessageCircle,
  cafe: Coffee,
  email: Mail,
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand-logo">
              <img
                src={SITE_CONFIG.logoSrc}
                alt={SITE_CONFIG.logoAlt}
                className="brand-logo__mark"
              />
              <span className="brand-logo__name">{SITE_CONFIG.brandName}</span>
            </a>
            <p className="footer-brand__desc">
              2014년 서울광장 책시장에서 출발해 책과 작가, 독자를 잇는 콘텐츠 기획 스튜디오입니다.
            </p>
          </div>

          <nav className="footer-channels" aria-label="한평책빵 공식 채널">
            {SITE_CONFIG.channels.map((ch) => {
              const Icon = CHANNEL_ICONS[ch.id] || BookOpen;
              return (
                <a
                  key={ch.id}
                  href={ch.href}
                  target={ch.isEmail ? undefined : '_blank'}
                  rel={ch.isEmail ? undefined : 'noopener noreferrer'}
                  className="footer-channel-link"
                >
                  <Icon size={15} strokeWidth={1.75} />
                  <span>{ch.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2014–2026 한평책빵. All rights reserved.</span>
          <span>book1.kr</span>
        </div>
      </div>
    </footer>
  );
}
