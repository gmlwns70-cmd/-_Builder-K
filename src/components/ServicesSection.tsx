import React from 'react';
import { SERVICES_DATA } from '../data/siteData';
import { Briefcase, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-24 bg-[#08080A] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> 06 // SERVICES
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              WHAT I CAN BUILD WITH YOU
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            단순 외주 제작이 아닌, 사업 목적을 깊이 이해하고 기획부터 실행까지 책임지는 1인 파트너십 서비스입니다.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.id}
              className="glass-card p-8 rounded-3xl glass-card-hover flex flex-col justify-between space-y-8 border border-white/10 hover:border-[#66F2C2]/40 transition-all"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="font-mono text-[#66F2C2] font-extrabold text-lg">
                    {srv.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-gray-400">
                    범위별 상의 / Custom Scope
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold font-heading text-white">{srv.title}</h3>
                  <p className="text-xs text-[#66F2C2] font-mono mt-0.5">{srv.titleKo}</p>
                  <p className="text-sm text-gray-300 font-sans mt-3 leading-relaxed">
                    {srv.shortDesc}
                  </p>
                </div>

                {/* Target Audience */}
                <div className="p-4 rounded-xl bg-[#0D0E12] border border-white/10 text-xs font-sans text-gray-300 space-y-1">
                  <span className="text-[#66F2C2] font-mono font-bold block">추천 대상:</span>
                  <p>{srv.target}</p>
                </div>

                {/* Deliverables */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase">
                    포함 및 제공 항목 (Deliverables):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {srv.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs font-mono text-gray-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#66F2C2] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Action Button */}
              <button
                onClick={() => onSelectService(srv.titleKo)}
                className="w-full py-3.5 rounded-xl bg-[#1A1D26] hover:bg-[#66F2C2] hover:text-[#08080A] text-white font-mono font-bold text-xs border border-white/15 hover:border-transparent transition-all flex items-center justify-center gap-2 group"
              >
                <span>{srv.titleKo} 상담 신청하기</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
