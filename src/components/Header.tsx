import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Code, Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenDocs: () => void;
  onOpenAdmin: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDocs, onOpenAdmin, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['home', 'projects', 'services', 'lab', 'insights', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'lab', label: 'LAB' },
    { id: 'insights', label: 'INSIGHTS' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08080A]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="group text-left flex items-center gap-3 focus:outline-none"
        >
          <div className="h-10 px-2.5 rounded-lg bg-[#1A1D26] border border-white/10 flex items-center justify-center group-hover:border-[#66F2C2]/50 transition-colors shrink-0">
            <span className="font-heading font-bold text-xs text-[#66F2C2] tracking-wider whitespace-nowrap">Builder K</span>
          </div>
          <div>
            <div className="font-heading font-bold text-base tracking-wider text-white group-hover:text-[#66F2C2] transition-colors flex items-center gap-2">
              HEEJUN KWON
              <span className="inline-block w-2 h-2 rounded-full bg-[#66F2C2] animate-pulse"></span>
            </div>
            <div className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
              AI Business Builder
            </div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#13151B]/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-mono tracking-wider transition-all rounded-full ${
                  isActive
                    ? 'text-[#08080A] bg-[#66F2C2] font-semibold shadow-sm'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#66F2C2]/10 hover:bg-[#66F2C2]/20 text-[#66F2C2] border border-[#66F2C2]/30 flex items-center gap-1.5 transition-colors"
            title="관리자 모드 (접수된 상담 문의 & 프로젝트 관리)"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            ADMIN
          </button>

          <button
            onClick={onOpenDocs}
            className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 flex items-center gap-1.5 transition-colors"
            title="배포 가이드 및 가이드 문서"
          >
            <Code className="w-3.5 h-3.5 text-[#66F2C2]" />
            DEPLOY DOCS
          </button>
          
          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 rounded-full text-xs font-mono font-semibold bg-[#66F2C2] text-[#08080A] hover:bg-[#52d8aa] transition-all flex items-center gap-1 shadow-lg shadow-[#66F2C2]/10"
          >
            PROJECT INQUIRY
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenDocs}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
            title="Deploy Docs"
          >
            <Code className="w-4 h-4 text-[#66F2C2]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#1A1D26] border border-white/10 text-gray-200 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[70px] bg-[#0D0E12]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all shadow-2xl">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-3 rounded-xl font-mono text-sm tracking-widest flex items-center justify-between ${
                  activeSection === item.id
                    ? 'bg-[#66F2C2]/10 text-[#66F2C2] border border-[#66F2C2]/30 font-bold'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && <span className="w-2 h-2 rounded-full bg-[#66F2C2]" />}
              </button>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-xl bg-[#66F2C2] text-[#08080A] font-mono font-bold text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                프로젝트 상담하기
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
