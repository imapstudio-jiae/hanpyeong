import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const INITIAL_FORM = {
  name: '',
  organization: '',
  email: '',
  category: '출판기획 · 작가 에이전시',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copiedId, setCopiedId] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [formError, setFormError] = useState('');

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 2200);
    } catch {
      // Fallback for non-secure contexts
      setCopiedId('');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('성함(담당자명), 회신 이메일, 문의 내용은 필수 입력 항목입니다.');
      return;
    }

    const subject = `[한평책빵 협업 문의] ${form.category} — ${form.name}${
      form.organization ? ` (${form.organization})` : ''
    }`;
    const bodyText = [
      `• 성함/담당자: ${form.name}`,
      `• 소속/기관명: ${form.organization || '개인/미기재'}`,
      `• 회신 이메일: ${form.email}`,
      `• 문의 분야: ${form.category}`,
      '',
      '[문의 내용]',
      form.message,
    ].join('\n');

    const mailtoHref = `mailto:hanpyeong01@naver.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedPayload({
      subject,
      bodyText,
      mailtoHref,
    });
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="section section--sub">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">CONTACT & CHANNELS</span>
            <h2 className="section-title">
              함께 만들 책과 자리를
              <br />
              이야기해 주세요
            </h2>
            <p className="section-lead">
              출판기획, 작가 강연·북토크 섭외, 도서 마케팅, 기관·지자체 문화교육 프로그램 등
              어떤 제안이든 편하게 남겨주세요. 공식 채널을 통해 빠르게 소통합니다.
            </p>

            <ul className="channel-list" aria-label="한평책빵 공식 채널 목록">
              {SITE_CONFIG.channels.map((ch) => (
                <li key={ch.id} className="channel-item">
                  <a
                    href={ch.href}
                    target={ch.id === 'email' ? undefined : '_blank'}
                    rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="channel-item__left"
                  >
                    <span className="channel-item__label">{ch.label} · {ch.name}</span>
                    <span className="channel-item__value">{ch.value}</span>
                  </a>

                  <div className="channel-item__actions">
                    {ch.copyable && (
                      <button
                        type="button"
                        className="copy-pill"
                        onClick={() => handleCopy(ch.value, ch.id)}
                      >
                        {copiedId === ch.id ? '복사됨' : '복사'}
                      </button>
                    )}
                    <a
                      href={ch.href}
                      target={ch.id === 'email' ? undefined : '_blank'}
                      rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={`${ch.name} 열기`}
                    >
                      <ArrowUpRight size={17} strokeWidth={1.75} />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-form-box">
            <h3 className="contact-form-box__title">협업 및 프로젝트 문의서</h3>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    성함 / 담당자명 <span>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="예: 김OO"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-org" className="form-label">
                    소속 / 출판사 / 기관명
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    className="form-input"
                    placeholder="예: OO도서관 / OO출판사"
                    value={form.organization}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    회신받으실 이메일 <span>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-category" className="form-label">
                    문의 분야
                  </label>
                  <select
                    id="contact-category"
                    name="category"
                    className="form-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="출판기획 · 작가 에이전시">출판기획 · 작가 에이전시</option>
                    <option value="도서 홍보 · 마케팅">도서 홍보 · 마케팅</option>
                    <option value="교육 · 독서 프로그램">교육 · 독서 프로그램</option>
                    <option value="문화예술 · 커뮤니티 기획">문화예술 · 커뮤니티 기획</option>
                    <option value="기타 협업 제안">기타 협업 제안</option>
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message" className="form-label">
                    문의 내용 (일정, 대상, 예산 범위 등) <span>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="기획하고자 하는 책, 행사, 강연 또는 프로그램에 대해 편하게 적어주세요."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {formError && (
                <p style={{ color: 'var(--color-coral-dark)', fontSize: '0.86rem', marginTop: '1rem' }}>
                  {formError}
                </p>
              )}

              <div className="form-submit-row">
                <span className="form-note">
                  제출 시 공식 메일(hanpyeong01@naver.com) 발송 창이 열립니다.
                </span>
                <button type="submit" className="btn btn--primary">
                  문의 메일 작성하기
                  <Send size={15} strokeWidth={1.75} />
                </button>
              </div>
            </form>

            {submittedPayload && (
              <div className="form-feedback" role="status">
                <strong>문의 내용이 준비되었습니다.</strong>
                <br />
                사용 중인 기기에 기본 메일 앱이 연결되어 있지 않다면 아래 버튼으로 문의 본문을
                복사해 <strong>hanpyeong01@naver.com</strong> 또는 카카오톡 채널로 바로 전달하실 수
                있습니다.
                <div className="form-feedback__actions">
                  <button
                    type="button"
                    className="btn btn--outline"
                    style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
                    onClick={() => handleCopy(submittedPayload.bodyText, 'form-body')}
                  >
                    {copiedId === 'form-body' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedId === 'form-body' ? '문의 본문 복사 완료' : '문의 본문 복사하기'}
                  </button>
                  <a
                    href="http://pf.kakao.com/_UHRfj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--coral"
                    style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
                  >
                    카카오톡 채널로 문의하기
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

