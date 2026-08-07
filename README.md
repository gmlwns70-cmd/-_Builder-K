# 권희준 (HEEJUN KWON) | AI Business Builder Studio

아이디어를 사업으로 만드는 1인 비즈니스 스튜디오 공식 브랜드 홈페이지입니다.

---

## 1. 디자인 콘셉트 요약 (Design Concept Summary)
1. **포지셔닝**: AI를 설명하는 강사가 아닌, 직접 사업을 기획·구축·마케팅·운영하는 **AI Business Builder**.
2. **컬러 스킴**: 딥 다크 모드 (`#08080A` / `#0D0E12`) + 하이테크 일렉트릭 민트 (`#66F2C2`) 단일 포인트.
3. **타이포그래피**: 영문 강조에 `Space Grotesk`, 본문 및 한국어에 `Plus Jakarta Sans` & `Noto Sans KR`.
4. **시각 언어**: 정교한 모던 그리드 pattern, 유리 질감 Glassmorphism, 인터랙티브 마우스 빔 라이트.
5. **메시지 핵심**: "AI로 생각하고, 직접 만들고, 시장으로 연결합니다." (BUILT WITH AI. DIRECTED BY HUMAN.)
6. **1인 기업 강점**: 기획, 마케팅, 제작, AI가 나뉘지 않고 한 사람이 비즈니스 전체 맥락을 책임지고 실행.

---

## 2. 사이트맵 (Sitemap)

```
[HOME] (Hero Section)
├── [IDENTITY] - I BUILD BUSINESSES. (01 Strategy, 02 Build, 03 Grow, 04 Operate)
├── [PROJECTS] - SELECTED PROJECTS (Link Factory, Wellness Town, AI Web System, Telecom Sales System)
│   └── [Project Detail Modal] (WHY, PROBLEM, SOLUTION, PROCESS, BUILD, RESULT, NEXT STEP)
├── [WHAT I BUILD] - FROM IDEA TO MARKET (9-Step Pipeline)
├── [LAB] - WHAT I'M BUILDING NOW (Current Experiments)
├── [AI WORK SYSTEM] - BUILT WITH AI. DIRECTED BY HUMAN. (Human vs AI Synergy)
├── [SERVICES] - WHAT I CAN BUILD WITH YOU (01~04 Services)
├── [WHY ONE] - WHY ONE? (Solopreneur Advantage)
├── [ABOUT] - FROM SALES TO AI BUSINESS (Story & Skill Tags)
├── [INSIGHTS] - INSIGHTS & BUILD LOG (Articles & Read Modal)
└── [CONTACT] - HAVE AN IDEA? (Contact Form & Direct Placeholders)
```

---

## 3. 파일 구조 (File Structure)

```
/
├── index.html                   # 메인 HTML 및 SEO Meta, Open Graph, Web Fonts
├── package.json                 # 의존성 패키지 및 빌드 스크립트
├── metadata.json                # AI Studio 앱 정보
├── README.md                    # 전체 가이드 문서
└── src/
    ├── main.tsx                 # React 메인 엔트리
    ├── App.tsx                  # 전역 섹션 레이아웃 및 내비게이션
    ├── index.css                # Tailwind CSS v4 & 다크 스타일상세
    ├── types.ts                 # TypeScript 인터페이스 (Project, Article, Service...)
    ├── data/
    │   ├── projectsData.ts      # 4대 대표 프로젝트 상세 데이터셋
    │   └── siteData.ts          # 서비스, 실험, 인사이트, 대표자 정보 데이터셋
    └── components/
        ├── Header.tsx           # 반투명 블러 고정 헤더 & 모바일 내비게이션
        ├── HeroSection.tsx      # 메인 히어로 섹션 & 라이브 스튜디오 스팟
        ├── IdentitySection.tsx  # I BUILD BUSINESSES (01~04 전략 카드)
        ├── ProjectsSection.tsx  # SELECTED PROJECTS 카드 리스트
        ├── ProjectDetailModal.tsx # 프로젝트  상세 모달 뷰 (WHY, SOLUTION...)
        ├── WhatIBuildSection.tsx # FROM IDEA TO MARKET 단계별 타임라인
        ├── CurrentExperimentsSection.tsx # WHAT I'M BUILDING NOW 라이브 랩
        ├── AiWorkSystemSection.tsx # BUILT WITH AI. DIRECTED BY HUMAN.
        ├── ServicesSection.tsx  # WHAT I CAN BUILD WITH YOU (01~04)
        ├── WhyOneSection.tsx    # WHY ONE? 1인 기업 차별화
        ├── AboutSection.tsx     # FROM SALES TO AI BUSINESS 대표자 스토리
        ├── InsightsSection.tsx  # INSIGHTS & BUILD LOG 아티클 리스트
        ├── ArticleModal.tsx     # 아티클 본문 모달
        ├── ContactCtaSection.tsx # HAVE AN IDEA? 상담 폼 & 직통 연결
        ├── Footer.tsx           # 푸터 & 저작권
        └── ExportDocsModal.tsx  # 내장 배포 가이드 문서 모달
```

---

## 4. 이미지 교체 위치 (Image Replacement Guide)

- **대표자 프로필 사진**: `/src/data/siteData.ts` 파일 내 `PLACEHOLDERS.photo`
  ```typescript
  export const PLACEHOLDERS = {
    photo: 'https://your-domain.com/path-to-your-photo.jpg',
    // ...
  };
  ```
- **프로젝트 대표 이미지**: `/src/data/projectsData.ts` 파일 내 각 프로젝트의 `image` 속성

---

## 5. 연락처 및 링크 교체 위치 (Contact & Link Replacement Guide)

- **이메일 주소**: `/src/data/siteData.ts` 내 `PLACEHOLDERS.email` (`gmlwns70@gmail.com`)
- **카카오톡 오픈채팅 URL**: `/src/data/siteData.ts` 내 `PLACEHOLDERS.kakao` (`https://open.kakao.com/o/...`)

---

## 6. GitHub Pages 배포 방법 (GitHub Pages Deployment)

1. GitHub 저장소 생성 (예: `heejun-kwon-studio`)
2. 프로젝트 코드 푸시:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Heejun Kwon AI Business Studio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/heejun-kwon-studio.git
   git push -u origin main
   ```
3. GitHub Actions 또는 gh-pages 배포:
   - Repository -> Settings -> Pages -> Source: `GitHub Actions` 또는 `gh-pages` 브랜치 선택
   - static export 인 경우 `npm run build` 결과물인 `dist/` 폴더를 호스팅합니다.
