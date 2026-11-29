/**
 * ============================================================================
 * [수정 가이드] PROGRAM 모집 및 진행 현황 데이터 (programsData.js)
 * ============================================================================
 * - status 값을 '모집 중', '예정', '종료' 중 하나로 변경하면 배지와 버튼 상태가 자동 전환됩니다.
 * - 신청 링크는 기본적으로 한평책빵 네이버 스마트스토어(https://smartstore.naver.com/hanpyeongchaegppang)로
 *   연결되며, 개별 상품 URL이 생기면 `applyUrl`만 해당 상품 주소로 교체하시면 됩니다.
 * ============================================================================
 */

export const PROGRAM_STATUSES = ['전체', '모집 중', '예정', '종료'];

export const PROGRAMS_DATA = {
  eyebrow: 'PROGRAMS & CLASSES',
  title: '지금 참여할 수 있는\n한평책빵의 프로그램',
  lead:
    '모집 중인 프로그램은 신청 버튼을 통해 한평책빵 공식 네이버 스마트스토어로 바로 연결됩니다.',
  smartstoreUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',

  programs: [
    {
      id: 'prog-book-expansion-salon',
      status: '모집 중',
      category: '작가 · 북토크',
      title: '책 한 권의 깊이: 저자와 마주 앉는 저녁 살롱',
      schedule: '매월 셋째 주 목요일 19:30 – 21:30',
      target: '책을 깊이 읽고 저자와 대화 나누고 싶은 성인 독자 (선착순 15명)',
      location: '서울 은평·오프라인 공간 및 온라인 병행',
      description:
        '단행본 한 권을 선정해 미리 읽고, 저자의 집필 비하인드와 책 너머의 질문을 함께 나누는 밀착형 북토크 프로그램입니다.',
      image: '/images/20230306_153632.png',
      cropTop: false,
      applyUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
      ctaLabel: '스마트스토어에서 신청하기',
    },
    {
      id: 'prog-kids-ecology-reading',
      status: '모집 중',
      category: '어린이 교육',
      title: '자연과 그림책이 만나는 어린이 생태 독서 워크숍',
      schedule: '격주 토요일 오전 10:30 – 12:00',
      target: '초등 1–4학년 어린이 (정원 10명)',
      location: '한평책빵 제휴 야외 정원 & 스튜디오',
      description:
        '계절을 담은 그림책을 함께 읽고, 흙과 식물을 직접 만지며 나만의 작은 관찰 일기와 그림책을 완성하는 참여형 수업입니다.',
      image: '/images/20230306_153726.png',
      cropTop: false,
      applyUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
      ctaLabel: '스마트스토어에서 신청하기',
    },
    {
      id: 'prog-book-marketing-lab',
      status: '예정',
      category: '출판 · 작가 실무',
      title: '내 책의 독자를 만나는 기획 & 도서 마케팅 실전 워크숍',
      schedule: '2027년 1월 중 오픈 예정 (4주 과정)',
      target: '출간을 준비하는 예비 작가, 1인 출판사 및 문화기획자',
      location: '온·오프라인 하이브리드 강의',
      description:
        '원고 기획부터 타겟 독자 설정, 현장 이벤트·SNS 홍보 전략까지 한평책빵의 12년 현장 노하우를 실전 템플릿과 함께 나눕니다.',
      image: '/images/20230306_153759.png',
      cropTop: false,
      applyUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
      ctaLabel: '스마트스토어 오픈 알림·스토어 보기',
    },
    {
      id: 'prog-home-baking-reading',
      status: '종료',
      category: '커뮤니티 · 체험',
      title: '한평책빵 〈집빵교실〉 & 생활 인문 낭독 모임',
      schedule: '지난 시즌 완료 (추후 재오픈 공지)',
      target: '누구나 참여 가능한 생활 밀착 커뮤니티',
      location: '서울혁신파크 한평책빵',
      description:
        '직접 반죽해 구운 따뜻한 빵과 함께 책 속 문장을 낭독하며 일상의 쉼표를 찍던 한평책빵의 대표 커뮤니티 시즌 프로그램입니다.',
      image: '/images/20230306_152348.png',
      cropTop: true,
      applyUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
      ctaLabel: '모집 종료 · 스토어 둘러보기',
    },
  ],
};

