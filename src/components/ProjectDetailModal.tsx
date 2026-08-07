import React from 'react';
import { Project } from '../types';
import { X, CheckCircle, ArrowRight, ExternalLink, Sparkles, Layers, ShieldCheck, Target } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#0D0E12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#13151B] sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#66F2C2] animate-pulse" />
            <div>
              <span className="text-xs font-mono text-[#66F2C2] uppercase font-bold tracking-wider">
                {project.category}
              </span>
              <h2 className="text-2xl font-bold font-heading text-white">{project.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-mono font-bold"
              style={{
                backgroundColor: `${project.statusColor}15`,
                color: project.statusColor,
                border: `1px solid ${project.statusColor}40`,
              }}
            >
              {project.status}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 custom-scrollbar">
          {/* Main Hero Banner Image */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10 group">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-[#0D0E12]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xl sm:text-2xl font-bold text-white font-heading">
                {project.tagline}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#13151B] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[#66F2C2] font-mono text-xs font-bold uppercase">
                <Target className="w-4 h-4" /> WHY (프로젝트 기획 배경)
              </div>
              <p className="text-sm text-gray-300 font-sans leading-relaxed">{project.why}</p>
            </div>

            <div className="p-5 rounded-xl bg-[#13151B] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase">
                <ShieldCheck className="w-4 h-4" /> PROBLEM (해결하려는 문제)
              </div>
              <p className="text-sm text-gray-300 font-sans leading-relaxed">{project.problem}</p>
            </div>
          </div>

          {/* SOLUTION */}
          <div className="p-6 rounded-2xl bg-[#13151B] border border-[#66F2C2]/30 space-y-3">
            <div className="flex items-center gap-2 text-[#66F2C2] font-mono text-sm font-bold uppercase">
              <Sparkles className="w-4 h-4" /> SOLUTION (권희준의 해결 방식)
            </div>
            <p className="text-base text-white font-sans leading-relaxed">{project.solution}</p>
          </div>

          {/* PROCESS & BUILD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#66F2C2]" /> PROCESS (실행 단계)
              </h3>
              <div className="space-y-2">
                {project.process.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#181A22] border border-white/5 text-xs text-gray-300 font-mono flex items-start gap-2.5"
                  >
                    <span className="text-[#66F2C2] font-bold shrink-0">0{idx + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[#66F2C2]" /> BUILD (구축 내역 및 스택)
              </h3>
              <div className="space-y-2">
                {project.buildItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#181A22] border border-white/5 text-xs text-gray-300 font-mono flex items-start gap-2"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#66F2C2] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RESULT & NEXT STEP */}
          <div className="p-6 rounded-2xl bg-[#181A22] border border-white/10 space-y-4 font-mono">
            <div>
              <span className="text-xs text-[#66F2C2] font-bold uppercase">RESULT (현재 성과 및 상태)</span>
              <p className="text-sm text-gray-200 mt-1">{project.result}</p>
            </div>
            <div className="pt-3 border-t border-white/10">
              <span className="text-xs text-amber-400 font-bold uppercase">NEXT STEP (향후 로드맵)</span>
              <p className="text-sm text-gray-300 mt-1">{project.nextStep}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 border-t border-white/10 bg-[#13151B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-400 font-mono">
            이 프로젝트와 유사한 방식의 비즈니스 웹 / 마케팅 구축이 필요하신가요?
          </div>
          <button
            onClick={() => {
              onInquire(project.name);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#66F2C2] text-[#08080A] font-mono font-bold text-xs hover:bg-[#52d8aa] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#66F2C2]/15"
          >
            이 방식으로 프로젝트 상담하기
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
