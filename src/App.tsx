import React, { useState, useEffect } from 'react';
import { PageRoute, SolarAssessmentInput, AssessmentResult, ResourceDocument } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { AssessmentModal } from './components/Modals/AssessmentModal';
import { BrochureViewerModal } from './components/Modals/BrochureViewerModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolarisPage } from './pages/SolarisPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { BamutakuddeStoryPage } from './pages/BamutakuddeStoryPage';
import { HSQEPage } from './pages/HSQEPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';

import { RESOURCE_DOCUMENTS } from './data/companyData';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  solutions: '/solutions',
  solaris: '/ad-imperium-solaris',
  industries: '/industries',
  projects: '/projects',
  bamutakudde: '/ad-imperium-solaris/projects/bamutakudde-at-night',
  hsqe: '/hsqe',
  resources: '/resources',
  contact: '/contact'
};

const getRouteFromPath = (pathname: string): PageRoute => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const match = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([, path]) => path === normalized
  );
  return match ? match[0] : 'home';
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );
  const [contactInitialSubject, setContactInitialSubject] = useState<string | undefined>(undefined);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
  const [prefilledSector, setPrefilledSector] = useState<string | undefined>(undefined);
  const [prefilledInput, setPrefilledInput] = useState<SolarAssessmentInput | null>(null);
  const [prefilledResult, setPrefilledResult] = useState<AssessmentResult | null>(null);

  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<ResourceDocument | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top and sync browser path when changing route
  const handleNavigate = (route: PageRoute) => {
    if (route !== 'contact') {
      setContactInitialSubject(undefined);
    }
    setActiveRoute(route);
    const targetPath = ROUTE_PATHS[route] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePartnerWithBamutakudde = () => {
    setContactInitialSubject('AD IMPERIUM SOLARIS — Bamutakudde Community Lighting Partnership');
    setActiveRoute('contact');
    const targetPath = ROUTE_PATHS.contact;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: 'contact' }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAssessmentModal = (sector?: string) => {
    setPrefilledSector(typeof sector === 'string' ? sector : undefined);
    setIsAssessmentModalOpen(true);
  };

  const handleOpenAssessmentWithData = (input: SolarAssessmentInput, result: AssessmentResult) => {
    setPrefilledSector(undefined);
    setPrefilledInput(input);
    setPrefilledResult(result);
    setIsAssessmentModalOpen(true);
  };

  const handleOpenDocModal = (doc: ResourceDocument) => {
    setSelectedDoc(doc);
    setIsBrochureModalOpen(true);
  };

  const handleOpenDefaultBrochure = () => {
    setSelectedDoc(RESOURCE_DOCUMENTS[0]);
    setIsBrochureModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-slate-950">
      <SEOHead activeRoute={activeRoute} />

      {/* Corporate Header */}
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onRequestAssessment={() => handleOpenAssessmentModal()}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onRequestAssessment={handleOpenAssessmentModal}
            onOpenAuditWithData={handleOpenAssessmentWithData}
          />
        )}

        {activeRoute === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
            onOpenBrochure={handleOpenDefaultBrochure}
          />
        )}

        {activeRoute === 'solutions' && (
          <SolutionsPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
          />
        )}

        {activeRoute === 'solaris' && (
          <SolarisPage
            onNavigate={handleNavigate}
            onRequestAssessment={handleOpenAssessmentModal}
            onOpenAuditWithData={handleOpenAssessmentWithData}
          />
        )}

        {activeRoute === 'industries' && (
          <IndustriesPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
          />
        )}

        {activeRoute === 'projects' && (
          <ProjectsPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
          />
        )}

        {activeRoute === 'bamutakudde' && (
          <BamutakuddeStoryPage
            onNavigate={handleNavigate}
            onPartnerWithUs={handlePartnerWithBamutakudde}
          />
        )}

        {activeRoute === 'hsqe' && (
          <HSQEPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
          />
        )}

        {activeRoute === 'resources' && (
          <ResourcesPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
            onOpenDoc={handleOpenDocModal}
          />
        )}

        {activeRoute === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onRequestAssessment={() => handleOpenAssessmentModal()}
            initialSubject={contactInitialSubject}
          />
        )}
      </main>

      {/* Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onRequestAssessment={() => handleOpenAssessmentModal()}
      />

      {/* Assessment Request Modal */}
      <AssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
        prefilledInput={prefilledInput}
        prefilledResult={prefilledResult}
        prefilledSector={prefilledSector}
      />

      {/* Brochure & Document Viewer Modal */}
      <BrochureViewerModal
        isOpen={isBrochureModalOpen}
        onClose={() => setIsBrochureModalOpen(false)}
        document={selectedDoc}
      />
    </div>
  );
}
