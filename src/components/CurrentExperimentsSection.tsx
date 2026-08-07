import React from 'react';
import { CURRENT_EXPERIMENTS } from '../data/siteData';
import { FlaskConical, Clock, Sparkles } from 'lucide-react';

export const CurrentExperimentsSection: React.FC = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'BUILDING':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
          dot: 'bg-emerald-400',
        };
      case 'TESTING':
        return {
          bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          dot: 'bg-amber-400',
        };
      case 'GROWING':
        return {
          bg: 'bg-[#66F2C2]/10 border-[#66F2C2]/30 text-[#66F2C2]',
          dot: 'bg-[#66F2C2]',
        };
      default:
        return {
          bg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
          dot: 'bg-indigo-400',
        };
    }
  };

  return (
    <section id="lab" className="py-24 bg-[#08080A] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <FlaskConical className="w-4 h-4" /> 04 // LAB & EXPERIMENTS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              WHAT I'M BUILDING NOW
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            멈춰있는 포트폴리오가 아닌, 현재 진행 중인 실제 사업과 AI 자동화 시스템 실험 기록입니다.
          </p>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CURRENT_EXPERIMENTS.map((exp) => {
            const badge = getStatusBadge(exp.status);
            return (
              <div
                key={exp.id}
                className="glass-card p-6 sm:p-8 rounded-3xl glass-card-hover space-y-6 flex flex-col justify-between border border-white/10"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border flex items-center gap-2 ${badge.bg}`}>
                      <span className={`w-2 h-2 rounded-full animate-ping ${badge.dot}`} />
                      {exp.status}
                    </span>

                    <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                      {exp.lastUpdated}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white">{exp.title}</h3>

                  <p className="text-sm text-gray-300 font-sans leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 pt-4 border-t border-white/10 font-mono">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>BUILD PROGRESS</span>
                    <span className="text-[#66F2C2] font-bold">{exp.progressPercent}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1D26] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-[#66F2C2] rounded-full transition-all duration-1000"
                      style={{ width: `${exp.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
