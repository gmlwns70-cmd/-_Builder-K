import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { ProjectsSection } from './components/ProjectsSection';
import { WhatIBuildSection } from './components/WhatIBuildSection';
import { CurrentExperimentsSection } from './components/CurrentExperimentsSection';
import { AiWorkSystemSection } from './components/AiWorkSystemSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyOneSection } from './components/WhyOneSection';
import { AboutSection } from './components/AboutSection';
import { InsightsSection } from './components/InsightsSection';
import { ContactCtaSection } from './components/ContactCtaSection';
import { Footer } from './components/Footer';
import { ExportDocsModal } from './components/ExportDocsModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [docsModalOpen, setDocsModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<string>('');

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    handleNavigate('contact');
  };

  const handleInquireProject = (projectName: string) => {
    setSelectedProject(projectName);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F5F5F2] font-sans selection:bg-[#66F2C2] selection:text-[#08080A] relative">
      {/* Fixed Navigation Header */}
      <Header
        onOpenDocs={() => setDocsModalOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Page Sections Flow */}
      <main>
        {/* 1. HERO */}
        <HeroSection onNavigate={handleNavigate} />

        {/* 2. IDENTITY (I BUILD BUSINESSES.) */}
        <IdentitySection />

        {/* 3. SELECTED PROJECTS */}
        <ProjectsSection onInquire={handleInquireProject} />

        {/* 4. WHAT I BUILD (FROM IDEA TO MARKET) */}
        <WhatIBuildSection />

        {/* 5. CURRENT EXPERIMENTS (WHAT I'M BUILDING NOW) */}
        <CurrentExperimentsSection />

        {/* 6. AI WORK SYSTEM (BUILT WITH AI. DIRECTED BY HUMAN.) */}
        <AiWorkSystemSection />

        {/* 7. SERVICES (WHAT I CAN BUILD WITH YOU) */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 8. WHY ONE (WHY ONE?) */}
        <WhyOneSection />

        {/* 9. ABOUT HEEJUN KWON (FROM SALES TO AI BUSINESS) */}
        <AboutSection />

        {/* 10. INSIGHTS & BUILD LOG */}
        <InsightsSection />

        {/* 11. CONTACT CTA (HAVE AN IDEA?) */}
        <ContactCtaSection
          preselectedService={selectedService}
          preselectedProject={selectedProject}
        />
      </main>

      {/* 12. FOOTER */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDocs={() => setDocsModalOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Documentation & GitHub Export Guide Modal */}
      <ExportDocsModal
        isOpen={docsModalOpen}
        onClose={() => setDocsModalOpen(false)}
      />

      {/* Admin Control Center Dashboard Modal */}
      <AdminDashboard
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />
    </div>
  );
}
