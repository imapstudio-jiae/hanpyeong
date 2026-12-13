/**
 * 한평책빵 프로그램(강연·북토크·책시장) 목록
 * - 공식 채널 및 공개 행사 기록에서 확인된 정보만 기재하며,
 *   세부 일정·장소가 미확인인 항목은 '일정 확인 중' 또는 '추후 공지'로 표시합니다.
 */
export const PROGRAM_FILTERS = ['전체', '진행중', '지난 프로그램'];

export const PROGRAMS_DATA = {
  title: '프로그램',
  description:
    '한평책빵이 기획하고 함께하는 강연, 북토크, 인문콘서트, 독서 프로그램 소식을 모았습니다.',
  items: [
    {
      id: 'catholic-concert-how-are-you',
      status: '진행중',
      title: '가톨릭문화원 인문콘서트 〈요즘 어때? 내 마음의 안부를 묻는 시간〉',
      date: '2026. 12. 13 (일) 15:00',
      placeAndHost: '가톨릭문화원 아트센터 신영애 실비아홀 · 신혜림 작가, 이귀란 피아니스트',
      image: '/images/20230306_153632.png',
      imageAlt: '서점원 명찰을 달고 책을 소개하는 한평책빵 현장',
      linkLabel: '인스타그램에서 소식 보기',
      linkUrl: 'https://www.instagram.com/book1kr/',
    },
    {
      id: 'kang-writing-class',
      status: '예정',
      title: '〈강원국의 책쓰기 수업〉 연계 글쓰기·독서 프로그램',
      date: '일정 확인 중',
      placeAndHost: '추후 공지 · 스마트스토어 안내 예정',
      image: '/images/20230306_151857.png',
      imageAlt: '한평책빵 야외 테라스와 책 테이블 풍경',
      linkLabel: '스마트스토어 확인하기',
      linkUrl: 'https://smartstore.naver.com/hanpyeongchaegppang',
    },
    {
      id: 'author-booktalk-reading',
      status: '예정',
      title: '한평책빵 작가 초청 북토크 · 낭독회',
      date: '추후 공지',
      placeAndHost: '추후 공지 · 공식 카페·인스타그램 안내',
      image: '/images/20230306_153310.png',
      imageAlt: '저녁 시간 그림책을 펼치고 낭독회를 진행하는 현장',
      linkLabel: '네이버 카페 소식 보기',
      linkUrl: 'https://cafe.naver.com/hanpyongchaekppang',
    },
    {
      id: 'humanities-lecture-choi',
      status: '종료',
      title: '2026 한평책빵 인문학 특강 〈최대환 신부의 아르스 모리엔디와 참된 삶〉',
      date: '2026. 09. 16 (수), 09. 23 (수) 15:30',
      placeAndHost: '한국교회사연구소 4층 · 최대환 신부',
      image: '/images/20230306_153759.png',
      imageAlt: '마이크와 중계 장비를 갖추고 진행한 저자 강연 현장',
      linkLabel: '블로그 기록 보기',
      linkUrl: 'https://blog.naver.com/soona313',
    },
    {
      id: 'kim-miok-booktalk',
      status: '종료',
      title: '김미옥 작가 초청 북토크',
      date: '일정 확인 중',
      placeAndHost: '고양 삼송 한평책빵 · 김미옥 작가',
      image: '/images/20230306_152049.png',
      imageAlt: '한평책빵 야외 마당과 테이블에 둘러앉아 이야기를 나누는 현장',
      linkLabel: '네이버 카페 확인하기',
      linkUrl: 'https://cafe.naver.com/hanpyongchaekppang',
    },
    {
      id: 'night-book-camping',
      status: '종료',
      title: '별빛 아래 〈한평 북캠핑〉 & 야간 서점',
      date: '일정 확인 중',
      placeAndHost: '서울혁신파크 한평책빵 · 한평책빵',
      image: '/images/20230306_151600.png',
      imageAlt: '밤하늘 아래 불 켜진 한평책빵과 야외 북캠핑 텐트 풍경',
      linkLabel: '인스타그램 아카이브 보기',
      linkUrl: 'https://www.instagram.com/book1kr/',
    },
  ],
};
