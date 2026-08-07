import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/projectsData';
import { Project } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ExternalLink, ArrowRight, Layers, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  onInquire: (projectName: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onInquire }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-[#08080A] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <Layers className="w-4 h-4" /> 02 // PORTFOLIO & PROJECTS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              SELECTED PROJECTS
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            생각에 머물지 않고, 직접 기획하고 구축하며 실제 시장에서 운영합니다.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="glass-card rounded-3xl overflow-hidden glass-card-hover group cursor-pointer flex flex-col justify-between border border-white/10 hover:border-[#66F2C2]/40 transition-all duration-300"
            >
              {/* Image Container with Mockup Aspect */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#13151B]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13151B] via-transparent to-black/30" />

                {/* Top Status Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-black/60 backdrop-blur-md border border-white/15 text-white">
                    {project.category}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-mono font-bold backdrop-blur-md flex items-center gap-1.5"
                    style={{
                      backgroundColor: `${project.statusColor}20`,
                      color: project.statusColor,
                      border: `1px solid ${project.statusColor}50`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-ping"
                      style={{ backgroundColor: project.statusColor }}
                    />
                    {project.status}
                  </span>
                </div>

                {/* Hover Quick Action Indicator */}
                <div className="absolute inset-0 bg-[#08080A]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <span className="px-5 py-2.5 rounded-full bg-[#66F2C2] text-[#08080A] font-mono font-bold text-xs flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    프로젝트 상세 분석 보기
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-gray-400">{project.categoryEn}</div>
                  <h3 className="text-2xl font-bold font-heading text-white group-hover:text-[#66F2C2] transition-colors flex items-center justify-between">
                    <span>{project.name}</span>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#66F2C2]" />
                  </h3>
                  <p className="text-sm text-gray-300 font-sans line-clamp-2 leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Action Bar */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-mono font-bold text-[#66F2C2] flex items-center gap-1 group-hover:underline">
                    DETAILS
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={onInquire}
      />
    </section>
  );
};
