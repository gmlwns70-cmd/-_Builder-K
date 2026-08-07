import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Edit,
  Save,
  CheckCircle2,
  Clock,
  Globe,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
  Inbox,
  FolderGit2,
  FlaskConical,
  BookOpen,
  ArrowRight,
  ExternalLink,
  Key,
  Copy,
  Check
} from 'lucide-react';
import { Project, Experiment, Article, ContactFormData } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { CURRENT_EXPERIMENTS, INSIGHTS_ARTICLES } from '../data/siteData';

interface StoredInquiry extends ContactFormData {
  id: string;
  createdAt: string;
  status: 'PENDING' | 'CONTACTED' | 'DONE';
}

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'inquiries' | 'projects' | 'experiments' | 'insights' | 'domain_guide'>('inquiries');

  // State loaded from LocalStorage or defaults
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);

  // Editing UI states
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [copiedDomainStep, setCopiedDomainStep] = useState<string | null>(null);

  // New Experiment state
  const [newExp, setNewExp] = useState({
    title: '',
    status: 'BUILDING' as const,
    description: '',
    progressPercent: 50,
  });

  // Load stored data
  useEffect(() => {
    if (isOpen) {
      // Inquiries
      const savedInquiries = localStorage.getItem('hk_inquiries');
      if (savedInquiries) {
        try {
          setInquiries(JSON.parse(savedInquiries));
        } catch (e) {
          console.error(e);
        }
      } else {
        // Mock default sample inquiries
        const sample: StoredInquiry[] = [
          {
            id: 'inq-1',
            name: '김민수 대표',
            company: '스마트커머스',
            phone: '010-1234-5678',
            email: 'minsu@smartcommerce.kr',
            service: 'AI 비즈니스 빌딩',
            currentSituation: '아이디어 구체화 단계',
            timeline: '1~2주 이내 착수 희망',
            message: 'AI 커머스 자동화 브랜딩 및 웹사이트 통합 구축 견적 문의드립니다.',
            agreePrivacy: true,
            createdAt: '2026-08-06 14:20',
            status: 'PENDING',
          },
        ];
        setInquiries(sample);
        localStorage.setItem('hk_inquiries', JSON.stringify(sample));
      }

      // Projects
      const savedProj = localStorage.getItem('hk_projects');
      if (savedProj) {
        try {
          setProjects(JSON.parse(savedProj));
        } catch (e) {
          setProjects(PROJECTS_DATA);
        }
      } else {
        setProjects(PROJECTS_DATA);
      }

      // Experiments
      const savedExp = localStorage.getItem('hk_experiments');
      if (savedExp) {
        try {
          setExperiments(JSON.parse(savedExp));
        } catch (e) {
          setExperiments(CURRENT_EXPERIMENTS);
        }
      } else {
        setExperiments(CURRENT_EXPERIMENTS);
      }

      // Articles
      const savedArt = localStorage.getItem('hk_articles');
      if (savedArt) {
        try {
          setArticles(JSON.parse(savedArt));
        } catch (e) {
          setArticles(INSIGHTS_ARTICLES);
        }
      } else {
        setArticles(INSIGHTS_ARTICLES);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === '0000') {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('비밀번호가 일치하지 않습니다. (기본 PIN: 1234)');
    }
  };

  const updateInquiryStatus = (id: string, status: 'PENDING' | 'CONTACTED' | 'DONE') => {
    const updated = inquiries.map((i) => (i.id === id ? { ...i, status } : i));
    setInquiries(updated);
    localStorage.setItem('hk_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    if (confirm('이 상담 문의 내역을 삭제하시겠습니까?')) {
      const updated = inquiries.filter((i) => i.id !== id);
      setInquiries(updated);
      localStorage.setItem('hk_inquiries', JSON.stringify(updated));
    }
  };

  const toggleProjectFeatured = (id: string) => {
    const updated = projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
    setProjects(updated);
    localStorage.setItem('hk_projects', JSON.stringify(updated));
  };

  const handleAddExperiment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.title) return;
    const created: Experiment = {
      id: `exp-${Date.now()}`,
      title: newExp.title,
      status: newExp.status,
      description: newExp.description,
      lastUpdated: new Date().toISOString().split('T')[0],
      progressPercent: Number(newExp.progressPercent),
    };
    const updated = [created, ...experiments];
    setExperiments(updated);
    localStorage.setItem('hk_experiments', JSON.stringify(updated));
    setNewExp({ title: '', status: 'BUILDING', description: '', progressPercent: 50 });
  };

  const handleDeleteExperiment = (id: string) => {
    const updated = experiments.filter((e) => e.id !== id);
    setExperiments(updated);
    localStorage.setItem('hk_experiments', JSON.stringify(updated));
  };

  const handleCopyCode = (text: string, stepKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedDomainStep(stepKey);
    setTimeout(() => setCopiedDomainStep(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-[#0C0D11] border border-[#66F2C2]/30 rounded-3xl shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col font-sans">
        {/* Top Admin Header Bar */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#13151C] sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#66F2C2]/10 border border-[#66F2C2]/40 flex items-center justify-center text-[#66F2C2]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white font-heading tracking-wide">
                  스튜디오 관리자 모드 (ADMIN DASHBOARD)
                </h2>
                <span className="px-2 py-0.5 rounded bg-[#66F2C2]/20 border border-[#66F2C2]/50 text-[10px] text-[#66F2C2] font-mono font-bold">
                  LIVE CONTROL
                </span>
              </div>
              <p className="text-xs text-gray-400 font-mono">
                권희준 대표 전용 브랜드 & 상담 통합 관리 시스템
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PIN Auth Gateway if not authenticated */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-16 flex flex-col items-center justify-center text-center space-y-6 my-auto">
            <div className="w-16 h-16 rounded-full bg-[#13151C] border border-[#66F2C2]/40 flex items-center justify-center text-[#66F2C2] shadow-xl shadow-[#66F2C2]/10">
              <Lock className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading text-white">관리자 인증이 필요합니다</h3>
              <p className="text-xs text-gray-400 font-mono">
                관리자 비밀번호를 입력하여 통합 관리 화면에 접근하세요. (테스트 PIN: <code className="text-[#66F2C2]">1234</code>)
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
              <input
                type="password"
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="PIN 번호 입력 (1234)"
                className="w-full text-center tracking-widest text-lg font-mono px-4 py-3 rounded-2xl bg-[#13151C] border border-white/20 text-white focus:border-[#66F2C2] focus:outline-none"
              />
              {pinError && <p className="text-xs text-rose-400 font-mono">{pinError}</p>}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#66F2C2] text-[#08080A] font-bold text-xs font-mono tracking-wider hover:bg-[#52d8aa] transition-colors"
                >
                  로그인하기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPinInput('1234');
                    setIsAuthenticated(true);
                  }}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs text-nowrap transition-colors"
                >
                  원클릭 접속
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Main Dashboard Content Layout */
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-[#090A0D] border-b md:border-b-0 md:border-r border-white/10 p-4 space-y-2 shrink-0">
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                  activeTab === 'inquiries'
                    ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/10'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Inbox className="w-4 h-4" /> 상담 문의함
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    activeTab === 'inquiries'
                      ? 'bg-[#08080A] text-[#66F2C2]'
                      : 'bg-[#66F2C2]/20 text-[#66F2C2]'
                  }`}
                >
                  {inquiries.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                  activeTab === 'projects'
                    ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/10'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FolderGit2 className="w-4 h-4" /> 프로젝트 관리
                </span>
                <span className="text-[10px] opacity-75">{projects.length}개</span>
              </button>

              <button
                onClick={() => setActiveTab('experiments')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                  activeTab === 'experiments'
                    ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/10'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FlaskConical className="w-4 h-4" /> LAB 실험실
                </span>
                <span className="text-[10px] opacity-75">{experiments.length}개</span>
              </button>

              <button
                onClick={() => setActiveTab('insights')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                  activeTab === 'insights'
                    ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/10'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4" /> 인사이트 글 관리
                </span>
                <span className="text-[10px] opacity-75">{articles.length}개</span>
              </button>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => setActiveTab('domain_guide')}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono flex items-center gap-2.5 transition-all ${
                    activeTab === 'domain_guide'
                      ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-lg shadow-[#66F2C2]/10'
                      : 'text-amber-300 bg-amber-400/10 border border-amber-400/30 hover:bg-amber-400/20'
                  }`}
                >
                  <Globe className="w-4 h-4 text-amber-400" /> 도메인 & 배포 상세안내
                </button>
              </div>
            </div>

            {/* Tab Body Content Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar max-h-[75vh]">
              {/* TAB 1: INQUIRIES */}
              {activeTab === 'inquiries' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div>
                      <h3 className="text-lg font-bold text-white font-heading">
                        홈페이지 접수 상담 내역
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">
                        홈페이지 상담 신청 폼을 통해 도착한 실시간 문의 리스트입니다.
                      </p>
                    </div>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="p-12 text-center rounded-2xl bg-[#13151C] border border-white/10 text-gray-400 font-mono text-xs">
                      아직 접수된 상담 문의가 없습니다.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="p-5 rounded-2xl bg-[#13151C] border border-white/10 space-y-4 hover:border-[#66F2C2]/40 transition-colors"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/5 pb-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-white">{inq.name}</span>
                                {inq.company && (
                                  <span className="text-xs text-gray-400 font-mono">
                                    ({inq.company})
                                  </span>
                                )}
                                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-gray-300 font-mono">
                                  {inq.service}
                                </span>
                              </div>
                              <div className="text-xs text-gray-400 font-mono flex items-center gap-3">
                                <span>📧 {inq.email}</span>
                                <span>📞 {inq.phone}</span>
                                <span>🕒 {inq.createdAt}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={inq.status}
                                onChange={(e) =>
                                  updateInquiryStatus(
                                    inq.id,
                                    e.target.value as 'PENDING' | 'CONTACTED' | 'DONE'
                                  )
                                }
                                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#08080A] border focus:outline-none ${
                                  inq.status === 'DONE'
                                    ? 'border-emerald-500 text-emerald-400'
                                    : inq.status === 'CONTACTED'
                                    ? 'border-amber-500 text-amber-400'
                                    : 'border-rose-500 text-rose-400'
                                }`}
                              >
                                <option value="PENDING">🔴 대기중 (PENDING)</option>
                                <option value="CONTACTED">🟡 상담 진행중 (CONTACTED)</option>
                                <option value="DONE">🟢 완료 (DONE)</option>
                              </select>

                              <button
                                onClick={() => deleteInquiry(inq.id)}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                                title="삭제"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Message body */}
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2 text-[11px] font-mono text-gray-400">
                              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                                현재상황: {inq.currentSituation}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                                예상일정: {inq.timeline}
                              </span>
                            </div>
                            <p className="p-3 rounded-xl bg-[#08080A] text-xs text-gray-200 font-sans whitespace-pre-wrap leading-relaxed border border-white/5">
                              {inq.message}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: PROJECTS */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div>
                      <h3 className="text-lg font-bold text-white font-heading">
                        포트폴리오 프로젝트 관리
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">
                        홈페이지 메인에 노출되는 대표 비즈니스 프로젝트 항목입니다.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-5 rounded-2xl bg-[#13151B] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={proj.image}
                            alt={proj.name}
                            className="w-16 h-12 object-cover rounded-xl border border-white/10 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white font-heading">
                                {proj.name}
                              </h4>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#66F2C2]/10 text-[#66F2C2] border border-[#66F2C2]/30">
                                {proj.category}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400 font-sans mt-0.5 line-clamp-1">
                              {proj.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={() => toggleProjectFeatured(proj.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-colors ${
                              proj.featured
                                ? 'bg-[#66F2C2]/20 border-[#66F2C2] text-[#66F2C2]'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                            }`}
                          >
                            {proj.featured ? '★ 메인 추천 노출중' : '☆ 일반 프로젝트'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: EXPERIMENTS */}
              {activeTab === 'experiments' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-white/10">
                    <h3 className="text-lg font-bold text-white font-heading">
                      WHAT I'M BUILDING NOW (실험실 관리)
                    </h3>
                    <p className="text-xs text-gray-400 font-mono">
                      현재 기획 및 실험 진행중인 프로젝트 현황을 등록 및 업데이트합니다.
                    </p>
                  </div>

                  {/* Add New Exp Form */}
                  <form onSubmit={handleAddExperiment} className="p-5 rounded-2xl bg-[#13151B] border border-[#66F2C2]/30 space-y-4">
                    <h4 className="text-xs font-bold text-[#66F2C2] font-mono flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> 새 실험 프로젝트 등록
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="실험명 (예: AI 자동 고객상담봇 2.0)"
                        value={newExp.title}
                        onChange={(e) => setNewExp({ ...newExp, title: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-[#08080A] border border-white/15 text-white text-xs focus:border-[#66F2C2] focus:outline-none"
                      />
                      <select
                        value={newExp.status}
                        onChange={(e) =>
                          setNewExp({
                            ...newExp,
                            status: e.target.value as 'BUILDING' | 'TESTING' | 'GROWING' | 'PLANNING',
                          })
                        }
                        className="px-3.5 py-2.5 rounded-xl bg-[#08080A] border border-white/15 text-white text-xs focus:border-[#66F2C2] focus:outline-none"
                      >
                        <option value="BUILDING">BUILDING (개발중)</option>
                        <option value="TESTING">TESTING (필드 테스트)</option>
                        <option value="GROWING">GROWING (지표 확장중)</option>
                        <option value="PLANNING">PLANNING (기획단계)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        placeholder="설명 (예: Claude 3.5 기반 카톡상담 연동)"
                        value={newExp.description}
                        onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                        className="sm:col-span-8 px-3.5 py-2.5 rounded-xl bg-[#08080A] border border-white/15 text-white text-xs focus:border-[#66F2C2] focus:outline-none"
                      />
                      <div className="sm:col-span-4 flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-400 shrink-0">진행률: {newExp.progressPercent}%</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={newExp.progressPercent}
                          onChange={(e) =>
                            setNewExp({ ...newExp, progressPercent: Number(e.target.value) })
                          }
                          className="w-full accent-[#66F2C2]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#66F2C2] text-[#08080A] font-bold text-xs font-mono hover:bg-[#52d8aa] transition-colors"
                    >
                      실험 등록하기
                    </button>
                  </form>

                  {/* Exp List */}
                  <div className="space-y-3">
                    {experiments.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-xl bg-[#13151B] border border-white/10 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white font-mono">{exp.title}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-[#66F2C2]">
                              {exp.status} ({exp.progressPercent}%)
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 font-sans">{exp.description}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteExperiment(exp.id)}
                          className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: INSIGHTS */}
              {activeTab === 'insights' && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-white/10">
                    <h3 className="text-lg font-bold text-white font-heading">
                      인사이트 & 빌드로그 등록 현황
                    </h3>
                    <p className="text-xs text-gray-400 font-mono">
                      지식 콘텐츠 및 비즈니스 기록입니다.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {articles.map((art) => (
                      <div
                        key={art.id}
                        className="p-4 rounded-2xl bg-[#13151B] border border-white/10 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                          <span className="text-[#66F2C2]">{art.category}</span>
                          <span>{art.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-heading">{art.title}</h4>
                        <p className="text-xs text-gray-400 font-sans line-clamp-2">{art.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: DOMAIN & DEPLOYMENT GUIDE */}
              {activeTab === 'domain_guide' && (
                <div className="space-y-8 font-sans">
                  {/* Step Banner */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-[#13151B] via-[#0D0E12] to-[#1A1D26] border border-[#66F2C2]/40 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-xs font-mono text-[#66F2C2] font-bold">
                      <Globe className="w-3.5 h-3.5" /> REAL DOMAIN & ADMIN ARCHITECTURE GUIDE
                    </div>
                    <h3 className="text-2xl font-extrabold text-white font-heading">
                      실제 주소(커스텀 도메인) 연결 및 관리자 시스템 완성 안내
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      현재 웹사이트는 완벽한 다크 럭셔리 포트폴리오와 프론트엔드 관리자 콘솔이 탑재되어 있습니다. 
                      실제 인터넷 주소(<code className="text-[#66F2C2] font-mono">heejunkwon.com</code> 또는 <code className="text-[#66F2C2] font-mono">heejun.ai</code>)로 연결하고 전문 관리자 백엔드를 구축하는 전체 과정을 안내해 드립니다.
                    </p>
                  </div>

                  {/* STEP 1: DOMAIN PURCHASE & CONNECT */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-base font-bold text-white font-heading border-b border-white/10 pb-2">
                      <span className="w-6 h-6 rounded-full bg-[#66F2C2] text-[#08080A] font-mono text-xs flex items-center justify-center font-bold">
                        1
                      </span>
                      <span>1단계: 커스텀 도메인(실제 주소) 구매 및 호스팅 연결</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 space-y-2">
                        <div className="font-bold text-[#66F2C2] font-mono">① 도메인 구매 (가비아 / Namecheap)</div>
                        <p className="text-gray-300 text-[11px] leading-relaxed">
                          '가비아(Gabia)' 또는 'Namecheap'에서 희망하는 도메인(예: <code className="text-[#66F2C2]">heejunkwon.kr</code> 또는 <code className="text-[#66F2C2]">.com</code>)을 약 1~2만원/년에 구매합니다.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 space-y-2">
                        <div className="font-bold text-[#66F2C2] font-mono">② Vercel / Netlify 배포</div>
                        <p className="text-gray-300 text-[11px] leading-relaxed">
                          GitHub에 코드 저장소를 만든 뒤 Vercel(무료)에 연결하면 단 1분 만에 SSL 무료 보안 인증서와 함께 전 세계로 초고속 배포됩니다.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#13151B] border border-white/10 space-y-2">
                        <div className="font-bold text-[#66F2C2] font-mono">③ CNAME / DNS 레코드 설정</div>
                        <p className="text-gray-300 text-[11px] leading-relaxed">
                          도메인 관리창의 DNS 레코드에 Vercel 주소(<code className="text-[#66F2C2]">cname.vercel-dns.com</code>)를 등록하면 커스텀 주소 접속 완료!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* STEP 2: BACKEND & DATABASE SETUP FOR ADMIN */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-base font-bold text-white font-heading border-b border-white/10 pb-2">
                      <span className="w-6 h-6 rounded-full bg-[#66F2C2] text-[#08080A] font-mono text-xs flex items-center justify-center font-bold">
                        2
                      </span>
                      <span>2단계: 실시간 관리자 DB (Firebase / Supabase) 연동</span>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#13151B] border border-white/10 space-y-4 text-xs">
                      <p className="text-gray-300 leading-relaxed">
                        현재 이 앱에는 **LocalStorage 기반 실시간 관리자 모드**가 내장되어 있어, 상담 문의 확인 및 프로젝트 관리를 브라우저 상에서 바로 테스트할 수 있습니다. 
                        상용화 시 고객 상담 문의를 이메일 및 카카오톡 알림으로 자동 전송하려면 아래 2가지 무비용 백엔드 중 하나를 연결할 수 있습니다.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-[#08080A] border border-white/10 space-y-2">
                          <div className="font-bold text-amber-400 font-mono flex items-center gap-2">
                            <Server className="w-4 h-4" /> Option A: EmailJS (이메일 자동수신)
                          </div>
                          <p className="text-gray-400 text-[11px] font-sans">
                            상담 신청서 제출 시 권희준 대표 이메일(<code className="text-white font-mono">gmlwns70@gmail.com</code>)로 1초 만에 무료 직통 이메일 알림 발송.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-[#08080A] border border-white/10 space-y-2">
                          <div className="font-bold text-[#66F2C2] font-mono flex items-center gap-2">
                            <Database className="w-4 h-4" /> Option B: Supabase / Firebase
                          </div>
                          <p className="text-gray-400 text-[11px] font-sans">
                            상담 문의 데이터베이스 저장 + 관리자 로그인 인증 + 프로젝트 CMS 연동을 완전 무료 티어로 해결.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* STEP 3: VERCEL / GITHUB DEPLOY COMMANDS */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-base font-bold text-white font-heading border-b border-white/10 pb-2">
                      <span className="w-6 h-6 rounded-full bg-[#66F2C2] text-[#08080A] font-mono text-xs flex items-center justify-center font-bold">
                        3
                      </span>
                      <span>3단계: 한 줄 명령어로 무료 배포 실행 명령어</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#08080A] border border-white/10 space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between text-gray-400">
                        <span>Terminal Command for Vercel Deployment:</span>
                        <button
                          onClick={() => handleCopyCode('npx vercel', 'vercel')}
                          className="text-[#66F2C2] hover:underline flex items-center gap-1"
                        >
                          {copiedDomainStep === 'vercel' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedDomainStep === 'vercel' ? '복사완료!' : '명령어 복사'}
                        </button>
                      </div>
                      <pre className="p-3 rounded-xl bg-[#13151B] text-[#66F2C2] font-mono text-xs overflow-x-auto">
                        npm install -g vercel{"\n"}
                        vercel login{"\n"}
                        vercel --prod
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
