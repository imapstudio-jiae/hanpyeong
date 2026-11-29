/**
 * ============================================================================
 * [수정 가이드] 한평책빵 사이트 기본 설정 (siteConfig.js)
 * ============================================================================
 * - 로고 파일 경로, 메인/보조 카피, 상단 메뉴, 히어로 동영상/사진, 공식 채널 링크를 관리합니다.
 * - 추후 `public/images/` 폴더에 홍보 동영상을 추가하시면,
 *   아래 `hero.videoSrc` 값을 `'/images/원하는동영상파일명.mp4'`로 바꿔주세요.
 *   (값이 비어 있으면 `hero.slides`에 등록된 대표 현장 사진이 시네마틱하게 전환됩니다.)
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandNameKo: '한평책빵',
  brandNameEn: 'HANPYEONG BOOKBANG',
  logoSrc: '/images/logo.jpg',
  logoAlt: '한평책빵 공식 로고',
  issueLabel: 'EDITORIAL ARCHIVE & CONTENT STUDIO',
  foundedLabel: 'SINCE 2014 · SEOUL',

  mainCopy: '책과 작가의 확장을 기획합니다.',
  subCopy: '책을 발견하고, 작가를 만나고, 콘텐츠를 만들고, 사람과 연결합니다.',
  identity:
    '2014년 서울광장 책시장에서 출발해 출판기획, 작가 에이전시, 도서 홍보마케팅, 교육 프로그램, 문화예술 기획을 아우르는 콘텐츠 기획 스튜디오.',

  navItems: [
    { id: 'about', label: 'ABOUT', labelKo: '소개·연혁' },
    { id: 'business', label: 'BUSINESS', labelKo: '사업 영역' },
    { id: 'project', label: 'PROJECT', labelKo: '프로젝트' },
    { id: 'program', label: 'PROGRAM', labelKo: '프로그램' },
    { id: 'contact', label: 'CONTACT', labelKo: '문의·채널' },
  ],

  hero: {
    // 동영상을 사용하려면 아래를 예: '/images/hero.mp4' 로 변경하세요.
    videoSrc: '',
    posterSrc: '/images/20230306_151600.png',
    slides: [
      {
        src: '/images/20230306_151600.png',
        alt: '밤하늘 아래 불 켜진 한평책빵 외관과 한평 북캠핑 현장',
        kicker: 'NIGHT BOOK CAMPING',
        title: '한 평의 공간에서 피어나는 낭독과 캠핑의 기억',
      },
      {
        src: '/images/20230306_151857.png',
        alt: '햇살 드는 한평책빵 야외 테라스와 책빵 전경',
        kicker: 'COMMUNITY TERRACE',
        title: '사람과 이야기가 머무는 열린 서점의 풍경',
      },
      {
        src: '/images/20230306_153632.png',
        alt: '촛불 아래 펼쳐진 야간 서가와 1일 서점원 현장',
        kicker: 'BOOK CURATION & STAGE',
        title: '책과 독자가 직접 인사 나누는 서가의 밤',
      },
    ],
  },

  // 메인 화면 하단 4대 핵심 사업 바로가기 카드
  corePillars: [
    {
      number: '01',
      title: '출판기획 · 작가 에이전시',
      description: '원석 같은 작가와 주제를 발굴하고, 단행본의 콘셉트부터 출간·강연까지 연결합니다.',
      targetId: 'business',
    },
    {
      number: '02',
      title: '도서 홍보 · 마케팅',
      description: '1일 서점원, 야간 서가, 북토크 등 책의 결에 맞는 현장형·디지털 캠페인을 설계합니다.',
      targetId: 'project',
    },
    {
      number: '03',
      title: '교육 · 독서 프로그램',
      description: '어린이 생태 독서부터 성인 글쓰기·북살롱까지, 삶과 맞닿은 배움의 장을 엽니다.',
      targetId: 'program',
    },
    {
      number: '04',
      title: '문화예술 · 커뮤니티 기획',
      description: '서울광장 한평시민책시장의 정신을 잇는 로컬 마켓, 북캠핑, 문화 축제를 기획합니다.',
      targetId: 'about',
    },
  ],

  smartstoreUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',

  channels: [
    {
      id: 'email',
      label: 'E-MAIL',
      name: '공식 이메일',
      value: 'hanpyeong01@naver.com',
      href: 'mailto:hanpyeong01@naver.com',
      copyable: true,
    },
    {
      id: 'kakao',
      label: 'KAKAO CHANNEL',
      name: '카카오톡 채널',
      value: 'pf.kakao.com/_UHRfj',
      href: 'http://pf.kakao.com/_UHRfj',
      copyable: false,
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      name: '인스타그램 (@book1kr)',
      value: 'instagram.com/book1kr',
      href: 'https://www.instagram.com/book1kr/',
      copyable: false,
    },
    {
      id: 'blog',
      label: 'NAVER BLOG',
      name: '네이버 블로그',
      value: 'blog.naver.com/soona313',
      href: 'https://blog.naver.com/soona313',
      copyable: false,
    },
    {
      id: 'cafe',
      label: 'NAVER CAFE',
      name: '네이버 카페',
      value: 'cafe.naver.com/hanpyongchaekppang',
      href: 'https://cafe.naver.com/hanpyongchaekppang',
      copyable: false,
    },
    {
      id: 'linktr',
      label: 'LINKTREE',
      name: '링크트리 (모아보기)',
      value: 'linktr.ee/soonabooks',
      href: 'https://linktr.ee/soonabooks',
      copyable: false,
    },
  ],
};

