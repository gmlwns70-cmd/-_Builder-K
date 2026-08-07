import React from 'react';
import { ArrowUp, Code, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDocs: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDocs, onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050507] text-white pt-16 pb-12 border-t border-white/10 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold font-heading text-white tracking-widest">
                HEEJUN KWON
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-[10px] text-[#66F2C2] font-bold">
                1-PERSON STUDIO
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans max-w-md">
              AI로 생각하고, 직접 만들고, 시장에서 검증하는 AI Business Builder 권희준의 공식 브랜드 스튜디오입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="px-4 py-2 rounded-xl bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-xs text-[#66F2C2] hover:bg-[#66F2C2]/20 font-bold transition-colors flex items-center gap-2"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              관리자 모드 (Admin)
            </button>

            <button
              onClick={onOpenDocs}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 hover:text-white hover:border-[#66F2C2]/40 transition-colors flex items-center gap-2"
            >
              <Code className="w-3.5 h-3.5 text-[#66F2C2]" />
              배포 & 수정가이드 (README)
            </button>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#13151B] border border-white/10 hover:border-[#66F2C2]/50 text-[#66F2C2] transition-colors"
              title="맨 위로 이동"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Navigation Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 text-xs">
          <button
            onClick={() => onNavigate('home')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            HOME
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            PROJECTS
          </button>
          <button
            onClick={() => onNavigate('services')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            SERVICES
          </button>
          <button
            onClick={() => onNavigate('lab')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            LAB
          </button>
          <button
            onClick={() => onNavigate('insights')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            INSIGHTS
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            ABOUT
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="text-left text-gray-400 hover:text-[#66F2C2] transition-colors"
          >
            CONTACT
          </button>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-gray-500 border-t border-white/5">
          <div>© 2026 HEEJUN KWON. ALL RIGHTS RESERVED.</div>
          <div className="text-[#66F2C2]/80 font-bold tracking-widest">
            BUILT WITH AI. DIRECTED BY HUMAN.
          </div>
        </div>
      </div>
    </footer>
  );
};
