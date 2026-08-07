import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'link-factory',
    name: 'LINK FACTORY',
    category: 'AI × CONTENT × AFFILIATE',
    categoryEn: 'AI & Affiliate Content Platform',
    tagline: '검색 유입과 디지털 수익화를 자동 연결하는 콘텐츠 비즈니스 시스템',
    description: 'AI와 데이터 분석을 결합하여 고품질 검색 유입 콘텐츠를 기획하고, 수익형 제휴 마케팅으로 전환하는 1인 자산형 디지털 프로젝트.',
    status: 'BUILDING',
    statusColor: '#66F2C2',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI Content', 'SEO Strategy', 'Affiliate Marketing', 'Automated Funnel'],
    featured: true,
    why: '1인 기업이 지속 가능한 수익 구조를 갖추려면 일회성 노동 매출이 아닌 24시간 작동하는 디지털 자산 시스템이 필요하다고 판단했습니다.',
    problem: '수동 블로그 작성은 시간이 오래 걸리고, 단순 AI 자동 생성글은 품질이 낮아 검색엔진 제재나 바이럴 한계에 직면합니다.',
    solution: '키워드 기획 및 정보 구조 설계는 사람이 정밀히 지휘하고, AI로 초안과 데이터 가공을 고속 처리한 후 정교한 제휴 전환 링크 동선을 자동 결합했습니다.',
    process: [
      '고가치 수직 시장 키워드 타깃팅 분석',
      'AI 맞춤형 프롬프트 파이프라인 개발',
      'SEO 최적화 랜딩 구조 & 제휴 전환 버튼 기획',
      '성과 추적 대시보드 및 지표 트래킹'
    ],
    buildItems: [
      'Next.js / Static Site Generator 기반 반응형 웹',
      'AI 기반 SEO 키워드 분석 도구 파이프라인',
      '제휴 링크 클릭률(CTR) 및 전환율 추적 스크립트',
      '자동 카테고리 매핑 및 연관 콘텐츠 노출 시스템'
    ],
    result: '초기 세팅 후 검색 노출 지수 상승 및 자동 유입 체계 구축 중. 1인 운영 기준 일간 콘텐츠 제작 및 배포 속도 500% 이상 증대.',
    nextStep: '멀티 카테고리 수직 영역 확장 및 실시간 전환 데이터 기반 자동 링킹 알고리즘 고도화 예정.'
  },
  {
    id: 'wellness-town',
    name: 'CHEONGNAMDAE WELLNESS TOWN',
    category: 'WELLNESS × LOCAL × TOURISM',
    categoryEn: 'Local Wellness Tourism Platform',
    tagline: '지역 관광자원, 산양산삼, 치유 프로그램을 결합한 로컬 비즈니스 플랫폼',
    description: '청남대 주변의 자연 환경, 산양산삼 웰니스 체험, 지역 특산물 및 치유 관광을 현대적 감각으로 브랜딩하고 예약·유입을 통합한 지역 재생 플랫폼.',
    status: 'BUILDING',
    statusColor: '#66F2C2',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    tags: ['Local Business', 'Wellness Tourism', 'Brand Identity', 'Reservation Web'],
    featured: true,
    why: '매력적인 로컬 자원과 웰니스 체험 상품이 존재하지만, 온라인 브랜딩과 디지털 유입 창구가 부족해 잠재 고객 방문으로 연결되지 못하는 현상 해결.',
    problem: '소상공인과 지역 관광 상품이 흩어져 있어 방문객이 한눈에 파악하기 어렵고, 세련된 웹 경험과 간편한 예약 시스템이 부재함.',
    solution: '청남대 자연과 산양산삼의 프리미엄 이미지 중심 브랜드 스토리를 기획하고, 웰니스 프로그램 예약 및 온·오프라인 방문 동선을 일체화한 플랫폼 구축.',
    process: [
      '로컬 자원 조사 및 산양산삼 웰니스 콘셉트 정의',
      '프리미엄 웰니스 브랜드 가이드라인 및 스토리텔링 작설',
      '모바일 퍼스트 예약 landing & 관광 코스 웹사이트 구축',
      '지역 관계자 및 체험 운영자 온라인 연결 구조 설계'
    ],
    buildItems: [
      '반응형 브랜드 웰니스 웹사이트 및 모바일 예약 창구',
      '산양산삼 상품 스토리 및 스토리텔링 디지털 카탈로그',
      '카카오맵 연동 지역 치유 투어 가이드 맵',
      '검색엔진 SEO 및 인스타그램 홍보용 반응형 랜딩'
    ],
    result: '지역 특산품 및 웰니스 프로그램 브랜딩 완성. 방문 문의 및 사전 체험 신청 접수율 증가.',
    nextStep: '지역 숙박 및 체험 농가 제휴 확장, 시즌별 산양산삼 웰니스 패키지 상품화.'
  },
  {
    id: 'ai-website-system',
    name: 'AI WEBSITE SYSTEM',
    category: 'AI × WEB × AUTOMATION',
    categoryEn: 'AI Powered Website Generator Engine',
    tagline: '1인 기업 및 소상공인을 위한 초고속 웹사이트 기획·구축 에이전트 시스템',
    description: 'AI로 브랜드 포지셔닝부터 카피라이팅, UX 구조, Tailwind 코드 및 SEO 메타데이터까지 일괄 생성하는 고성능 웹 제작 워크플로우.',
    status: 'TESTING',
    statusColor: '#FFB800',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI Web System', 'UX Copywriting', 'Speed Development', 'SEO Built-in'],
    featured: true,
    why: '기존 외주 개발은 수백만 원의 비용과 수개월의 소요 시간이 들고, 단순 무료 템플릿은 브랜드만의 사업 논리와 설득력이 부족함을 극복.',
    problem: '사업주가 웹사이트에 어떤 내용을 넣어야 할지 몰라 기획 단계에서 지체되고, 개발업체와의 의사소통 미스로 무의미한 디자인 완성.',
    solution: '질문지 형태의 인터뷰를 입력하면 AI가 비즈니스 모델을 분석해 설득력 높은 카피라이팅과 구조화된 컴포넌트 코드를 실시간 생성.',
    process: [
      '비즈니스 모델 분석용 프로파일링 시스템 설계',
      '섹션별 설득 문구 및 스토리텔링 AI 모듈 템플릿 제작',
      'Vite + React + Tailwind 기반 반응형 코드 생성 스크립트',
      'SEO 및 모바일 성능 검증 자동화'
    ],
    buildItems: [
      '비즈니스 유형별 UX/UI 섹션 모듈 라이브러리',
      'AI 프롬프트 체인 기반 한글 카피라이터 엔진',
      '1클릭 GitHub Pages / Vercel 자동 배포 파이프라인',
      '반응형 모바일 검증 및 접근성 체크 리스트'
    ],
    result: '제작 기간 평균 3주 → 48시간 이내로 단축. 사업 핵심 카피의 전달력 및 전환율 3배 이상 향상.',
    nextStep: '1인 전문가용 서비스 세부 모듈 추가 및 업종별 맞춤형 컴포넌트 프리셋 라이브러리 확충.'
  },
  {
    id: 'telecom-sales-system',
    name: 'TELECOM SALES SYSTEM',
    category: 'SALES × EDUCATION × MARKETING',
    categoryEn: 'Telecom Sales & Operation System',
    tagline: '통신 매장과 영업 현장을 위한 고객 상담·판매·직원 교육 디지털 시스템',
    description: '오프라인 통신 매장의 수많은 유통 요금제와 복잡한 할인 단말 정책을 한눈에 시각화하고, 신입 직원 교육과 고객 상담 전환율을 극대화한 시스템.',
    status: 'EXPERIENCE / DEVELOPING',
    statusColor: '#66F2C2',
    image: 'https://images.unsplash.com/photo-1556742049-0a67ba82a466?auto=format&fit=crop&w=1200&q=80',
    tags: ['Retail Sales', 'Staff Training', 'Consulting Tool', 'Customer Flow'],
    featured: true,
    why: '통신 시장의 복잡한 결합 할인과 매일 변하는 정책으로 인해 고객 신뢰 확보와 직원 매뉴얼 숙지 비용이 과다 발생하는 오프라인 현장 문제 해결.',
    problem: '직원 숙련도에 따라 상담 품질 및 판매 매출 격차가 크고, 고객이 어렵고 복잡한 요금 설명을 이해하지 못해 상담 포기 발생.',
    solution: '현장 영업 경험을 바탕으로, 단 3번의 질문으로 고객 최적 요금제와 단말 혜택을 시각화하는 디지털 매장 상담 가이드 도구 개발.',
    process: [
      '오프라인 매장 상담 프로세스 8단계 체계화',
      '고객 유형별 요금 절감 카드 계산 시각화',
      '신입 판매사원 표준 영업 매뉴얼 및 역할극(RP) 자료화',
      '매장 마케팅 및 지역 유입 랜딩 페이지 연동'
    ],
    buildItems: [
      '태블릿 맞춤형 실시간 통신 상담 가이드 인터페이스',
      '매장 방문 고객 유입용 QR 및 모바일 할인 계산기',
      '직원 온보딩 및 고객 응대 핵심 교육 비디오 커리큘럼',
      '재방문 및 사후 케어 카카오 알림톡 동선'
    ],
    result: '신입 사원 교육 기간 1달 → 3일로 단축. 매장 상담 고객의 계약 체결률 35% 증대.',
    nextStep: '지역 기반 통신 매장 및 소상공인 오프라인 매장 결합형 지역 마케팅 모델로 고도화.'
  }
];
