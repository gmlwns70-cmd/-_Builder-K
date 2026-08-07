import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Terminal, FileCode, Github } from 'lucide-react';

interface ExportDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportDocsModal: React.FC<ExportDocsModalProps> = ({ isOpen, onClose }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const readmeContent = `# 권희준 (HEEJUN KWON) | AI Business Builder Studio

아이디어를 사업으로 만드는 1인 비즈니스 스튜디오 공식 홈페이지 메인 코드 및 배포 가이드입니다.

## 1. 디자인 컨셉 요약
- **브랜드 포지셔닝**: AI BUSINESS BUILDER (아이디어를 사업으로 만드는 1인 비즈니스 스튜디오)
- **컬러 시스템**: Deep Dark Base (#08080A / #0D0E12) + High-Tech Electric Mint (#66F2C2) Accent
- **타이포그래피**: Space Grotesk (영문 강조) + Plus Jakarta Sans & Noto Sans KR (본문)
- **핵심 메시지**: AI로 생각하고, 직접 만들고, 시장에서 검증합니다.
- **핵심 차별화**: 단순 기술자나 강의자가 아닌 직접 사업 구조를 만들고 운영하는 1인 비즈니스 빌더

## 2. 파일 구조
\`\`\`
/
├── index.html               # 메인 HTML 및 SEO OpenGraph, 폰트 설정
├── src/
│   ├── main.tsx             # React EntryPoint
│   ├── App.tsx              # 메인 애플리케이션 컴포넌트
│   ├── index.css            # Tailwind CSS v4 & 다크 럭셔리 스타일링
│   ├── types.ts             # TypeScript 인터페이스 정의
│   ├── data/
│   │   ├── projectsData.ts  # 프로젝트 상세 포트폴리오 데이터
│   │   └── siteData.ts      # 서비스, 실험, 인사이트, 대표자 정보 데이터
│   └── components/
│       ├── Header.tsx       # 고정 반투명 블러 헤더 & 모바일 메뉴
│       ├── HeroSection.tsx  # 메인 히어로 섹션 & 인터랙티브 마우스 빔
│       ├── IdentitySection.tsx      # I BUILD BUSINESSES (01~04)
│       ├── ProjectsSection.tsx      # SELECTED PROJECTS
│       ├── ProjectDetailModal.tsx   # 프로젝트 상세 템플릿 (WHY, SOLUTION...)
│       ├── WhatIBuildSection.tsx    # FROM IDEA TO MARKET 9단계
│       ├── CurrentExperimentsSection.tsx # WHAT I'M BUILDING NOW
│       ├── AiWorkSystemSection.tsx  # BUILT WITH AI. DIRECTED BY HUMAN.
│       ├── ServicesSection.tsx      # WHAT I CAN BUILD WITH YOU (01~04)
│       ├── WhyOneSection.tsx        # WHY ONE? 1인 기업 경쟁력
│       ├── AboutSection.tsx         # FROM SALES TO AI BUSINESS
│       ├── InsightsSection.tsx      # INSIGHTS & BUILD LOG
│       ├── ArticleModal.tsx         # 아티클 읽기 모달
│       ├── ContactCtaSection.tsx    # HAVE AN IDEA? 문의 폼 & 직통
│       ├── Footer.tsx               # 푸터
│       └── ExportDocsModal.tsx      # 가이드 문서 모달
└── README.md                # 배포 및 유지보수 안내 문서
\`\`\`

## 3. 이미지 및 연락처 교체 위치
- **이메일 주소**: \`/src/data/siteData.ts\` 의 \`PLACEHOLDERS.email\` (현재: gmlwns70@gmail.com)
- **카카오톡 오픈채팅**: \`/src/data/siteData.ts\` 의 \`PLACEHOLDERS.kakao\`
- **대표자 프로필 이미지**: \`/src/data/siteData.ts\` 의 \`PLACEHOLDERS.photo\`
- **프로젝트 대표 이미지**: \`/src/data/projectsData.ts\` 의 각 \`image\` URL

## 4. GitHub Pages 배포 방법
1. GitHub에서 새로운 저장소(Repository) 생성: \`heejun-kwon-studio\`
2. 로컬 코드 빌드:
   \`\`\`bash
   npm run build
   \`\`\`
3. 생성된 \`dist\` 폴더 내용을 GitHub Pages branch (\`gh-pages\` 또는 \`main\`) 로 업로드
4. GitHub Settings > Pages > Source를 \`gh-pages\` 또는 \`root\`로 지정 후 Save
`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#0D0E12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#13151B] sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Github className="w-5 h-5 text-[#66F2C2]" />
            <div>
              <h2 className="text-lg font-bold text-white font-heading">
                배포 및 가이드 문서 (DEPLOY & DOCS)
              </h2>
              <p className="text-xs text-gray-400">GitHub Pages 배포 & 수정 가이드</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-gray-300 custom-scrollbar">
          {/* Quick Actions */}
          <div className="flex justify-end">
            <button
              onClick={() => handleCopy(readmeContent, 'all')}
              className="px-4 py-2 rounded-xl bg-[#66F2C2] text-[#08080A] font-bold text-xs flex items-center gap-2 hover:bg-[#52d8aa] transition-colors"
            >
              {copiedSection === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedSection === 'all' ? 'README 전체 복사 완료!' : 'README 전체 복사'}
            </button>
          </div>

          <pre className="p-6 rounded-2xl bg-[#08080A] border border-white/10 text-gray-200 font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed">
            {readmeContent}
          </pre>
        </div>
      </div>
    </div>
  );
};
