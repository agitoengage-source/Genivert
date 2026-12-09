import React from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Image as ImageIcon,
  Layers,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Wrench
} from 'lucide-react';
import { InstitutionalProjectRecord, PageRoute, ProjectCaseStudy } from '../types';
import { PROJECTS_PORTFOLIO } from '../data/companyData';
import { useProjectsRegistry } from '../hooks/useProjectsRegistry';
import { ProjectsSubNav } from '../components/ProjectsSubNav';
import { EngineeringVisualPlate } from '../components/EngineeringVisualPlate';
import { MaintenancePartnerCTA } from '../components/MaintenancePartnerCTA';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
  onViewProject: (slug: string) => void;
  onRequestAssessment: () => void;
}

const mapPortfolioToDetailRecord = (p: ProjectCaseStudy): InstitutionalProjectRecord => ({
  id: p.id,
  slug: p.id,
  sectionCategory: 'completed-project',
  clientInstitution: p.clientCategory,
  location: p.location,
  title: p.title,
  engineeringDiscipline: p.tags[0] || p.clientCategory,
  contractReference: 'Completed Engineering Reference',
  referenceDisclosedPublicly: false,
  verifiedCommencementDate: p.date || p.year,
  verifiedContractPeriod: `Commissioned ${p.year}`,
  status: 'Completed — Moved to Experience',
  published: true,
  visualTheme: p.tags.includes('Medical UPS')
    ? 'biomedical-theatre'
    : p.tags.includes('Generators')
      ? 'generator-power'
      : 'solar-microgrid',
  approvedPhotos: [
    {
      id: `${p.id}-hero`,
      src: p.image,
      alt: p.title,
      caption: `${p.title} — ${p.location} (${p.capacity})`
    }
  ],
  briefScope: p.summary,
  projectOverview: p.summary,
  backgroundAndContext: p.challenge,
  scopeOfServices: [
    p.solutionProvided,
    `Installed system specification: ${p.capacity}`
  ],
  technicalResponsibilities: [
    'Engineering design, technical sizing, equipment supply, and site installation',
    'Commissioning tests, safety verification, and operational handover'
  ],
  maintenanceApproach: p.results,
  capabilitiesDemonstrated: p.tags,
  extensions: [],
  updatedAt: p.year
});

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onNavigate,
  onViewProject,
  onRequestAssessment
}) => {
  const { projects, isAdminAuthenticated } = useProjectsRegistry();

  const cmsMatch = projects.find((p) => p.slug === slug || p.id === slug);
  const portfolioFallback = PROJECTS_PORTFOLIO.find((p) => p.id === slug);
  const project: InstitutionalProjectRecord | undefined =
    cmsMatch || (portfolioFallback ? mapPortfolioToDetailRecord(portfolioFallback) : undefined);

  const isWithheldPublicly =
    project &&
    ((!project.published || project.requiresProviderResolution) && !isAdminAuthenticated);

  if (!project || isWithheldPublicly) {
    return (
      <div className="bg-white min-h-screen text-[#171A1D]">
        <ProjectsSubNav activeRoute="projects" onNavigate={onNavigate} />
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
          <div className="w-12 h-12 rounded-[8px] bg-[#F3F5F6] border border-[#E5E7E9] flex items-center justify-center mx-auto text-[#C8102E]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171A1D]">
            Project Record Unavailable
          </h1>
          <p className="text-sm text-[#4B535A] leading-relaxed">
            The requested project dossier is either unpublished or held pending formal documentation verification by Genivert Systems Limited.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('current-contracts')}
              className="btn-primary text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>Browse Current Contracts</span>
            </button>
            <button
              onClick={() => onNavigate('institutional-experience')}
              className="btn-secondary text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>Browse Institutional Experience</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  const backRoute: PageRoute =
    project.sectionCategory === 'current-contract'
      ? 'current-contracts'
      : project.sectionCategory === 'institutional-experience'
        ? 'institutional-experience'
        : 'projects';

  const backLabel =
    project.sectionCategory === 'current-contract'
      ? 'Back to Current Contracts'
      : project.sectionCategory === 'institutional-experience'
        ? 'Back to Selected Institutional Experience'
        : 'Back to Completed Projects';

  const relatedRecords = projects
    .filter(
      (p) =>
        p.id !== project.id &&
        p.published &&
        !p.requiresProviderResolution &&
        (p.engineeringDiscipline === project.engineeringDiscipline ||
          p.clientInstitution === project.clientInstitution)
    )
    .slice(0, 3);

  const confirmedExtensions = project.extensions.filter(
    (e) => e.verificationStatus === 'Confirmed'
  );

  return (
    <div className="bg-white min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute={backRoute} onNavigate={onNavigate} />

      {/* HERO BANNER */}
      <section className="relative bg-[#171A1D] text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] bg-engineering-grid-dark">
        <div className="max-w-7xl mx-auto space-y-6">
          <button
            onClick={() => onNavigate(backRoute)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-[#F57C00] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <span className="font-semibold text-[#F57C00]">{project.engineeringDiscipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C8102E]" />
                    {project.location}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white [text-wrap:balance]">
                  {project.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block">Client Institution</span>
                  <span className="font-semibold text-white text-sm">{project.clientInstitution}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Verified Status</span>
                  <span className="font-semibold text-[#D9A441] text-sm">{project.status}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[240px] rounded-[8px] overflow-hidden border border-slate-700">
              <EngineeringVisualPlate
                theme={project.visualTheme}
                discipline={project.engineeringDiscipline}
                institution={project.clientInstitution}
                imageSrc={project.approvedPhotos[0]?.src}
                imageAlt={project.approvedPhotos[0]?.alt}
                className="lg:h-full"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* 9-SECTION INSTITUTIONAL PROJECT DOSSIER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Primary Column (Sections 1-6 & 8-9) */}
          <div className="lg:col-span-8 space-y-10">
            {/* 1. Project Overview */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
                01. Project Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#171A1D]">
                Assignment Scope &amp; Institutional Purpose
              </h2>
              <p className="text-sm sm:text-base text-[#4B535A] leading-relaxed">
                {project.projectOverview}
              </p>
            </div>

            {/* 2. Client Institution & 3. Background and Operational Context */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#E5E7E9]">
              <div className="bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
                <div className="text-xs font-semibold text-[#F57C00] uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>02. Client Institution</span>
                </div>
                <div className="text-base font-bold text-[#171A1D]">
                  {project.clientInstitution}
                </div>
                <p className="text-xs text-[#4B535A] leading-relaxed">
                  Location: {project.location}
                </p>
                <p className="text-xs text-[#4B535A] leading-relaxed">
                  Primary Engineering Discipline: {project.engineeringDiscipline}
                </p>
              </div>

              <div className="bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
                <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider flex items-center gap-1.5">
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>03. Background &amp; Operational Context</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4B535A] leading-relaxed">
                  {project.backgroundAndContext}
                </p>
              </div>
            </div>

            {/* 4. Scope of Engineering Services */}
            <div className="space-y-3 pt-4 border-t border-[#E5E7E9]">
              <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
                04. Scope of Engineering Services
              </div>
              <h3 className="text-lg font-bold text-[#171A1D]">
                Documented Works &amp; Service Deliverables
              </h3>
              <ul className="space-y-2.5">
                {project.scopeOfServices.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#4B535A]">
                    <CheckCircle2 className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Genivert's Technical Responsibilities & 6. Maintenance and Service Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E5E7E9]">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
                  05. Genivert Technical Responsibilities
                </div>
                <ul className="space-y-2.5">
                  {project.technicalResponsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4B535A]">
                      <Wrench className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#F57C00] uppercase tracking-wider">
                  06. Maintenance &amp; Service Approach
                </div>
                <ul className="space-y-2.5">
                  {project.maintenanceApproach.map((app, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4B535A]">
                      <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 8. Approved Project Photographs */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7E9]">
              <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>08. Approved Project Photographs</span>
              </div>

              {project.approvedPhotos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.approvedPhotos.map((photo) => (
                    <figure
                      key={photo.id}
                      className="rounded-[8px] overflow-hidden border border-[#E5E7E9] bg-[#F3F5F6]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="p-3 text-xs text-[#4B535A]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="rounded-[8px] border border-[#E5E7E9] bg-[#F3F5F6] p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-5 aspect-[16/10] rounded-[6px] overflow-hidden border border-slate-300">
                    <EngineeringVisualPlate
                      theme={project.visualTheme}
                      discipline={project.engineeringDiscipline}
                      institution={project.clientInstitution}
                    />
                  </div>
                  <div className="md:col-span-7 space-y-2">
                    <h4 className="text-sm font-bold text-[#171A1D]">
                      Site Photography Pending Institutional Release
                    </h4>
                    <p className="text-xs text-[#4B535A] leading-relaxed">
                      Due to clinical facility privacy and hospital security protocols, on-site photographs are published only upon written institutional authorization. Approved engineering images can be attached by an authorized administrator.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* 9. Relevant Technical Capabilities Demonstrated */}
            <div className="space-y-3 pt-4 border-t border-[#E5E7E9]">
              <div className="text-xs font-semibold text-[#F57C00] uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>09. Relevant Technical Capabilities Demonstrated</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.capabilitiesDemonstrated.map((cap, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 rounded-[6px] bg-[#F3F5F6] border border-[#E5E7E9] text-xs font-semibold text-[#171A1D] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E] shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Rail: 7. Project Period, Verified Status & Related Records */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F3F5F6] rounded-[10px] border border-[#E5E7E9] p-6 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
                  07. Project Period &amp; Verified Status
                </div>
                <h3 className="text-base font-bold text-[#171A1D]">
                  Public Contract Record
                </h3>
              </div>

              <dl className="space-y-4 text-xs border-t border-[#E5E7E9] pt-4">
                <div>
                  <dt className="text-[#4B535A] flex items-center gap-1.5 mb-0.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#F57C00]" />
                    <span>Public Reference</span>
                  </dt>
                  <dd className="font-mono font-semibold text-[#171A1D] break-words">
                    {project.referenceDisclosedPublicly
                      ? project.contractReference
                      : 'Confidential / Reference withheld'}
                  </dd>
                </div>

                <div>
                  <dt className="text-[#4B535A] flex items-center gap-1.5 mb-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C8102E]" />
                    <span>Verified Commencement Date</span>
                  </dt>
                  <dd className="font-semibold text-[#171A1D]">
                    {project.verifiedCommencementDate}
                  </dd>
                </div>

                <div>
                  <dt className="text-[#4B535A] flex items-center gap-1.5 mb-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#F57C00]" />
                    <span>Verified Contract Period</span>
                  </dt>
                  <dd className="font-semibold text-[#171A1D]">
                    {project.verifiedContractPeriod}
                  </dd>
                </div>

                {project.verifiedEndDate && (
                  <div>
                    <dt className="text-[#4B535A] mb-0.5">Verified End Date / Schedule</dt>
                    <dd className="font-semibold text-[#171A1D]">{project.verifiedEndDate}</dd>
                  </div>
                )}

                <div className="pt-2 border-t border-[#E5E7E9]">
                  <dt className="text-[#4B535A] mb-1">Current Verified Status</dt>
                  <dd className="px-3 py-2 rounded-[6px] bg-white border border-amber-300 text-xs font-bold text-[#171A1D]">
                    {project.status}
                  </dd>
                </div>
              </dl>

              {confirmedExtensions.length > 0 && (
                <div className="pt-3 border-t border-[#E5E7E9] space-y-2">
                  <div className="text-xs font-bold text-[#171A1D]">
                    Confirmed Extensions &amp; Renewals
                  </div>
                  {confirmedExtensions.map((ext) => (
                    <div
                      key={ext.id}
                      className="p-3 bg-white rounded-[6px] border border-[#E5E7E9] text-xs space-y-1"
                    >
                      <div className="font-semibold text-[#171A1D]">{ext.extensionType} · {ext.reference}</div>
                      <div className="text-[#4B535A] tabular-nums">{ext.startDate} – {ext.endDate}</div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={onRequestAssessment}
                className="btn-primary w-full text-xs uppercase tracking-wider justify-center cursor-pointer"
              >
                <span>Enquire About Similar Support</span>
              </button>
            </div>

            {relatedRecords.length > 0 && (
              <div className="bg-white rounded-[10px] border border-[#E5E7E9] p-6 space-y-4">
                <h4 className="text-sm font-bold text-[#171A1D]">
                  Related Institutional Work
                </h4>
                <div className="space-y-3">
                  {relatedRecords.map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => onViewProject(rel.slug)}
                      className="w-full text-left p-3 rounded-[6px] bg-[#F3F5F6] hover:bg-slate-200/70 transition-colors cursor-pointer space-y-1 block"
                    >
                      <div className="text-[11px] font-semibold text-[#C8102E]">
                        {rel.clientInstitution}
                      </div>
                      <div className="text-xs font-bold text-[#171A1D] leading-snug">
                        {rel.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <MaintenancePartnerCTA
        onNavigate={onNavigate}
        onRequestAssessment={onRequestAssessment}
      />
    </div>
  );
};
