import React, { useState, useEffect } from 'react';
import { ContactFormData } from '../types';
import { PLACEHOLDERS } from '../data/siteData';
import { Mail, MessageCircle, Send, CheckCircle2, Copy, Sparkles, AlertCircle } from 'lucide-react';

interface ContactCtaSectionProps {
  preselectedService?: string;
  preselectedProject?: string;
}

export const ContactCtaSection: React.FC<ContactCtaSectionProps> = ({
  preselectedService,
  preselectedProject,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: 'AI 비즈니스 빌딩',
    currentSituation: '아이디어 구체화 단계',
    timeline: '1~2주 이내 착수 희망',
    message: '',
    agreePrivacy: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedKakao, setCopiedKakao] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
    if (preselectedProject) {
      setFormData((prev) => ({
        ...prev,
        message: `[${preselectedProject}] 프로젝트 연계 문의드립니다.\n` + prev.message,
      }));
    }
  }, [preselectedService, preselectedProject]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PLACEHOLDERS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyKakao = () => {
    navigator.clipboard.writeText(PLACEHOLDERS.kakao);
    setCopiedKakao(true);
    setTimeout(() => setCopiedKakao(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('성함을 입력해 주세요.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('올바른 이메일 주소를 입력해 주세요.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('연락처를 입력해 주세요.');
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg('문의 내용을 작성해 주세요.');
      return;
    }
    if (!formData.agreePrivacy) {
      setErrorMsg('개인정보 수집 동의에 체크해 주세요.');
      return;
    }

    setErrorMsg('');

    // Save inquiry to localStorage for Admin Mode Dashboard
    try {
      const now = new Date();
      const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
        now.getDate()
      ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;

      const newInquiry = {
        ...formData,
        id: `inq-${Date.now()}`,
        createdAt: formattedDate,
        status: 'PENDING',
      };

      const existing = localStorage.getItem('hk_inquiries');
      const list = existing ? JSON.parse(existing) : [];
      const updatedList = [newInquiry, ...list];
      localStorage.setItem('hk_inquiries', JSON.stringify(updatedList));
    } catch (e) {
      console.error(e);
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#08080A] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#66F2C2]/10 border border-[#66F2C2]/30">
            <Sparkles className="w-3.5 h-3.5" /> 10 // START A PROJECT
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white font-heading tracking-tight">
            HAVE AN IDEA?
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#66F2C2] font-heading">
            아이디어가 있다면 같이 만들어봅시다.
          </p>
          <p className="text-base sm:text-lg text-gray-300 font-sans max-w-xl mx-auto pt-2">
            사업 아이디어부터 브랜드, 홈페이지, 콘텐츠, 마케팅까지. 생각을 실제 시장 결과물로 연결합니다.
          </p>
        </div>

        {/* Quick Contact Placeholders & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-6">
              <h3 className="text-lg font-bold font-heading text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-[#66F2C2]" /> 빠른 직통 연락처
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                문의 폼 작성이 부담스러우시다면 이메일이나 카카오톡으로 바로 메시지를 보내실 수 있습니다.
              </p>

              {/* Email Contact Placeholder Box */}
              <div className="p-4 rounded-2xl bg-[#13151B] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1.5 text-white font-bold">
                    <Mail className="w-4 h-4 text-[#66F2C2]" /> DIRECT EMAIL
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="text-[#66F2C2] hover:underline flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedEmail ? '복사됨!' : '주소 복사'}
                  </button>
                </div>
                <div className="font-mono text-xs text-gray-200 select-all bg-[#08080A] p-2.5 rounded-lg border border-white/5 overflow-x-auto">
                  {/* EMAIL_ADDRESS placeholder */}
                  {PLACEHOLDERS.email}
                </div>
              </div>

              {/* Kakao Contact Placeholder Box */}
              <div className="p-4 rounded-2xl bg-[#13151B] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1.5 text-white font-bold">
                    <MessageCircle className="w-4 h-4 text-amber-400" /> KAKAO TALK OPEN CHAT
                  </span>
                  <button
                    onClick={handleCopyKakao}
                    className="text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedKakao ? '복사됨!' : '링크 복사'}
                  </button>
                </div>
                <a
                  href={PLACEHOLDERS.kakao}
                  target="_blank"
                  rel="noreferrer"
                  className="block font-mono text-xs text-amber-300 hover:underline bg-[#08080A] p-2.5 rounded-lg border border-white/5 truncate"
                >
                  {/* KAKAO_CONTACT_URL placeholder */}
                  {PLACEHOLDERS.kakao}
                </a>
              </div>

              {/* Guarantee Box */}
              <div className="p-4 rounded-xl bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-xs text-gray-300 font-sans space-y-1">
                <span className="text-[#66F2C2] font-mono font-bold block">1인 대표 직접 회신:</span>
                <p>문의해 주신 소중한 내용은 대표 권희준이 24시간 이내 직접 검토 후 답변드립니다.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-8">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-[#66F2C2]/30 space-y-6">
              <div className="border-b border-white/10 pb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white">프로젝트 상담 신청서</h3>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    PROJECT INQUIRY FORM (CONFIDENTIAL)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-xs font-mono text-[#66F2C2]">
                  FREE CONSULTING
                </span>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#13151B] border border-[#66F2C2] text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#66F2C2]/20 text-[#66F2C2] flex items-center justify-center mx-auto border border-[#66F2C2]/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold font-heading text-white">
                    상담 신청이 완료되었습니다!
                  </h4>
                  <p className="text-sm text-gray-300 max-w-md mx-auto">
                    권희준 대표가 내용을 작성해 주신 연락처(이메일/전화)로 24시간 이내 정성껏 검토 후 연락드리겠습니다.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, message: '' }));
                    }}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors"
                  >
                    새 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2 font-mono">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">
                        성함 <span className="text-[#66F2C2]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="홍길동 대표"
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">회사 또는 브랜드명</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="브랜드명 / 개인일 경우 미입력 가능"
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">
                        연락처 <span className="text-[#66F2C2]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="010-0000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">
                        이메일 <span className="text-[#66F2C2]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">원하는 서비스</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      >
                        <option value="AI 비즈니스 빌딩">01 AI 비즈니스 빌딩 (기획~웹~마케팅)</option>
                        <option value="AI 기반 홈페이지 구축">02 AI 기반 홈페이지 구축 (UX/UI)</option>
                        <option value="AI 마케팅 유입 시스템">03 AI 마케팅 유입 시스템 (SEO/SNS)</option>
                        <option value="현장 맞춤형 사업 컨설팅">04 현장 맞춤형 사업 컨설팅 (영업/매장)</option>
                        <option value="기타 프로젝트 문의">기타 협업 및 프로젝트 문의</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300">현재 상황</label>
                      <select
                        value={formData.currentSituation}
                        onChange={(e) =>
                          setFormData({ ...formData, currentSituation: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors"
                      >
                        <option value="아이디어 구체화 단계">아이디어 구체화 단계</option>
                        <option value="기존 사업 디지털 전환 필요">기존 사업 디지털 전환 필요</option>
                        <option value="홈페이지 구축 급구">홈페이지 구축 급구</option>
                        <option value="고객 유입/마케팅 극복 필요">고객 유입/마케팅 극복 필요</option>
                        <option value="기타">기타</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-gray-300">
                      문의 내용 <span className="text-[#66F2C2]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="구상하고 계신 사업 내용, 현재 겪고 계신 문제점, 원하시는 프로젝트 방향을 자유롭게 적어주세요."
                      className="w-full px-4 py-3 rounded-xl bg-[#13151B] border border-white/15 text-white text-sm focus:border-[#66F2C2] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="agreePrivacy"
                      checked={formData.agreePrivacy}
                      onChange={(e) =>
                        setFormData({ ...formData, agreePrivacy: e.target.checked })
                      }
                      className="w-4 h-4 rounded bg-[#13151B] border-white/20 text-[#66F2C2] focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="agreePrivacy" className="text-xs text-gray-300 font-mono cursor-pointer">
                      [필수] 개인정보 수집 및 상담 목적 이용에 동의합니다.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#66F2C2] text-[#08080A] font-mono font-bold text-sm tracking-wider hover:bg-[#52d8aa] transition-all shadow-xl shadow-[#66F2C2]/15 flex items-center justify-center gap-2 group"
                  >
                    <span>프로젝트 상담 신청 보내기</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
