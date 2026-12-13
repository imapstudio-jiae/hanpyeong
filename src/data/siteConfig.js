/**
 * 한평책빵 기본 설정 및 공식 채널 정보
 */
export const SITE_CONFIG = {
  brandName: '한평책빵',
  logoSrc: '/images/logo.jpg',
  logoAlt: '한평책빵 로고',

  // 단순한 4개 상단 메뉴
  navItems: [
    { id: 'about', label: '소개' },
    { id: 'programs', label: '프로그램' },
    { id: 'activities', label: '지난 활동' },
    { id: 'contact', label: '스토어·문의' },
  ],

  hero: {
    headline: '책을 매개로 사람과 이야기를 잇는\n작은 기획 공간, 한평책빵',
    subline:
      '2014년 서울광장 한평시민책시장에서 출발해 강연, 북토크, 낭독회, 출판·문화 기획을 이어가고 있습니다.',
    ctaLabel: '진행 중인 프로그램 보기',
    ctaHref: '#programs',
    imageSrc: '/images/hp/hp-hero-2026-12-talk.jpg',
    imageAlt: '책장 가득한 북카페에서 열린 《요즘 어때》 북토크, 객석에 앉은 사람들',
    imageCaption: '2026년 12월, 논현동 북카페 레벤에서 열린 《요즘 어때》 북토크',
  },

  email: 'hanpyeong01@naver.com',
  smartstoreUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
  kakaoUrl: 'http://pf.kakao.com/_UHRfj',

  // 푸터 및 문의 안내 공식 채널 (기존 URL 유지)
  channels: [
    {
      id: 'instagram',
      label: '인스타그램',
      href: 'https://www.instagram.com/book1kr/',
    },
    {
      id: 'blog',
      label: '네이버 블로그',
      href: 'https://blog.naver.com/soona313',
    },
    {
      id: 'smartstore',
      label: '스마트스토어',
      href: 'https://smartstore.naver.com/hanpyeongchaegppang',
    },
    {
      id: 'kakao',
      label: '카카오채널',
      href: 'http://pf.kakao.com/_UHRfj',
    },
    {
      id: 'cafe',
      label: '네이버 카페',
      href: 'https://cafe.naver.com/hanpyongchaekppang',
    },
    {
      id: 'email',
      label: 'hanpyeong01@naver.com',
      href: 'mailto:hanpyeong01@naver.com',
      isEmail: true,
    },
  ],
};
