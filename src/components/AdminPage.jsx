import { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Check,
  Database,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_SITE_SETTINGS,
  createProgram,
  deleteProgram,
  fetchAllProgramsAdmin,
  fetchSiteSettings,
  saveSiteSettings,
  seedDefaultPrograms,
  updateProgram,
  uploadProgramImage,
} from '../lib/siteDataService';
import '../styles/admin.css';

const ADMIN_SESSION_KEY = 'hanpyeong_admin_authenticated';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD?.trim() || '';

const STATUS_OPTIONS = ['진행중', '예정', '종료'];

const EMPTY_PROGRAM_FORM = {
  id: null,
  title: '',
  category: '북토크·강연',
  status: '진행중',
  date_text: '',
  place: '',
  summary: '',
  description: '',
  link_url: '',
  image_url: '',
  sort_order: 1,
  is_visible: true,
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(() => {
    try {
      return Boolean(ADMIN_PASSWORD) && sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('programs');
  const [programs, setPrograms] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });

  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_PROGRAM_FORM);

  const programFileRef = useRef(null);
  const heroFileRef = useRef(null);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev.text === text ? { type: '', text: '' } : prev));
    }, 3500);
  };

  const loadAdminData = async () => {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    try {
      const [progList, siteCfg] = await Promise.all([
        fetchAllProgramsAdmin(),
        fetchSiteSettings(),
      ]);
      setPrograms(progList);
      setSettings(siteCfg);
    } catch (err) {
      showToast('error', err.message || '데이터를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated && isSupabaseConfigured) {
      loadAdminData();
    }
  }, [authenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!ADMIN_PASSWORD) {
      setLoginError('VITE_ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.');
      return;
    }
    if (passwordInput === ADMIN_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors in private mode
      }
      setAuthenticated(true);
      setPasswordInput('');
      setLoginError('');
    } else {
      setLoginError('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
    setAuthenticated(false);
  };

  const openNewForm = () => {
    const nextOrder =
      programs.length > 0 ? Math.max(...programs.map((p) => p.sort_order || 0)) + 1 : 1;
    setForm({ ...EMPTY_PROGRAM_FORM, sort_order: nextOrder });
    setEditorOpen(true);
  };

  const openEditForm = (item) => {
    setForm({
      id: item.id,
      title: item.title || '',
      category: item.category || '북토크·강연',
      status: item.status || '진행중',
      date_text: item.date_text || '',
      place: item.place || '',
      summary: item.summary || '',
      description: item.description || '',
      link_url: item.link_url || '',
      image_url: item.image_url || '',
      sort_order: item.sort_order ?? 1,
      is_visible: item.is_visible !== false,
    });
    setEditorOpen(true);
  };

  const handleProgramImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    try {
      const publicUrl = await uploadProgramImage(file, 'programs');
      setForm((prev) => ({ ...prev, image_url: publicUrl }));
      showToast('success', '이미지를 업로드했습니다.');
    } catch (err) {
      showToast('error', err.message || '이미지 업로드에 실패했습니다.');
    } finally {
      setUploading(false);
    }
  };

  const handleHeroImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    try {
      const publicUrl = await uploadProgramImage(file, 'hero');
      setSettings((prev) => ({ ...prev, hero_image_url: publicUrl }));
      showToast('success', '메인 대표 사진을 업로드했습니다. 저장 버튼을 눌러 반영하세요.');
    } catch (err) {
      showToast('error', err.message || '대표 사진 업로드에 실패했습니다.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProgram = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('error', '프로그램 제목을 입력해 주세요.');
      return;
    }

    setSaving(true);
    const payload = {
      title: form.title.trim(),
      category: form.category.trim() || '프로그램',
      status: form.status,
      date_text: form.date_text.trim() || '일정 확인 중',
      place: form.place.trim() || '추후 공지',
      summary: form.summary.trim(),
      description: form.description.trim(),
      link_url: form.link_url.trim(),
      image_url: form.image_url.trim(),
      sort_order: Number(form.sort_order) || 0,
      is_visible: Boolean(form.is_visible),
    };

    try {
      if (form.id) {
        const updated = await updateProgram(form.id, payload);
        setPrograms((prev) => prev.map((p) => (p.id === form.id ? updated : p)));
        showToast('success', '프로그램을 수정했습니다.');
      } else {
        const created = await createProgram(payload);
        setPrograms((prev) => [...prev, created]);
        showToast('success', '새 프로그램을 등록했습니다.');
      }
      setEditorOpen(false);
    } catch (err) {
      showToast('error', err.message || '저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (item, nextStatus) => {
    if (item.status === nextStatus) return;
    try {
      const updated = await updateProgram(item.id, { status: nextStatus });
      setPrograms((prev) => prev.map((p) => (p.id === item.id ? updated : p)));
      showToast('success', `상태를 '${nextStatus}'(으)로 변경했습니다.`);
    } catch (err) {
      showToast('error', err.message || '상태 변경에 실패했습니다.');
    }
  };

  const handleToggleVisible = async (item) => {
    const nextVisible = !item.is_visible;
    try {
      const updated = await updateProgram(item.id, { is_visible: nextVisible });
      setPrograms((prev) => prev.map((p) => (p.id === item.id ? updated : p)));
      showToast('success', nextVisible ? '홈페이지에 노출합니다.' : '홈페이지에서 숨겼습니다.');
    } catch (err) {
      showToast('error', err.message || '노출 설정 변경에 실패했습니다.');
    }
  };

  const handleDeleteProgram = async (item) => {
    if (!window.confirm(`"${item.title}" 항목을 정말 삭제할까요?`)) return;
    try {
      await deleteProgram(item.id);
      setPrograms((prev) => prev.filter((p) => p.id !== item.id));
      showToast('success', '프로그램을 삭제했습니다.');
    } catch (err) {
      showToast('error', err.message || '삭제에 실패했습니다.');
    }
  };

  const handleSeedPrograms = async () => {
    setSaving(true);
    try {
      const res = await seedDefaultPrograms();
      await loadAdminData();
      showToast('success', res.message);
    } catch (err) {
      showToast('error', err.message || '초기 데이터 등록에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await saveSiteSettings({
        notice_enabled: Boolean(settings.notice_enabled),
        notice_banner: settings.notice_banner.trim(),
        hero_headline: settings.hero_headline.trim(),
        hero_subline: settings.hero_subline.trim(),
        hero_image_url: settings.hero_image_url.trim(),
        about_title: settings.about_title.trim(),
        about_body: settings.about_body.trim(),
      });
      setSettings(saved);
      showToast('success', '공지 및 안내 문구를 저장했습니다.');
    } catch (err) {
      showToast('error', err.message || '설정 저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <Lock size={22} strokeWidth={1.75} />
          </div>
          <h1 className="admin-login-title">한평책빵 관리자</h1>
          <p className="admin-login-desc">
            프로그램 등록·수정 및 공지 문구 관리를 위해 비밀번호를 입력해 주세요.
          </p>

          {!ADMIN_PASSWORD && (
            <div className="admin-alert admin-alert--warn">
              <code>VITE_ADMIN_PASSWORD</code> 환경변수가 설정되지 않았습니다. <code>.env</code> 또는 Vercel 환경변수에 관리자 비밀번호를 등록해 주세요.
            </div>
          )}

          <form onSubmit={handleLogin} className="admin-login-form">
            <label htmlFor="admin-pw" className="admin-label">
              관리자 비밀번호
            </label>
            <input
              id="admin-pw"
              type="password"
              className="admin-input"
              placeholder="비밀번호 입력"
              value={passwordInput}
              onChange={(e) => {
                setPasswordInput(e.target.value);
                setLoginError('');
              }}
              autoFocus
            />
            {loginError && <p className="admin-error-text">{loginError}</p>}

            <button type="submit" className="admin-btn admin-btn--primary admin-btn--lg">
              로그인하기
            </button>
          </form>

          <a href="/" className="admin-back-link">
            <ArrowLeft size={15} />
            한평책빵 홈페이지로 돌아가기
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-container admin-header__inner">
          <div className="admin-header__left">
            <span className="admin-brand">한평책빵 관리자</span>
          </div>
          <div className="admin-header__actions">
            <a href="/" className="admin-btn admin-btn--outline">
              홈페이지 보기
            </a>
            <button type="button" className="admin-btn admin-btn--outline" onClick={handleLogout}>
              <LogOut size={15} />
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <main className="admin-container admin-main">
        {!isSupabaseConfigured && (
          <div className="admin-alert admin-alert--warn">
            <strong>Supabase 연결이 아직 완료되지 않았습니다.</strong>
            <br />
            <code>.env</code> 또는 Vercel 환경변수에 <code>VITE_SUPABASE_URL</code>,{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>를 입력하고 <code>supabase_setup.sql</code>을 실행하시면 등록·수정·이미지 업로드가 바로 동작합니다.
          </div>
        )}

        {toast.text && (
          <div
            className={`admin-toast ${
              toast.type === 'error' ? 'admin-toast--error' : 'admin-toast--success'
            }`}
            role="status"
          >
            {toast.text}
          </div>
        )}

        <div className="admin-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'programs'}
            className={`admin-tab ${activeTab === 'programs' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('programs')}
          >
            프로그램 · 행사 관리
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'settings'}
            className={`admin-tab ${activeTab === 'settings' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            공지 · 안내 문구 설정
          </button>
        </div>

        {activeTab === 'programs' && (
          <section aria-label="프로그램 관리">
            <div className="admin-toolbar">
              <div>
                <h1 className="admin-page-title">프로그램 · 행사 목록 ({programs.length}건)</h1>
                <p className="admin-page-sub">
                  상태 변경과 노출/숨김은 목록에서 바로 누르실 수 있습니다.
                </p>
              </div>
              <div className="admin-toolbar__btns">
                <button
                  type="button"
                  className="admin-btn admin-btn--outline admin-btn--lg"
                  onClick={handleSeedPrograms}
                  disabled={!isSupabaseConfigured || saving}
                >
                  <Database size={16} />
                  기본 프로그램 초기 등록
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--primary admin-btn--lg"
                  onClick={openNewForm}
                  disabled={!isSupabaseConfigured}
                >
                  <Plus size={18} />
                  새 프로그램 등록
                </button>
              </div>
            </div>

            {loading ? (
              <div className="admin-empty">목록을 불러오는 중입니다...</div>
            ) : programs.length === 0 ? (
              <div className="admin-empty">
                <p>등록된 프로그램이 아직 없습니다.</p>
                <p style={{ marginTop: '0.4rem' }}>
                  위의 <strong>기본 프로그램 초기 등록</strong> 버튼을 누르면 홈페이지에 있던 기본 6개 프로그램이 한 번에 들어갑니다.
                </p>
              </div>
            ) : (
              <div className="admin-list">
                {programs.map((item) => (
                  <article
                    key={item.id}
                    className={`admin-item-card ${!item.is_visible ? 'is-hidden-item' : ''}`}
                  >
                    <div className="admin-item-card__media">
                      {item.image_url ? (
                        <img src={item.image_url} alt={item.title} />
                      ) : (
                        <div className="admin-item-card__noimg">사진 없음</div>
                      )}
                    </div>

                    <div className="admin-item-card__content">
                      <div className="admin-item-card__badges">
                        <span className="admin-cat-chip">{item.category || '프로그램'}</span>
                        {!item.is_visible && <span className="admin-hidden-chip">숨김 중</span>}
                        <span className="admin-order-chip">순서 {item.sort_order ?? 0}</span>
                      </div>

                      <h2 className="admin-item-card__title">{item.title}</h2>

                      <div className="admin-item-card__meta">
                        <span>일시: {item.date_text || '일정 확인 중'}</span>
                        <span>장소·진행: {item.place || '추후 공지'}</span>
                      </div>

                      <div className="admin-item-card__controls">
                        <div className="admin-status-group" role="group" aria-label="상태 변경">
                          {STATUS_OPTIONS.map((st) => (
                            <button
                              key={st}
                              type="button"
                              className={`admin-status-btn ${
                                item.status === st ? `is-active is-${st}` : ''
                              }`}
                              onClick={() => handleQuickStatus(item, st)}
                            >
                              {st}
                            </button>
                          ))}
                        </div>

                        <div className="admin-item-card__actions">
                          <button
                            type="button"
                            className="admin-btn admin-btn--outline"
                            onClick={() => handleToggleVisible(item)}
                          >
                            {item.is_visible ? <Eye size={15} /> : <EyeOff size={15} />}
                            {item.is_visible ? '노출 중' : '숨김'}
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn--outline"
                            onClick={() => openEditForm(item)}
                          >
                            <Pencil size={15} />
                            수정
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn--danger"
                            onClick={() => handleDeleteProgram(item)}
                          >
                            <Trash2 size={15} />
                            삭제
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'settings' && (
          <section aria-label="공지 및 안내 문구 설정">
            <form onSubmit={handleSaveSettings} className="admin-settings-card">
              <h1 className="admin-page-title">공지 · 대표 문구 설정</h1>
              <p className="admin-page-sub" style={{ marginBottom: '1.5rem' }}>
                홈페이지 상단 공지 배너와 메인·소개 문구, 대표 사진을 수정할 수 있습니다.
              </p>

              <div className="admin-form-group">
                <label className="admin-checkbox-row">
                  <input
                    type="checkbox"
                    checked={Boolean(settings.notice_enabled)}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, notice_enabled: e.target.checked }))
                    }
                  />
                  <span>홈페이지 맨 위에 공지 배너 띄우기</span>
                </label>
              </div>

              <div className="admin-form-group">
                <label htmlFor="notice-banner" className="admin-label">
                  공지 배너 문구
                </label>
                <input
                  id="notice-banner"
                  type="text"
                  className="admin-input"
                  placeholder="예: 12월 인문콘서트 참가 신청이 진행 중입니다."
                  value={settings.notice_banner}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, notice_banner: e.target.value }))
                  }
                />
              </div>

              <div className="admin-divider" />

              <div className="admin-form-group">
                <label className="admin-label">메인 히어로 대표 사진</label>
                <input
                  ref={heroFileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleHeroImageUpload}
                />
                <div className="admin-upload-row">
                  {settings.hero_image_url ? (
                    <img
                      src={settings.hero_image_url}
                      alt="메인 대표 사진 미리보기"
                      className="admin-img-preview"
                    />
                  ) : (
                    <div className="admin-img-preview admin-img-preview--empty">
                      현재 대표 사진 비어 있음
                    </div>
                  )}
                  <div className="admin-upload-btns">
                    <button
                      type="button"
                      className="admin-btn admin-btn--outline admin-btn--lg"
                      onClick={() => heroFileRef.current?.click()}
                      disabled={!isSupabaseConfigured || uploading}
                    >
                      <ImagePlus size={17} />
                      {uploading ? '업로드 중...' : '사진 선택해 올리기'}
                    </button>
                    {settings.hero_image_url && (
                      <button
                        type="button"
                        className="admin-btn admin-btn--outline"
                        onClick={() => setSettings((prev) => ({ ...prev, hero_image_url: '' }))}
                      >
                        사진 비우기
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="admin-form-group">
                <label htmlFor="hero-headline" className="admin-label">
                  메인 큰 소개 문구
                </label>
                <textarea
                  id="hero-headline"
                  rows={2}
                  className="admin-textarea"
                  value={settings.hero_headline}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, hero_headline: e.target.value }))
                  }
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="hero-subline" className="admin-label">
                  메인 보조 소개 문구
                </label>
                <textarea
                  id="hero-subline"
                  rows={2}
                  className="admin-textarea"
                  value={settings.hero_subline}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, hero_subline: e.target.value }))
                  }
                />
              </div>

              <div className="admin-divider" />

              <div className="admin-form-group">
                <label htmlFor="about-title" className="admin-label">
                  소개 섹션 제목
                </label>
                <input
                  id="about-title"
                  type="text"
                  className="admin-input"
                  value={settings.about_title}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, about_title: e.target.value }))
                  }
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="about-body" className="admin-label">
                  소개 섹션 본문 (빈 줄로 문단 구분)
                </label>
                <textarea
                  id="about-body"
                  rows={5}
                  className="admin-textarea"
                  value={settings.about_body}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, about_body: e.target.value }))
                  }
                />
              </div>

              <div className="admin-form-submit">
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary admin-btn--lg"
                  disabled={!isSupabaseConfigured || saving}
                >
                  <Save size={17} />
                  {saving ? '저장하는 중...' : '변경 내용 저장하기'}
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      {editorOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={form.id ? '프로그램 수정' : '새 프로그램 등록'}
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2>{form.id ? '프로그램 수정하기' : '새 프로그램 등록하기'}</h2>
              <button
                type="button"
                className="admin-icon-close"
                aria-label="창 닫기"
                onClick={() => setEditorOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProgram} className="admin-modal__body">
              <div className="admin-form-group">
                <label className="admin-label">프로그램 사진</label>
                <input
                  ref={programFileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleProgramImageUpload}
                />
                <div className="admin-upload-row">
                  {form.image_url ? (
                    <img
                      src={form.image_url}
                      alt="프로그램 미리보기"
                      className="admin-img-preview"
                    />
                  ) : (
                    <div className="admin-img-preview admin-img-preview--empty">미리보기</div>
                  )}
                  <div className="admin-upload-btns">
                    <button
                      type="button"
                      className="admin-btn admin-btn--outline admin-btn--lg"
                      onClick={() => programFileRef.current?.click()}
                      disabled={uploading}
                    >
                      <ImagePlus size={17} />
                      {uploading ? '사진 올리는 중...' : '사진 파일 선택'}
                    </button>
                    {form.image_url && (
                      <button
                        type="button"
                        className="admin-btn admin-btn--outline"
                        onClick={() => setForm((prev) => ({ ...prev, image_url: '' }))}
                      >
                        사진 빼기
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-title" className="admin-label">
                  제목 *
                </label>
                <input
                  id="prog-title"
                  type="text"
                  className="admin-input"
                  placeholder="예: 2026 한평책빵 인문학 특강"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="admin-form-group">
                <span className="admin-label">진행 상태</span>
                <div className="admin-status-group admin-status-group--lg">
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`admin-status-btn admin-status-btn--lg ${
                        form.status === st ? `is-active is-${st}` : ''
                      }`}
                      onClick={() => setForm((prev) => ({ ...prev, status: st }))}
                    >
                      {form.status === st && <Check size={15} />}
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div className="admin-form-group">
                  <label htmlFor="prog-category" className="admin-label">
                    분류
                  </label>
                  <input
                    id="prog-category"
                    type="text"
                    className="admin-input"
                    placeholder="북토크·강연 / 인문콘서트 등"
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="prog-order" className="admin-label">
                    노출 순서 (작은 숫자가 앞)
                  </label>
                  <input
                    id="prog-order"
                    type="number"
                    className="admin-input"
                    value={form.sort_order}
                    onChange={(e) => setForm((prev) => ({ ...prev, sort_order: e.target.value }))}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-date" className="admin-label">
                  일시 (모르면 비워두시면 &lsquo;일정 확인 중&rsquo;으로 표시)
                </label>
                <input
                  id="prog-date"
                  type="text"
                  className="admin-input"
                  placeholder="예: 2026. 12. 13 (일) 15:00"
                  value={form.date_text}
                  onChange={(e) => setForm((prev) => ({ ...prev, date_text: e.target.value }))}
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-place" className="admin-label">
                  장소 · 진행자 (모르면 &lsquo;추후 공지&rsquo;로 표시)
                </label>
                <input
                  id="prog-place"
                  type="text"
                  className="admin-input"
                  placeholder="예: 가톨릭문화원 아트센터 · 신혜림 작가"
                  value={form.place}
                  onChange={(e) => setForm((prev) => ({ ...prev, place: e.target.value }))}
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-link" className="admin-label">
                  신청 / 상세 보기 링크 URL
                </label>
                <input
                  id="prog-link"
                  type="url"
                  className="admin-input"
                  placeholder="https://smartstore.naver.com/hanpyeongchaegppang"
                  value={form.link_url}
                  onChange={(e) => setForm((prev) => ({ ...prev, link_url: e.target.value }))}
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-summary" className="admin-label">
                  한 줄 메모 (선택)
                </label>
                <input
                  id="prog-summary"
                  type="text"
                  className="admin-input"
                  placeholder="관리자 참고용 또는 짧은 요약"
                  value={form.summary}
                  onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="prog-desc" className="admin-label">
                  상세 안내 (선택)
                </label>
                <textarea
                  id="prog-desc"
                  rows={3}
                  className="admin-textarea"
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-checkbox-row">
                  <input
                    type="checkbox"
                    checked={Boolean(form.is_visible)}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, is_visible: e.target.checked }))
                    }
                  />
                  <span>홈페이지에 바로 노출하기</span>
                </label>
              </div>

              <div className="admin-modal__footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--outline admin-btn--lg"
                  onClick={() => setEditorOpen(false)}
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary admin-btn--lg"
                  disabled={saving || uploading}
                >
                  <Save size={17} />
                  {saving ? '저장 중...' : form.id ? '수정 완료' : '등록하기'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

