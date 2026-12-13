import { supabase, isSupabaseConfigured } from './supabase';
import { SITE_CONFIG } from '../data/siteConfig';
import { PROGRAMS_DATA } from '../data/programsData';
import { ABOUT_DATA } from '../data/aboutData';

export const DEFAULT_SITE_SETTINGS = {
  id: 'default',
  notice_enabled: false,
  notice_banner: '',
  hero_headline: SITE_CONFIG.hero.headline,
  hero_subline: SITE_CONFIG.hero.subline,
  hero_image_url: SITE_CONFIG.hero.imageSrc,
  about_title: ABOUT_DATA.title,
  about_body: ABOUT_DATA.paragraphs.join('\n\n'),
};

function inferLinkLabel(linkUrl) {
  if (!linkUrl) return '자세히 보기';
  if (linkUrl.includes('smartstore.naver.com')) return '스마트스토어에서 보기';
  if (linkUrl.includes('instagram.com')) return '인스타그램에서 소식 보기';
  if (linkUrl.includes('cafe.naver.com')) return '네이버 카페 소식 보기';
  if (linkUrl.includes('blog.naver.com')) return '블로그 기록 보기';
  return '신청 · 상세 보기';
}

export function mapDbProgramToCard(row) {
  const linkUrl = row.link_url || '';
  return {
    id: row.id,
    status: row.status || '진행중',
    category: row.category || '프로그램',
    title: row.title || '',
    date: row.date_text || '일정 확인 중',
    placeAndHost: row.place || '추후 공지',
    summary: row.summary || '',
    description: row.description || '',
    image: row.image_url || '',
    imageAlt: row.title || '한평책빵 프로그램',
    linkLabel: inferLinkLabel(linkUrl),
    linkUrl,
    sortOrder: row.sort_order ?? 0,
    isVisible: row.is_visible !== false,
  };
}

export const DEFAULT_SEED_PROGRAMS = PROGRAMS_DATA.items.map((item, idx) => ({
  title: item.title,
  category: item.status === '종료' ? '지난 프로그램' : '북토크·강연',
  status: item.status,
  date_text: item.date,
  place: item.placeAndHost,
  summary: item.summary || '',
  description: item.description || '',
  link_url: item.linkUrl,
  image_url: item.image,
  sort_order: idx + 1,
  is_visible: true,
}));

export async function fetchPublicPrograms() {
  if (!isSupabaseConfigured || !supabase) {
    return PROGRAMS_DATA.items;
  }

  try {
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return PROGRAMS_DATA.items;
    }

    return data.map(mapDbProgramToCard);
  } catch {
    return PROGRAMS_DATA.items;
  }
}

export async function fetchSiteSettings() {
  if (!isSupabaseConfigured || !supabase) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_SITE_SETTINGS;
    }

    return {
      id: data.id || 'default',
      notice_enabled: Boolean(data.notice_enabled),
      notice_banner: data.notice_banner || '',
      hero_headline: data.hero_headline || DEFAULT_SITE_SETTINGS.hero_headline,
      hero_subline: data.hero_subline || DEFAULT_SITE_SETTINGS.hero_subline,
      hero_image_url:
        typeof data.hero_image_url === 'string' && data.hero_image_url.trim()
          ? data.hero_image_url
          : DEFAULT_SITE_SETTINGS.hero_image_url,
      about_title: data.about_title || DEFAULT_SITE_SETTINGS.about_title,
      about_body: data.about_body || DEFAULT_SITE_SETTINGS.about_body,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

/* =========================================================
   ADMIN CRUD FUNCTIONS
   ========================================================= */
function ensureSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 아직 설정되지 않았습니다.'
    );
  }
}

export async function fetchAllProgramsAdmin() {
  ensureSupabase();
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function createProgram(payload) {
  ensureSupabase();
  const { data, error } = await supabase
    .from('programs')
    .insert([payload])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateProgram(id, payload) {
  ensureSupabase();
  const { data, error } = await supabase
    .from('programs')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteProgram(id) {
  ensureSupabase();
  const { error } = await supabase.from('programs').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function seedDefaultPrograms() {
  ensureSupabase();
  const existing = await fetchAllProgramsAdmin();
  const existingTitles = new Set(existing.map((p) => p.title));
  const missing = DEFAULT_SEED_PROGRAMS.filter((p) => !existingTitles.has(p.title));

  if (missing.length === 0) {
    return { insertedCount: 0, message: '이미 기본 프로그램이 모두 등록되어 있습니다.' };
  }

  const { error } = await supabase.from('programs').insert(missing);
  if (error) throw new Error(error.message);

  return {
    insertedCount: missing.length,
    message: `기본 프로그램 ${missing.length}건을 등록했습니다.`,
  };
}

export async function saveSiteSettings(payload) {
  ensureSupabase();
  const { data, error } = await supabase
    .from('site_settings')
    .upsert([{ id: 'default', ...payload }], { onConflict: 'id' })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function uploadProgramImage(file, folder = 'programs') {
  ensureSupabase();
  if (!file) throw new Error('업로드할 이미지 파일을 선택해 주세요.');
  if (!file.type.startsWith('image/')) {
    throw new Error('이미지 파일(JPG, PNG, WEBP 등)만 업로드할 수 있습니다.');
  }

  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const uniqueName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext || 'jpg'}`;

  const { error: uploadError } = await supabase.storage
    .from('program-images')
    .upload(uniqueName, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from('program-images').getPublicUrl(uniqueName);
  if (!data?.publicUrl) {
    throw new Error('업로드된 이미지 URL을 가져오지 못했습니다.');
  }
  return data.publicUrl;
}

