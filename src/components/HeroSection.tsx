import React, { useState } from 'react';
import { ArrowRight, Sparkles, Terminal, Activity, Layers, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#08080A] bg-grid-pattern border-b border-white/10"
    >
      {/* Dynamic Mouse Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-40"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(102, 242, 194, 0.12), transparent 80%)`,
        }}
      />

      {/* Decorative Gradient Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#66F2C2]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Ticker Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13151B] border border-white/10 text-xs font-mono text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#66F2C2] animate-ping" />
            <span className="text-[#66F2C2] font-semibold">LIVE STUDIO</span>
            <span className="text-gray-500">|</span>
            <span>AI Business Builder & Solopreneur Studio</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#66F2C2]" />
              4 Active Projects
            </span>
            <span>•</span>
            <span>1-Person Execution</span>
          </div>
        </div>

        {/* Hero Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Typography Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <div className="font-mono text-xs text-[#66F2C2] tracking-[0.25em] uppercase font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                AI BUSINESS BUILDER • HEEJUN KWON
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] font-heading">
                아이디어를 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-[#66F2C2]">
                  사업으로 만듭니다.
                </span>
              </h1>
            </div>

            <p className="text-lg sm:text-2xl text-gray-300 font-light leading-relaxed max-w-2xl">
              <strong className="text-white font-medium">AI로 생각하고, 직접 만들고, 시장으로 연결합니다.</strong>
              <br />
              <span className="text-base text-gray-400 mt-2 block font-sans">
                한 사람이 AI를 활용해 사업 기획, 브랜드, 웹사이트, 콘텐츠, 마케팅, 자동화까지 얼마나 빠르고 완성도 높게 실행할 수 있는지를 증명합니다.
              </span>
            </p>

            {/* Additional Mantra Quote */}
            <div className="p-4 rounded-xl bg-[#13151B]/80 border-l-2 border-[#66F2C2] text-sm text-gray-300 font-mono">
              "혼자서 어디까지 만들 수 있는지 실전 시장에서 실험합니다."
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="px-7 py-4 rounded-xl bg-[#66F2C2] text-[#08080A] font-mono font-bold text-sm tracking-wider hover:bg-[#52d8aa] transition-all transform hover:-translate-y-0.5 shadow-xl shadow-[#66F2C2]/15 flex items-center gap-2 group"
              >
                프로젝트 보기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="px-7 py-4 rounded-xl bg-[#13151B] border border-white/15 text-white font-mono font-semibold text-sm hover:border-[#66F2C2]/50 hover:bg-[#1A1D26] transition-all flex items-center gap-2"
              >
                함께 시작하기
                <ArrowUpRight className="w-4 h-4 text-[#66F2C2]" />
              </button>
            </div>
          </div>

          {/* Studio Profile / Feature Card Column */}
          <div className="lg:col-span-4">
            <div className="glass-card p-6 rounded-2xl relative overflow-hidden space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-12 px-3.5 rounded-xl bg-[#1A1D26] border border-white/10 flex items-center justify-center text-[#66F2C2] font-heading font-extrabold text-xs tracking-wider whitespace-nowrap">
                    Builder K
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-base">권희준</h3>
                    <p className="text-xs text-gray-400 font-mono">HEEJUN KWON</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-[11px] font-mono text-[#66F2C2]">
                  FOUNDER
                </span>
              </div>

              {/* Core Philosophy Bullets */}
              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-start gap-2.5 text-gray-300">
                  <Sparkles className="w-4 h-4 text-[#66F2C2] shrink-0 mt-0.5" />
                  <span><strong>AI Business Builder:</strong> 기획부터 운영까지 1인 직접 책임</span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-300">
                  <Layers className="w-4 h-4 text-[#66F2C2] shrink-0 mt-0.5" />
                  <span><strong>Field & Market:</strong> 통신·영업·마케팅 현장 실전 경험</span>
                </div>
                <div className="flex items-start gap-2.5 text-gray-300">
                  <Activity className="w-4 h-4 text-[#66F2C2] shrink-0 mt-0.5" />
                  <span><strong>Fast Execution:</strong> 아이디어에서 출시까지 초단기 완수</span>
                </div>
              </div>

              {/* Quick Numbers Bar */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-mono">
                <div className="p-2 rounded-lg bg-[#08080A]">
                  <div className="text-lg font-bold text-white font-heading">1인</div>
                  <div className="text-[10px] text-gray-400">스튜디오</div>
                </div>
                <div className="p-2 rounded-lg bg-[#08080A]">
                  <div className="text-lg font-bold text-[#66F2C2] font-heading">4+</div>
                  <div className="text-[10px] text-gray-400">프로젝트</div>
                </div>
                <div className="p-2 rounded-lg bg-[#08080A]">
                  <div className="text-lg font-bold text-white font-heading">100%</div>
                  <div className="text-[10px] text-gray-400">직접 실행</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => onNavigate('identity')}
            className="flex flex-col items-center gap-2 text-xs font-mono text-gray-400 hover:text-[#66F2C2] transition-colors group"
          >
            <span>SCROLL TO EXPLORE</span>
            <div className="w-5 h-9 rounded-full border border-white/20 p-1 flex justify-center group-hover:border-[#66F2C2]">
              <div className="w-1 h-2 rounded-full bg-[#66F2C2] animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
