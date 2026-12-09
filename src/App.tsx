import React, { useState, useEffect } from 'react';
import { PageRoute, SolarAssessmentInput, AssessmentResult, ResourceDocument } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { AssessmentModal } from './components/Modals/AssessmentModal';
import { BrochureViewerModal } from './components/Modals/BrochureViewerModal';

import { ProjectsRegistryProvider } from './hooks/useProjectsRegistry';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolarisPage } from './pages/SolarisPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CurrentContractsPage } from './pages/CurrentContractsPage';
import { InstitutionalExperiencePage } from './pages/InstitutionalExperiencePage';
import { EngineeringCapabilitiesPage } from './pages/EngineeringCapabilitiesPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsAdminPage } from './pages/ProjectsAdminPage';
import { BamutakuddeStoryPage } from './pages/BamutakuddeStoryPage';
import { HSQEPage } from './pages/HSQEPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';

import { RESOURCE_DOCUMENTS, SOLARIS_PILLARS } from './data/companyData';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  solutions: '/solutions',
  solaris: '/ad-imperium-solaris',
  industries: '/industries',
  projects: '/projects',
  'current-contracts': '/projects/current-contracts',
  'institutional-experience': '/projects/institutional-experience',
  'engineering-capabilities': '/projects/capabilities',
  'project-detail': '/projects/detail',
  'projects-admin': '/projects/admin',
  bamutakudde: '/ad-imperium-solaris/projects/bamutakudde-at-night',
  hsqe: '/hsqe',
  resources: '/resources',
  contact: '/contact'
};

const ASSESSMENT_ENTRY_PATHS = ['/request-assessment', '/solar-readiness-assessment'];

const parseLocationRoute = (
  pathname: string
): { route: PageRoute; projectSlug?: string } => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (ASSESSMENT_ENTRY_PATHS.includes(normalized)) {
    return { route: 'solaris' };
  }
  if (normalized === '/projects/completed') {
    return { route: 'projects' };
  }
  const exactMatch = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([route, path]) => route !== 'project-detail' && path === normalized
  );
  if (exactMatch) {
    return { route: exactMatch[0] };
  }
  if (normalized.startsWith('/projects/')) {
    const slugSegment = pathname.replace(/^\/projects\//i, '').replace(/\/+$/, '');
    if (slugSegment) {
      return { route: 'project-detail', projectSlug: slugSegment };
    }
  }
  return { route: 'home' };
};

const getInitialAssessmentState = (pathname: string, search: string) => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const sectorParam = params.get('sector')?.toLowerCase();
  const matchedPillar = sectorParam
    ? SOLARIS_PILLARS.find(
        (p) => p.id.toLowerCase() === sectorParam || p.sectorLabel.toLowerCase().includes(sectorParam)
      )
    : undefined;

  const shouldOpen =
    ASSESSMENT_ENTRY_PATHS.includes(normalized) ||
    params.get('assessment') === 'true' ||
    params.get('assessment') === '1';

  return {
    shouldOpen,
    sector: matchedPillar?.assessmentSector
  };
};

const getInitialContactSubject = (pathname: string, search: string): string | undefined => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized !== '/contact') return undefined;
  const params = new URLSearchParams(search);
  const topic = params.get('topic')?.toLowerCase();
  if (topic === 'bamutakudde') {
    return 'AD IMPERIUM SOLARIS — Bamutakudde Community Lighting Partnership';
  }
  if (topic === 'sra') {
    return 'Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS';
  }
  return undefined;
};

export default function App() {
  const initialAssessment = getInitialAssessmentState(window.location.pathname, window.location.search);
  const initialParsed = parseLocationRoute(window.location.pathname);

  const [activeRoute, setActiveRoute] = useState<PageRoute>(initialParsed.route);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string>(
    initialParsed.projectSlug || ''
  );
  const [contactInitialSubject, setContactInitialSubject] = useState<string | undefined>(() =>
    getInitialContactSubject(window.location.pathname, window.location.search)
  );
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState<boolean>(
    initialAssessment.shouldOpen
  );
  const [prefilledSector, setPrefilledSector] = useState<string | undefined>(
    initialAssessment.sector
  );
  const [prefilledInput, setPrefilledInput] = useState<SolarAssessmentInput | null>(null);
  const [prefilledResult, setPrefilledResult] = useState<AssessmentResult | null>(null);

  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<ResourceDocument | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocationRoute(window.location.pathname);
      setActiveRoute(parsed.route);
      if (parsed.projectSlug) {
        setActiveProjectSlug(parsed.projectSlug);
      }
      const nextAssessment = getInitialAssessmentState(window.location.pathname, window.location.search);
      setIsAssessmentModalOpen(nextAssessment.shouldOpen);
      setPrefilledSector(nextAssessment.sector);
      setContactInitialSubject(
        getInitialContactSubject(window.location.pathname, window.location.search)
      );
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

  const handleViewProject = (slug: string) => {
    setActiveProjectSlug(slug);
    setActiveRoute('project-detail');
    const targetPath = `/projects/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: 'project-detail', slug }, '', targetPath);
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
    <ProjectsRegistryProvider>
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
              onViewProject={handleViewProject}
              onRequestAssessment={() => handleOpenAssessmentModal()}
            />
          )}

          {activeRoute === 'current-contracts' && (
            <CurrentContractsPage
              onNavigate={handleNavigate}
              onViewProject={handleViewProject}
              onRequestAssessment={() => handleOpenAssessmentModal()}
            />
          )}

          {activeRoute === 'institutional-experience' && (
            <InstitutionalExperiencePage
              onNavigate={handleNavigate}
              onViewProject={handleViewProject}
              onRequestAssessment={() => handleOpenAssessmentModal()}
            />
          )}

          {activeRoute === 'engineering-capabilities' && (
            <EngineeringCapabilitiesPage
              onNavigate={handleNavigate}
              onRequestAssessment={() => handleOpenAssessmentModal()}
            />
          )}

          {activeRoute === 'project-detail' && (
            <ProjectDetailPage
              slug={activeProjectSlug}
              onNavigate={handleNavigate}
              onViewProject={handleViewProject}
              onRequestAssessment={() => handleOpenAssessmentModal()}
            />
          )}

          {activeRoute === 'projects-admin' && (
            <ProjectsAdminPage
              onNavigate={handleNavigate}
              onViewProject={handleViewProject}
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
    </ProjectsRegistryProvider>
  );
}
