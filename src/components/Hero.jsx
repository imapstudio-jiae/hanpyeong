import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const IS_DEV = import.meta.env.DEV;

export default function Hero({ settings }) {
  const { hero } = SITE_CONFIG;
  const headline = settings?.hero_headline || hero.headline;
  const subline = settings?.hero_subline || hero.subline;
  const externalImageSrc = settings?.hero_image_url || hero.imageSrc;
  const isPoster = hero.imageFit === 'contain';

  const [previewSrc, setPreviewSrc] = useState(externalImageSrc);
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    setPreviewSrc(externalImageSrc);
  }, [externalImageSrc]);

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage('이미지 파일(JPG, PNG, WEBP 등)만 선택할 수 있습니다.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== 'string') return;

      setPreviewSrc(dataUrl);
      setStatusMessage('');

      if (!IS_DEV) return;

      setIsSaving(true);
      try {
        const res = await fetch('/api/dev-hero-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileName: file.name, dataUrl }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || '저장에 실패했습니다.');
        }
        setPreviewSrc(`${data.imageSrc}?t=${Date.now()}`);
        setStatusMessage('대표 사진이 public/images/에 저장되었습니다.');
      } catch (err) {
        setStatusMessage(err.message || '사진 저장 중 오류가 발생했습니다.');
      } finally {
        setIsSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFileSelect(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleClearImage = async () => {
    setPreviewSrc('');
    setStatusMessage('');
    if (!IS_DEV) return;

    setIsSaving(true);
    try {
      const res = await fetch('/api/dev-hero-image', { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || '삭제에 실패했습니다.');
      }
      setStatusMessage('대표 사진을 비웠습니다.');
    } catch (err) {
      setStatusMessage(err.message || '사진 비우기 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const openPicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 className="hero-title" style={{ whiteSpace: 'pre-line' }}>
              {headline}
            </h1>
            <p className="hero-subtitle">{subline}</p>
            <div className="hero-actions">
              <a href={hero.ctaHref} className="btn btn--primary">
                {hero.ctaLabel}
                <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="hero-media">
            {IS_DEV && (
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={handleInputChange}
              />
            )}

            {previewSrc ? (
              <figure>
                <div className={`media-box ${isPoster ? 'media-box--poster media-box--hero-poster' : ''}`}>
                  <img
                    src={previewSrc}
                    alt={hero.imageAlt || '한평책빵 대표 현장 사진'}
                    className={isPoster ? 'img--contain' : ''}
                  />
                </div>

                {(hero.imageCaption || IS_DEV) && (
                  <div className="hero-media__footer">
                    <span className="hero-media__caption">
                      {statusMessage || hero.imageCaption}
                    </span>

                    {IS_DEV && (
                      <div className="hero-media__tools">
                        <button
                          type="button"
                          className="hero-tool-btn"
                          onClick={openPicker}
                          disabled={isSaving}
                        >
                          <RefreshCw size={13} strokeWidth={1.75} />
                          사진 바꾸기
                        </button>
                        <button
                          type="button"
                          className="hero-tool-btn"
                          onClick={handleClearImage}
                          disabled={isSaving}
                        >
                          <Trash2 size={13} strokeWidth={1.75} />
                          비우기
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </figure>
            ) : IS_DEV ? (
              <div>
                <button
                  type="button"
                  className={`hero-upload-zone ${isDragging ? 'is-dragging' : ''}`}
                  onClick={openPicker}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  disabled={isSaving}
                >
                  <ImagePlus size={26} strokeWidth={1.5} className="hero-upload-zone__icon" />
                  <span className="hero-upload-zone__title">
                    {isSaving ? '사진을 저장하는 중...' : '대표 사진 올리기'}
                  </span>
                  <span className="hero-upload-zone__hint">
                    클릭하거나 사진 파일을 끌어다 놓으세요 (JPG · PNG · WEBP)
                  </span>
                </button>
                {statusMessage && <p className="hero-upload-status">{statusMessage}</p>}
              </div>
            ) : (
              <div className="hero-media--empty" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
