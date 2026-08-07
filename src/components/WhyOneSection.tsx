import React from 'react';
import { UserCheck, Zap, ShieldCheck, Target, Layers } from 'lucide-react';

export const WhyOneSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0D0E12] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
          <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase inline-block px-3 py-1 rounded-full bg-[#66F2C2]/10 border border-[#66F2C2]/30">
            07 // SOLOPRENEUR ADVANTAGE
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white font-heading tracking-tight">
            WHY ONE?
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-[#66F2C2] font-mono tracking-widest pt-2">
            ONE VISION. ONE BUILDER. FASTER EXECUTION.
          </p>
        </div>

        {/* Core Message Card */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-[#66F2C2]/30 max-w-4xl mx-auto text-center space-y-8 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#66F2C2]/10 rounded-full blur-3xl" />

          {/* Staggered No-Middlemen Typography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-mono text-sm sm:text-base">
            <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-gray-300">기획자가 따로 없습니다.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-gray-300">마케터가 따로 없습니다.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-gray-300">웹 제작자가 따로 없습니다.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-gray-300">AI 담당자가 따로 없습니다.</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#13151B] border border-[#66F2C2]/40 text-lg sm:text-xl font-bold text-white font-sans">
            "한 사람이 처음부터 끝까지 비즈니스의 맥락을 깊이 이해하고 움직입니다."
          </div>

          <p className="text-sm text-gray-300 font-sans leading-relaxed max-w-2xl mx-auto">
            여러 담당자 간의 수많은 회의와 전달 과정에서 사업의 의도가 왜곡되거나 얇아지지 않습니다.
            사업의 본질적 방향과 고객의 진짜 목적을 이해한 사람(권희준)이 직접 기획하고, 디자인하며, 코딩하고, 마케팅합니다.
          </p>

          <div className="pt-6 border-t border-white/10 text-xs font-mono text-gray-400 max-w-xl mx-auto">
            ※ 프로젝트 성격과 규모에 따라 검증된 외부 네트워크 전문가와 협업하지만, 모든 전략과 품질의 책임은 대표자 권희준이 직접 지고 총괄합니다.
          </div>
        </div>
      </div>
    </section>
  );
};
