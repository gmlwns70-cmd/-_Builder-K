import React, { useState } from 'react';
import { PROCESS_TIMELINE } from '../data/siteData';
import { ChevronRight, Workflow, Sparkles } from 'lucide-react';

export const WhatIBuildSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 bg-[#0D0E12] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <Workflow className="w-4 h-4" /> 03 // EXECUTION FLOW
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              FROM IDEA TO MARKET
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            하나의 아이디어를 사업 구조로 정리하고, 고객이 이해할 수 있는 브랜드로 만들며, 웹사이트와 콘텐츠를 통해 시장에 연결합니다.
          </p>
        </div>

        {/* Interactive Steps Process Flow Bar */}
        <div className="mb-12 overflow-x-auto pb-4 custom-scrollbar">
          <div className="flex items-center min-w-[800px] bg-[#13151B] p-2 rounded-2xl border border-white/10">
            {PROCESS_TIMELINE.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <React.Fragment key={item.step}>
                  <button
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 py-3 px-3 rounded-xl font-mono text-xs transition-all text-center flex flex-col items-center gap-1 ${
                      isActive
                        ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/20 scale-105 z-10'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className={`text-[10px] ${isActive ? 'text-black' : 'text-[#66F2C2]'}`}>
                      STEP {item.step}
                    </span>
                    <span className="font-heading font-bold">{item.name}</span>
                  </button>
                  {idx < PROCESS_TIMELINE.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-gray-600 shrink-0 px-0.5" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Selected Step Spotlight Display */}
        <div className="glass-card p-8 rounded-3xl border border-[#66F2C2]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl font-heading font-black text-[#66F2C2] pointer-events-none">
            {PROCESS_TIMELINE[activeStep].step}
          </div>

          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-xs font-mono text-[#66F2C2]">
              <Sparkles className="w-3.5 h-3.5" />
              STAGE {PROCESS_TIMELINE[activeStep].step}: {PROCESS_TIMELINE[activeStep].ko}
            </div>

            <h3 className="text-3xl font-extrabold font-heading text-white">
              {PROCESS_TIMELINE[activeStep].name}
            </h3>

            <p className="text-lg text-gray-200 font-sans leading-relaxed">
              {PROCESS_TIMELINE[activeStep].desc}
            </p>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>권희준 1인 스튜디오 실전 검증 프로세스</span>
              <button
                onClick={() =>
                  setActiveStep((prev) => (prev + 1) % PROCESS_TIMELINE.length)
                }
                className="text-[#66F2C2] hover:underline flex items-center gap-1 font-bold"
              >
                NEXT STAGE
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
