import React, { useState } from 'react';
import { AI_WORK_SYSTEM_STEPS } from '../data/siteData';
import { Cpu, UserCheck, Bot, Sparkles, Search, Compass, Code, PenTool, Zap, BarChart2 } from 'lucide-react';

export const AiWorkSystemSection: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-5 h-5 text-[#66F2C2]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#66F2C2]" />;
      case 'Code': return <Code className="w-5 h-5 text-[#66F2C2]" />;
      case 'PenTool': return <PenTool className="w-5 h-5 text-[#66F2C2]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#66F2C2]" />;
      case 'BarChart2': return <BarChart2 className="w-5 h-5 text-[#66F2C2]" />;
      default: return <Cpu className="w-5 h-5 text-[#66F2C2]" />;
    }
  };

  return (
    <section className="py-24 bg-[#0D0E12] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <Cpu className="w-4 h-4" /> 05 // AI WORK SYSTEM
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              BUILT WITH AI. <br />
              <span className="text-[#66F2C2]">DIRECTED BY HUMAN.</span>
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-[#13151B] border border-white/15 max-w-lg">
            <p className="text-sm text-gray-200 font-mono leading-relaxed">
              "AI는 단순 제작 속도를 10배 높여주는 도구입니다. 사업의 방향을 결정하고, 가치를 전달하며, 최종 결과물에 책임을 지는 것은 오직 사람입니다."
            </p>
          </div>
        </div>

        {/* Interactive Architecture Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Phase Selector Tabs */}
          <div className="lg:col-span-5 space-y-3">
            {AI_WORK_SYSTEM_STEPS.map((step, idx) => {
              const isSelected = selectedPhase === idx;
              return (
                <button
                  key={step.phase}
                  onClick={() => setSelectedPhase(idx)}
                  className={`w-full p-4 rounded-2xl text-left font-mono transition-all flex items-center justify-between border ${
                    isSelected
                      ? 'bg-[#1A1D26] border-[#66F2C2] text-white shadow-lg'
                      : 'bg-[#13151B]/60 border-white/5 text-gray-400 hover:bg-[#1A1D26]/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#08080A] border border-white/10">
                      {getStepIcon(step.icon)}
                    </div>
                    <div>
                      <div className="text-xs text-[#66F2C2] font-bold">{step.phase}</div>
                      <div className="text-sm font-bold font-heading text-white">{step.ko}</div>
                    </div>
                  </div>

                  <span className={`text-xs px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#66F2C2] text-[#08080A] font-bold' : 'bg-white/5'}`}>
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Dual-Engine Display (Human vs AI) */}
          <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-[#66F2C2]/30 space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#66F2C2] uppercase font-bold">
                <Sparkles className="w-4 h-4" />
                PHASE 0{selectedPhase + 1}: {AI_WORK_SYSTEM_STEPS[selectedPhase].phase} ({AI_WORK_SYSTEM_STEPS[selectedPhase].ko})
              </div>
              <span className="text-xs font-mono text-gray-400">HUMAN × AI SYNERGY</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Human Direction */}
              <div className="p-6 rounded-2xl bg-[#1A1D26] border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                  <UserCheck className="w-4 h-4" /> HUMAN DIRECTION (권희준의 판단)
                </div>
                <p className="text-sm text-gray-200 font-sans leading-relaxed">
                  {AI_WORK_SYSTEM_STEPS[selectedPhase].humanRole}
                </p>
              </div>

              {/* AI Execution */}
              <div className="p-6 rounded-2xl bg-[#1A1D26] border border-blue-500/30 space-y-3">
                <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-bold uppercase">
                  <Bot className="w-4 h-4" /> AI EXECUTION (AI 초고속 생성)
                </div>
                <p className="text-sm text-gray-200 font-sans leading-relaxed">
                  {AI_WORK_SYSTEM_STEPS[selectedPhase].aiRole}
                </p>
              </div>
            </div>

            {/* Bottom Summary Callout */}
            <div className="p-4 rounded-xl bg-[#08080A] border border-white/10 text-xs font-mono text-gray-300 flex items-center justify-between">
              <span>기획, 검수, 책임은 사람이 지고 작업 속도는 AI로 극대화합니다.</span>
              <span className="text-[#66F2C2] font-bold">1-PERSON STUDIO ENGINE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
