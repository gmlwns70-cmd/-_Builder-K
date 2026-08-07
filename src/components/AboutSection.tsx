import React from 'react';
import { ABOUT_SKILLS, PLACEHOLDERS } from '../data/siteData';
import { User, PhoneCall, TrendingUp, Globe, Bot, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#08080A] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3 mb-16">
          <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
            <User className="w-4 h-4" /> 08 // ABOUT HEEJUN KWON
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            FROM SALES TO AI BUSINESS.
          </h2>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Card & Photo Placeholder Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
              {/* Profile Image Frame with replacement comment */}
              <div className="relative h-96 rounded-2xl overflow-hidden border border-white/10 mb-6 bg-[#13151B]">
                {/* 
                  =======================================================
                  [프로필 이미지 교체 위치 / Replace Profile Photo Here]
                  Replace PLACEHOLDERS.photo or update src below with your actual image URL/path.
                  e.g., src="/assets/images/heejun-kwon.jpg"
                  =======================================================
                */}
                <img
                  src={PLACEHOLDERS.photo}
                  alt="권희준 Profile"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-[#66F2C2] text-[#08080A] font-mono font-bold text-xs">
                    HEEJUN KWON
                  </span>
                  <p className="text-sm font-bold text-white font-heading mt-2">
                    AI Business Builder & Founder
                  </p>
                </div>
              </div>

              {/* Profile Meta Cards */}
              <div className="space-y-3 font-mono text-xs text-gray-300">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-gray-400">ROLE</span>
                  <span className="text-white font-bold">1-Person Studio Founder</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-gray-400">EXPERIENCE</span>
                  <span className="text-white font-bold">Telecom Field & Digital Building</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">FOCUS</span>
                  <span className="text-[#66F2C2] font-bold">AI Business Execution</span>
                </div>
              </div>
            </div>
          </div>

          {/* Story Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="prose prose-invert max-w-none space-y-6 font-sans text-gray-300 text-base leading-relaxed">
              <p className="text-xl text-white font-medium leading-relaxed">
                "고객을 직접 만나는 통신 영업 현장에서 첫 사업의 감각을 얻었습니다."
              </p>

              <p>
                매일 수많은 고객과 마주하며, 사람들이 어떤 지점에서 망설이고, 어떤 말에 설득되며, 무엇이 실제 구매 결정을 이끄는지를 현장에서 몸소 익혔습니다. 매장 운영, 판매 전략, 직원 교육, 지역 소상공인 마케팅을 경험하며 '고객 유입과 전환'의 본질을 깨달았습니다.
              </p>

              <p>
                이후 활동 영역을 온라인 콘텐츠, 워드프레스, GitHub Pages 기반 홈페이지 구축 및 신규 사업 기획으로 넓혔습니다. 그리고 AI 기술을 만난 뒤, 한 사람이 실행할 수 있는 비즈니스의 범위와 속도가 수십 배 확장되는 것을 직접 경험했습니다.
              </p>

              <p>
                현재는 AI를 단순 기술이 아닌 '실행력 증폭 도구'로 활용하여 사업을 기획하고, 브랜드를 만들고, 웹사이트와 콘텐츠를 구축하며, 실제 시장에서 사업을 테스트하고 운영하는 <strong className="text-[#66F2C2]">AI Business Builder</strong>로 활동하고 있습니다.
              </p>
            </div>

            {/* Skills & Capability Tags */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block">
                CORE CAPABILITIES & DOMAINS:
              </span>
              <div className="flex flex-wrap gap-2">
                {ABOUT_SKILLS.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-[#13151B] border border-white/10 text-xs font-mono text-gray-300 hover:border-[#66F2C2]/50 hover:text-[#66F2C2] transition-colors"
                  >
                    #{skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
