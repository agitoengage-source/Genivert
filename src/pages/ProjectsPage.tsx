import React, { useState } from 'react';
import {
  FolderCheck,
  MapPin,
  Calendar,
  CheckCircle2,
  Zap,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  X,
  Building2,
  TrendingUp,
  Cpu,
  Sun
} from 'lucide-react';
import { PROJECTS_PORTFOLIO, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute, ProjectCaseStudy } from '../types';
import { ProjectsSubNav } from '../components/ProjectsSubNav';
import { MaintenancePartnerCTA } from '../components/MaintenancePartnerCTA';
import { useProjectsRegistry } from '../hooks/useProjectsRegistry';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
  onViewProject?: (slug: string) => void;
  onRequestAssessment: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onViewProject,
  onRequestAssessment
}) => {
  const { projects: registryProjects } = useProjectsRegistry();
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectCaseStudy | null>(null);

  const customCompletedProjects: ProjectCaseStudy[] = registryProjects
    .filter(
      (p) =>
        p.sectionCategory === 'completed-project' &&
        p.published &&
        !p.requiresProviderResolution
    )
    .map((p) => ({
      id: p.slug,
      title: p.title,
      clientCategory: p.clientInstitution,
      location: p.location,
      year: p.verifiedCommencementDate || p.updatedAt.slice(0, 4),
      capacity: p.engineeringDiscipline,
      summary: p.briefScope,
      challenge: p.backgroundAndContext,
      solutionProvided: p.scopeOfServices[0] || p.projectOverview,
      results: p.capabilitiesDemonstrated,
      tags: [p.engineeringDiscipline],
      image: p.approvedPhotos[0]?.src || '',
      featured: false
    }));

  const combinedCompletedPortfolio = [...customCompletedProjects, ...PROJECTS_PORTFOLIO];

  const tags = [
    { id: 'all', label: 'All Projects' },
    { id: 'Community Solar', label: 'Community Solar' },
    { id: 'Solar Hybrid', label: 'Solar Hybrid & Microgrids' },
    { id: 'Medical UPS', label: 'Medical UPS & Hospitals' },
    { id: 'Solar Thermal', label: 'Solar Thermal & Hot Water' },
    { id: 'Voltage Regulation', label: 'Voltage Regulation & Grid' },
    { id: 'Power Factor', label: 'Power Factor Correction' },
  ];

  const featuredProject = PROJECTS_PORTFOLIO.find(p => p.featured) || PROJECTS_PORTFOLIO[0];

  const filteredProjects = selectedTag === 'all'
    ? combinedCompletedPortfolio
    : combinedCompletedPortfolio.filter(p => p.tags.includes(selectedTag));

  // Category label styling helper based on specification #28
  const getCategoryBadgeStyle = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('community solar') || lower.includes('solar') || lower.includes('thermal') || lower.includes('renewable')) {
      return 'bg-[#F57C00]/10 text-[#F57C00] border-[#F57C00]/30';
    }
    if (lower.includes('electrical') || lower.includes('education') || lower.includes('research')) {
      return 'bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/30';
    }
    if (lower.includes('ups') || lower.includes('critical') || lower.includes('hospitality')) {
      return 'bg-[#D9A441]/15 text-[#9A6E10] border-[#D9A441]/40';
    }
    if (lower.includes('generator') || lower.includes('healthcare')) {
      return 'bg-[#171A1D]/10 text-[#171A1D] border-[#171A1D]/20';
    }
    return 'bg-[#2B3035]/10 text-[#2B3035] border-[#2B3035]/20';
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute="projects" onNavigate={onNavigate} />
      {/* 30. PROJECT PAGE HERO (Flagship Visual Benchmark) */}
      <section className="relative bg-[#171A1D] text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-engineering-grid-dark border-b border-[#2B3035]">
        {/* Subtle Dark Energy Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8102E]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#F57C00]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#C8102E]/15 border border-[#C8102E]/40 text-[#F3F5F6] text-xs font-bold uppercase tracking-widest">
            <FolderCheck className="w-3.5 h-3.5 text-[#F57C00]" />
            <span>Proven Engineering Track Record • Uganda</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
              ENGINEERED. DELIVERED. <span className="text-genivert-gradient">PROVEN.</span>
            </h1>
            <p className="text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-3xl">
              Turnkey institutional solar microgrids, hospital medical UPS installations, and high-voltage electrical infrastructure engineered, commissioned, and supported by Genivert Systems Ltd across East Africa.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5 bg-[#2B3035] px-3 py-1.5 rounded-[6px] border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-[#C8102E]" />
              <span>ERA Class A Certified Execution</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#2B3035] px-3 py-1.5 rounded-[6px] border border-slate-700">
              <Building2 className="w-4 h-4 text-[#F57C00]" />
              <span>140+ Institutional Implementations</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#2B3035] px-3 py-1.5 rounded-[6px] border border-slate-700">
              <TrendingUp className="w-4 h-4 text-[#D9A441]" />
              <span>25-Year Guaranteed Performance Lifecycle</span>
            </div>
          </div>
        </div>

        {/* Genivert Signature Accent Line at base of hero */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* 32. VERIFIED PROJECT STATISTICS BAR (White Background + Charcoal Text + Accents) */}
      <section className="bg-white border-b border-[#E5E7E9] py-10 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          <div className="space-y-1 text-center md:text-left border-l-2 border-[#C8102E] pl-4">
            <div className="text-3xl sm:text-4xl font-black text-[#171A1D] tracking-tight">
              28+ <span className="text-[#C8102E] text-2xl font-bold">MW</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Installed Power Capacity
            </p>
          </div>

          <div className="space-y-1 text-center md:text-left border-l-2 border-[#F57C00] pl-4">
            <div className="text-3xl sm:text-4xl font-black text-[#171A1D] tracking-tight">
              140+
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Institutions Supported
            </p>
          </div>

          <div className="space-y-1 text-center md:text-left border-l-2 border-[#D9A441] pl-4">
            <div className="text-3xl sm:text-4xl font-black text-[#171A1D] tracking-tight">
              99.98%
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Critical Power Uptime
            </p>
          </div>

          <div className="space-y-1 text-center md:text-left border-l-2 border-[#171A1D] pl-4">
            <div className="text-3xl sm:text-4xl font-black text-[#171A1D] tracking-tight">
              18,500 <span className="text-xs font-bold text-slate-500">Tons</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Annual CO₂ Offset in Uganda
            </p>
          </div>
        </div>
      </section>

      {/* 29. FEATURED FLAGSHIP PROJECT (Substantially more prominent visual section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
            <span className="text-xs font-bold tracking-widest text-[#C8102E] uppercase">
              Flagship Case Study Showcase
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
            Institutional Energy Transformation in Focus
          </h2>
        </div>

        <div className="bg-[#171A1D] text-white rounded-[10px] overflow-hidden border border-[#2B3035] shadow-xl grid grid-cols-1 lg:grid-cols-12">
          {/* Large Image Column (55-60%) */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] overflow-hidden group">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D] via-transparent to-transparent opacity-80" />

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-[#C8102E] text-white text-xs font-bold uppercase tracking-wider rounded-[4px] shadow">
                {featuredProject.clientCategory}
              </span>
              <span className="px-3 py-1 bg-[#F57C00] text-white text-xs font-bold uppercase tracking-wider rounded-[4px] shadow">
                {featuredProject.capacity}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#F57C00]" />
                {featuredProject.location}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#D9A441]" />
                Commissioned: {featuredProject.year}
              </span>
            </div>
          </div>

          {/* Dark Information Panel with Red/Orange Accent Line */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#2B3035] border-t lg:border-t-0 lg:border-l border-[#171A1D]">
            {/* Signature Accent Line */}
            <div className="genivert-signature-line w-full" />

            <div className="space-y-4">
              <span className="text-xs font-bold text-[#F57C00] tracking-wider uppercase">
                Featured Institutional Project
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {featuredProject.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                {featuredProject.summary}
              </p>

              <div className="space-y-2.5 pt-2 text-xs">
                <div className="bg-[#171A1D] p-3 rounded-[6px] border border-slate-700/60 space-y-1">
                  <span className="font-bold text-[#C8102E] uppercase block">Institutional Challenge:</span>
                  <p className="text-slate-300 leading-normal">{featuredProject.challenge}</p>
                </div>

                <div className="bg-[#171A1D] p-3 rounded-[6px] border border-slate-700/60 space-y-1">
                  <span className="font-bold text-[#F57C00] uppercase block">Genivert Engineering Solution:</span>
                  <p className="text-slate-300 leading-normal">{featuredProject.solutionProvided}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => setActiveModalProject(featuredProject)}
                className="btn-primary text-xs tracking-wider uppercase cursor-pointer"
              >
                <span>View Full Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onRequestAssessment}
                className="btn-secondary text-xs tracking-wider uppercase cursor-pointer text-white border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                <span>Request Technical Audit</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 31. PROJECT FILTERS (Clean Pill-Style Filters) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E9]">
          <div>
            <h3 className="text-xl font-bold text-[#171A1D]">
              All Engineering Projects & Case Studies
            </h3>
            <p className="text-xs text-slate-600">
              Browse verified institutional power projects delivered across Uganda.
            </p>
          </div>

          {/* Clean Pill Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8102E]" />
              Filter:
            </span>
            {tags.map((t) => {
              const isActive = selectedTag === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTag(t.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#C8102E] text-white border-[#C8102E] shadow-sm'
                      : 'bg-white text-[#171A1D] border-[#D9DEE2] hover:bg-[#C8102E]/5 hover:border-[#C8102E] hover:text-[#C8102E]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 25, 26, 27. PROJECT CARDS GRID (Image-Led, 16:10, 10px radius, hover 1.03) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => {
            const handleOpenCard = () => {
              if (proj.storyRoute) {
                onNavigate(proj.storyRoute);
              } else if (onViewProject) {
                onViewProject(proj.id);
              } else {
                setActiveModalProject(proj);
              }
            };

            return (
              <article
                key={proj.id}
                className="engineering-card overflow-hidden flex flex-col justify-between group"
              >
                {/* IMAGE (55–65% visual weight, approx 16:10 aspect ratio) */}
                <div
                  onClick={handleOpenCard}
                  className="relative w-full aspect-[16/10] overflow-hidden bg-[#171A1D] cursor-pointer"
                >
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03] ${
                        proj.storyRoute ? 'object-[center_35%]' : 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-end p-4 text-white bg-engineering-grid-dark">
                      <span className="text-xs font-semibold text-[#F57C00]">{proj.capacity}</span>
                      <span className="text-xs text-slate-300">{proj.clientCategory}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Capacity badge over image */}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#171A1D]/90 backdrop-blur-sm text-white border border-slate-700 text-[11px] font-bold rounded-[4px]">
                    {proj.capacity}
                  </span>

                  {/* Subtle top indicator */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/95 text-[#171A1D] text-[10px] font-bold tracking-wider uppercase rounded-[4px] shadow-sm">
                      {proj.date || proj.year}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    {/* CATEGORY LABEL (Section 28) */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-[4px] border ${getCategoryBadgeStyle(
                          proj.clientCategory
                        )}`}
                      >
                        {proj.clientCategory}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C8102E]" />
                        {proj.location}
                      </span>
                    </div>

                    {/* PROJECT TITLE */}
                    <h3
                      onClick={handleOpenCard}
                      className="text-base sm:text-lg font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors leading-snug line-clamp-2 cursor-pointer"
                    >
                      {proj.title}
                    </h3>

                    {/* SHORT DESCRIPTION */}
                    <p className="text-xs sm:text-sm text-[#4B535A] line-clamp-3 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>

                  {/* Key Result Highlight */}
                  <div className="pt-2 border-t border-[#E5E7E9] space-y-3">
                    <div className="flex items-start gap-1.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F57C00] shrink-0 mt-0.5" />
                      <span className="line-clamp-1 font-medium">{proj.results[0]}</span>
                    </div>

                    {/* VIEW PROJECT / READ PROJECT STORY CTA BUTTON */}
                    <button
                      onClick={handleOpenCard}
                      className={`w-full text-xs uppercase tracking-wider py-2.5 cursor-pointer justify-center ${
                        proj.storyRoute ? 'btn-solar' : 'btn-secondary'
                      }`}
                    >
                      <span>{proj.ctaLabel || 'View Project'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <MaintenancePartnerCTA
        onNavigate={onNavigate}
        onRequestAssessment={onRequestAssessment}
      />

      {/* DETAILED CASE STUDY MODAL */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[10px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E7E9] relative">
            {/* Modal Header Banner */}
            <div className="relative h-64 bg-[#171A1D] overflow-hidden">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D] via-[#171A1D]/60 to-transparent" />

              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white text-white hover:text-[#171A1D] rounded-full transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 space-y-1">
                <span
                  className={`text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-[4px] border inline-block ${getCategoryBadgeStyle(
                    activeModalProject.clientCategory
                  )}`}
                >
                  {activeModalProject.clientCategory}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {activeModalProject.title}
                </h3>
                <p className="text-xs text-slate-300 flex items-center gap-4">
                  <span>Location: {activeModalProject.location}</span>
                  <span>Year: {activeModalProject.year}</span>
                  <span>Installed Capacity: {activeModalProject.capacity}</span>
                </p>
              </div>
            </div>

            {/* Genivert Accent Line */}
            <div className="genivert-signature-line w-full" />

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6 text-sm">
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                  Project Executive Summary
                </h4>
                <p className="text-[#171A1D] leading-relaxed font-normal">
                  {activeModalProject.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F3F5F6] p-4 rounded-[6px] border border-[#E5E7E9] space-y-1.5">
                  <h5 className="font-bold text-xs uppercase text-[#C8102E] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
                    Institutional Challenge
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeModalProject.challenge}
                  </p>
                </div>

                <div className="bg-[#F3F5F6] p-4 rounded-[6px] border border-[#E5E7E9] space-y-1.5">
                  <h5 className="font-bold text-xs uppercase text-[#F57C00] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#F57C00]" />
                    Engineering Solution Delivered
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeModalProject.solutionProvided}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h5 className="font-bold text-xs uppercase tracking-wider text-[#171A1D]">
                  Documented Institutional Results & Impact
                </h5>
                <ul className="space-y-2">
                  {activeModalProject.results.map((res, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E5E7E9] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  Direct Division Inquiries:{' '}
                  <span className="font-mono text-[#C8102E] font-bold">
                    {COMPANY_DETAILS.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setActiveModalProject(null);
                      onRequestAssessment();
                    }}
                    className="btn-primary w-full sm:w-auto text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[#D9A441]" />
                    <span>Request Similar System Audit</span>
                  </button>

                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-4 py-3 rounded-[6px] text-xs font-semibold text-slate-600 hover:bg-[#F3F5F6] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

