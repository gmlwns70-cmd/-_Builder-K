import { ServiceItem, Experiment, Article } from '../types';

export const PLACEHOLDERS = {
  email: 'gmlwns70@gmail.com', // Replaceable email placeholder
  kakao: 'https://open.kakao.com/o/sPlaceholder', // Replaceable Kakao Open Chat URL
  photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', // Replaceable Profile Image
};

export const IDENTITY_CARDS = [
  {
    num: '01',
    title: 'STRATEGY',
    titleKo: '사업 기획 & 전략',
    items: ['사업 아이디어 구체화', '시장 및 경쟁 분석', '비즈니스 모델 설계', '수익 구조 타당성', '브랜드 위치 선정'],
    icon: 'BrainCircuit',
    desc: '머릿속 막연한 생각과 아이디어를 시장에서 통하는 명확한 비즈니스 모델로 구조화합니다.'
  },
  {
    num: '02',
    title: 'BUILD',
    titleKo: '브랜드 & 웹 구축',
    items: ['브랜드 네이밍 & 기획', '반응형 홈페이지 제작', '전환 중심 랜딩페이지', '디지털 서비스 설계', 'AI 업무 도구 세팅'],
    icon: 'Layers',
    desc: '고객에게 신뢰를 주고 설득력 있게 작용하는 홈페이지와 디지털 자산을 빠르게 만듭니다.'
  },
  {
    num: '03',
    title: 'GROW',
    titleKo: '마케팅 & 유입',
    items: ['검색엔진 SEO 최적화', '타깃 블로그 콘텐츠', 'SNS & 숏폼 마케팅', '고객 유입 동선 설계', '통합 마케팅 실행'],
    icon: 'TrendingUp',
    desc: '만들어진 웹사이트에 잠재 고객이 지속적으로 들어오도록 유입과 검색 노출을 만듭니다.'
  },
  {
    num: '04',
    title: 'OPERATE',
    titleKo: '운영 & 자동화',
    items: ['사업 실전 운영', '데이터 성과 분석', 'AI 업무 자동화', '지속적인 서비스 개선', '비즈니스 모델 확장'],
    icon: 'Cpu',
    desc: '1인이서도 안정적으로 사업을 돌릴 수 있도록 반복 업무를 자동화하고 효율화합니다.'
  }
];

export const PROCESS_TIMELINE = [
  { step: '01', name: 'IDEA', ko: '아이디어', desc: '사업 기회의 발견과 가치 정의' },
  { step: '02', name: 'RESEARCH', ko: '시장 조사', desc: '고객 페르소나 및 경쟁사 분석' },
  { step: '03', name: 'STRATEGY', ko: '비즈니스 전략', desc: '수익 구조 및 가치 제안 설계' },
  { step: '04', name: 'BRAND', ko: '브랜딩', desc: '네이밍, 언어, 시각적 브랜딩' },
  { step: '05', name: 'WEBSITE', ko: '웹사이트 구축', desc: '전환 중심 UX/UI 및 프로그래밍' },
  { step: '06', name: 'CONTENT', ko: '콘텐츠 제작', desc: '설득 카피라이팅 및 미디어' },
  { step: '07', name: 'MARKETING', ko: '마케팅 실행', desc: 'SEO, SNS, 고객 유입 파이프라인' },
  { step: '08', name: 'OPERATION', ko: '운영 & 자동화', desc: 'AI 업무 도구 결합 및 운영' },
  { step: '09', name: 'GROWTH', ko: '스케일업', desc: '데이터 측정 및 사업 확장' }
];

export const CURRENT_EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-1',
    title: 'AI 콘텐츠 자동화 시스템',
    status: 'BUILDING',
    description: 'AI를 활용해 검색 키워드 조사, 블로그 원고 작성, 숏폼 대본 편집, SNS 배포까지 전 과정을 1인 체제로 효율화하는 실험.',
    lastUpdated: '2026.08',
    progressPercent: 75
  },
  {
    id: 'exp-2',
    title: '1인 기업 초고속 홈페이지 구축 엔진',
    status: 'TESTING',
    description: '기획, 카피라이팅, 디자인, Tailwind 코딩을 AI와 매끄럽게 결합하여 48시간 내 고품질 웹사이트를 완성하는 검증 프로세스.',
    lastUpdated: '2026.08',
    progressPercent: 90
  },
  {
    id: 'exp-3',
    title: 'LINK FACTORY 디지털 자산화',
    status: 'GROWING',
    description: '구글 SEO 알고리즘과 수직 니치 타깃팅을 결합한 제휴 마케팅 자동 유입 콘텐츠 네트워크 성장 프로젝트.',
    lastUpdated: '2026.07',
    progressPercent: 60
  },
  {
    id: 'exp-4',
    title: '로컬 웰니스 통합 플랫폼',
    status: 'PLANNING',
    description: '지역의 자연자원, 산양산삼, 웰니스 프로그램 및 로컬 소상공인을 하나로 엮는 상생형 로컬 비즈니스 모델 기획.',
    lastUpdated: '2026.08',
    progressPercent: 40
  }
];

export const AI_WORK_SYSTEM_STEPS = [
  {
    phase: 'RESEARCH',
    ko: '조사 & 분석',
    aiRole: '다량의 경쟁사 데이터 및 고객 리뷰 초고속 스크래핑 & 패턴 분석',
    humanRole: '핵심 인사이트 도출, 시장의 숨은 가치 판단, 타깃 페르소나 결정',
    icon: 'Search'
  },
  {
    phase: 'STRATEGY',
    ko: '사업 기획',
    aiRole: '다양한 비즈니스 모델 시나리오 생성 및 수익 타당성 보조 시뮤레이션',
    humanRole: '최종 비즈니스 모델 선택, 차별화 포지셔닝 설정, 가치관 결정',
    icon: 'Compass'
  },
  {
    phase: 'BUILD',
    ko: '개발 & 디자인',
    aiRole: 'UI 코드 및 Tailwind 스타일, 컴포넌트 구조 스캐폴딩 초고속 출력',
    humanRole: '사용자 경험(UX) 세부 다듬기, 브랜드 감성 검수, 완성도 정밀 디버깅',
    icon: 'Code'
  },
  {
    phase: 'CONTENT',
    ko: '콘텐츠 생성',
    aiRole: 'SEO 키워드 기반 글 초안, SNS 카피, 이미지 생성 모델 활용',
    humanRole: '진정성 있는 현장 톤앤매너 검수, 스토리텔링 결합, 최종 편집',
    icon: 'PenTool'
  },
  {
    phase: 'AUTOMATION',
    ko: '업무 자동화',
    aiRole: '반복 데이터 수집, 카카오/메일 자동 발송, API 데이터 동기화',
    humanRole: '자동화 규칙 설계, 예외 상황 처리 메커니즘, 품질 유지 관리',
    icon: 'Zap'
  },
  {
    phase: 'OPTIMIZATION',
    ko: '성과 최적화',
    aiRole: '유입 로그 패턴 분석, AB 테스트 결과 요약 및 개선안 제안',
    humanRole: '사업적 의사결정, 신규 서비스 기획 반영, 피드백 반영',
    icon: 'BarChart2'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-business-building',
    number: '01',
    title: 'AI BUSINESS BUILDING',
    titleKo: 'AI 비즈니스 빌딩',
    shortDesc: '머릿속 아이디어를 실제 시장에서 동작하는 비즈니스 모델과 디지털 결과물로 구현합니다.',
    target: '아이디어는 있지만 사업화 구조와 웹사이트/마케팅 구축을 원스톱으로 해결하고 싶은 예비 창업자 및 1인 기업가',
    deliverables: [
      '사업 아이디어 구체화 & BM 설계',
      '시장 및 경쟁사 포지셔닝 분석',
      '브랜드 콘셉트 및 메시지 수립',
      '전환형 반응형 웹사이트/랜딩페이지',
      '초기 마케팅 유입 시스템 구축'
    ]
  },
  {
    id: 'ai-website-building',
    number: '02',
    title: 'AI WEBSITE BUILDING',
    titleKo: 'AI 기반 홈페이지 구축',
    shortDesc: '1인 기업, 전문가, 소상공인을 위한 설득력 높은 고품질 맞춤형 홈페이지를 구축합니다.',
    target: '외주 개발의 느린 속도와 비싼 비용에 지쳤거나, 남들과 똑같은 흔한 템플릿 대신 진짜 내 사업을 설명하는 웹이 필요한 분',
    deliverables: [
      '웹사이트 기획 & UX 구조 설계',
      '설득형 카피라이팅 & 브랜드 스토리',
      '데스크톱 / 태블릿 / 모바일 반응형 구현',
      '구글 / 네이버 SEO 기본 세팅',
      '상담 / 문의 전환 동선 최적화'
    ]
  },
  {
    id: 'ai-marketing-system',
    number: '03',
    title: 'AI MARKETING SYSTEM',
    titleKo: 'AI 마케팅 유입 시스템',
    shortDesc: '검색 노출, 블로그, SNS 콘텐츠, 고객 유입을 하나의 선순환 시스템으로 구축합니다.',
    target: '홈페이지를 만들어도 방문자가 없고, 지속적인 콘텐츠 제작과 마케팅에 부담을 느끼는 소상공인 및 지식 창업자',
    deliverables: [
      '타깃 맞춤형 검색 키워드 전략',
      'SEO 최적화 블로그/뉴스레터 기획',
      'AI 활용 숏폼 & SNS 콘텐츠 가이드',
      '고객 DB 수집 및 유입 파이프라인',
      '콘텐츠 지속 생산 프롬프트 체인'
    ]
  },
  {
    id: 'business-consulting',
    number: '04',
    title: 'BUSINESS CONSULTING',
    titleKo: '현장 맞춤형 사업 컨설팅',
    shortDesc: '영업 현장 경험과 AI 도구를 결합하여 실제 매출을 만드는 마케팅과 매장 운영을 코칭합니다.',
    target: '매장 운영, 고객 응대, 영업 조직 교육, 디지털 전환이 시급한 오프라인 사업자 및 로컬 비즈니스 관계자',
    deliverables: [
      '현장 응대 & 영업 상담 프로세스 개선',
      '매장 마케팅 및 지역 고객 유입 전략',
      '직원 응대 매뉴얼 & 교육 체계',
      'AI 업무 도구 실제 사업 도입 지도',
      '신규 사업 라인업 확장 조언'
    ]
  }
];

export const ABOUT_SKILLS = [
  'SALES', 'MARKETING', 'BUSINESS STRATEGY', 'AI AUTOMATION',
  'WEB BUILDING', 'UX COPYWRITING', 'SEO', 'LOCAL BUSINESS',
  'WELLNESS TOURISM', 'TELECOM RETAIL', 'CONTENT CREATION'
];

export const INSIGHTS_ARTICLES: Article[] = [
  {
    id: 'post-1',
    category: 'AI BUSINESS',
    title: 'AI로 사업 아이디어를 24시간 만에 시장에서 검증하는 방법',
    summary: '복잡한 개발이나 거창한 투자 없이, AI 프롬프트와 단일 랜딩페이지로 시장의 진짜 반응을 확인하는 실전 가이드.',
    date: '2026.08.01',
    readTime: '5 min read',
    tags: ['Validation', 'Landing Page', 'Solopreneur'],
    content: `
아이디어가 떠올랐을 때 가장 큰 실수는 몇 달 동안 골방에 갇혀 완벽한 제품을 만들려고 노력하는 것입니다.

AI 시대의 비즈니스 빌딩은 달라야 합니다. 
1. AI로 타깃 고객의 페인 포인트를 도출합니다.
2. 3시간 안에 설득력 있는 한 줄 제안과 랜딩페이지를 제작합니다.
3. 검색 및 소셜 미디어를 통해 소액의 테스트 유입을 만듭니다.
4. 실제 고객 문의나 사전 신청 수치를 보고 사업 지속 여부를 결정합니다.

이 간단한 순환이 실패 위험을 90% 이상 줄여줍니다.
    `
  },
  {
    id: 'post-2',
    category: 'ONE-PERSON BUSINESS',
    title: '1인 기업 홈페이지에 절대로 빠지면 안 되는 3가지 핵심 구조',
    summary: '단순히 예쁜 포트폴리오 사이트가 아닌, 방문자를 실제 상담 고객으로 전환시키는 비즈니스 웹사이트의 비밀.',
    date: '2026.07.25',
    readTime: '4 min read',
    tags: ['Web Design', 'Conversion', 'UX'],
    content: `
대부분의 1인 기업 홈페이지가 실패하는 이유는 '내가 자랑하고 싶은 이력'만 나열하기 때문입니다.

진짜 사업이 되는 웹사이트는 다음 3가지를 갖춰야 합니다.
첫째, 방문자가 5초 안에 '이 사이트가 나에게 어떤 이득을 주는지' 알 수 있는 메인 카피.
둘째, 내가 어떤 과정(Process)과 철학으로 문제를 해결해 주는지 시각화된 증명.
셋째, 고민 없이 바로 문의나 행동으로 연결되는 명확한 단 하나의 Call to Action.

이 3가지만 확실해도 웹사이트의 전환율은 완전히 달라집니다.
    `
  },
  {
    id: 'post-3',
    category: 'MARKETING',
    title: 'AI 시대일수록 오프라인 영업 현장 경험이 압도적 무기가 되는 이유',
    summary: '모든 사람이 AI로 글을 쓰고 디자인을 생성할 때, 고객의 진짜 마음을 읽고 설득하는 힘은 현장에서 나옵니다.',
    date: '2026.07.12',
    readTime: '6 min read',
    tags: ['Sales', 'Field Experience', 'Mindset'],
    content: `
통신 매장에서 고객을 직접 만났던 경험은 제 가장 큰 자산입니다.

고객은 화려한 기술 스펙을 보고 구매하지 않습니다. 
자신의 불편함이 해소될 것이라는 확신과, 나를 진심으로 이해해 주는 전문가의 한 마디에 움직입니다.

AI는 문장을 매끄럽게 다듬고 코드를 대신 써줄 수 있지만, 
고객이 어떤 지점에서 주춤하고 무엇에 안심하는지 '인간적인 맥락'을 파악하는 것은 사람의 몫입니다. 
영업 경험이 AI와 결합할 때 비로소 가공할 실행력이 탄생합니다.
    `
  },
  {
    id: 'post-4',
    category: 'BUILD LOG',
    title: 'LINK FACTORY 프로젝트 빌드 로그: SEO 콘텐츠와 자동화의 결합',
    summary: '1인 비즈니스 스튜디오에서 기획하고 가동 중인 디지털 자산화 프로젝트의 실제 구축 과정과 기록.',
    date: '2026.06.28',
    readTime: '7 min read',
    tags: ['Build Log', 'Link Factory', 'Automation'],
    content: `
LINK FACTORY 프로젝트는 한 사람이 AI를 활용할 때 어디까지 콘텐츠 네트워크를 확장할 수 있는지 실험하는 프로젝트입니다.

- 1주차: 니치 수직 카테고리 선정 및 사용자 키워드 의도 분석
- 2주차: 정보성 콘텐츠 템플릿 기획 및 AI 프롬프트 파이프라인 개발
- 3주차: 구글 Search Console 세팅 및 자동 사이트맵 인덱싱 구축
- 4주차: 유입 데이터 분석 및 전환 동선 개편

실험의 핵심은 무의미한 도배글이 아닌, 실제로 읽는 사람에게 도움이 되는 유용한 정보를 제공하는 것입니다.
    `
  }
];
