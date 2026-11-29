import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Hero() {
  const { hero, corePillars } = SITE_CONFIG;
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (hero.videoSrc || hero.slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % hero.slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [hero.videoSrc, hero.slides.length]);

  const activeSlide = hero.slides[slideIdx] || hero.slides[0];

  return (
    <section id="main" className="hero-section">
      <div className="container">
        <div className="hero-issue-bar">
          <span className="hero-issue-bar__vol">{SITE_CONFIG.issueLabel}</span>
          <span>{SITE_CONFIG.foundedLabel}</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <div>
              <span className="eyebrow">HANPYEONG BOOKBANG</span>
              <h1 className="hero-title">
                책과 작가의
                <br />
                <span className="hero-title__accent">확장을</span> 기획합니다.
              </h1>
              <p className="hero-subtitle">{SITE_CONFIG.subCopy}</p>
              <p className="hero-identity">{SITE_CONFIG.identity}</p>
            </div>

            <div className="hero-actions">
              <a href="#project" className="btn btn--primary">
                기획 프로젝트 보기
                <ArrowDownRight size={16} strokeWidth={1.75} />
              </a>
              <a href="#contact" className="btn btn--outline">
                협업 및 강연 문의
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-stage">
              {hero.videoSrc ? (
                <video
                  className="hero-stage__video"
                  src={hero.videoSrc}
                  poster={hero.posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                hero.slides.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`hero-stage__slide ${idx === slideIdx ? 'is-active' : ''}`}
                  />
                ))
              )}

              <div className="hero-stage__scrim" />

              {!hero.videoSrc && activeSlide && (
                <div className="hero-stage__overlay">
                  <div>
                    <div className="hero-stage__caption-kicker">{activeSlide.kicker}</div>
                    <div className="hero-stage__caption-title">{activeSlide.title}</div>
                  </div>
                  <div className="hero-stage__controls" aria-label="대표 사진 전환">
                    {hero.slides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        aria-label={`${idx + 1}번 현장 사진 보기`}
                        className={`hero-slide-dot ${idx === slideIdx ? 'is-active' : ''}`}
                        onClick={() => setSlideIdx(idx)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4대 핵심 사업 바로가기 카드 */}
        <div className="core-pillars" aria-label="4대 핵심 사업 바로가기">
          {corePillars.map((pillar) => (
            <a
              key={pillar.number}
              href={`#${pillar.targetId}`}
              className="core-pillar-card"
            >
              <div className="core-pillar-card__top">
                <span className="core-pillar-card__num">{pillar.number}</span>
                <ArrowUpRight size={18} strokeWidth={1.6} className="core-pillar-card__arrow" />
              </div>
              <div>
                <h2 className="core-pillar-card__title">{pillar.title}</h2>
                <p className="core-pillar-card__desc">{pillar.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

