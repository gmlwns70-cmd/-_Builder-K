import React from 'react';
import { IDENTITY_CARDS } from '../data/siteData';
import { BrainCircuit, Layers, TrendingUp, Cpu, CheckCircle2 } from 'lucide-react';

export const IdentitySection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit':
        return <BrainCircuit className="w-6 h-6 text-[#66F2C2]" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-[#66F2C2]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-[#66F2C2]" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-[#66F2C2]" />;
      default:
        return <BrainCircuit className="w-6 h-6 text-[#66F2C2]" />;
    }
  };

  return (
    <section id="identity" className="py-24 bg-[#0D0E12] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase">
              01 // IDENTITY
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              I BUILD BUSINESSES.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            아이디어를 발견하고, 사업 구조를 설계하고, 브랜드와 웹사이트를 만들고, 콘텐츠와 마케팅을 연결합니다.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {IDENTITY_CARDS.map((card) => (
            <div
              key={card.num}
              className="glass-card p-6 rounded-2xl glass-card-hover flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#66F2C2] font-bold px-2.5 py-1 rounded bg-[#66F2C2]/10 border border-[#66F2C2]/20">
                    {card.num}
                  </span>
                  <div className="p-2.5 rounded-xl bg-[#1A1D26] border border-white/10 group-hover:border-[#66F2C2]/50 transition-colors">
                    {getIcon(card.icon)}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#66F2C2] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">{card.titleKo}</p>
                </div>

                <p className="text-xs text-gray-300 font-sans leading-relaxed pt-2 border-t border-white/10">
                  {card.desc}
                </p>
              </div>

              {/* Items List */}
              <div className="space-y-2 pt-4 border-t border-white/10">
                {card.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#66F2C2] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
