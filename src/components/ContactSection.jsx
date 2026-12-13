import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section--ivory">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">스토어 · 문의</h2>
          <p className="section-desc">
            프로그램 신청 및 도서 구매는 네이버 스마트스토어에서, 강연·출판 협업 문의는 이메일과 카카오톡 채널로 연락해 주세요.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div>
              <h3 className="contact-card__title">한평책빵 스마트스토어</h3>
              <p className="contact-card__desc">
                현재 모집 중인 강연·프로그램 신청과 한평책빵의 추천 도서 및 굿즈를 확인하실 수 있습니다.
              </p>
            </div>
            <div className="contact-card__actions">
              <a
                href={SITE_CONFIG.smartstoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <ShoppingBag size={16} strokeWidth={1.75} />
                스마트스토어 바로가기
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div>
              <h3 className="contact-card__title">협업 · 강연 문의</h3>
              <p className="contact-card__desc">
                출판기획, 저자 강연, 북토크, 문화교육 프로그램 제안은 아래 이메일 또는 카카오톡 채널로 보내주세요.
              </p>
            </div>
            <div className="contact-card__actions">
              <div className="contact-email-box">
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                  {copied ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Check size={12} /> 복사됨
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Copy size={12} /> 복사
                    </span>
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <MessageCircle size={16} strokeWidth={1.75} />
                카카오톡 채널 문의
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
