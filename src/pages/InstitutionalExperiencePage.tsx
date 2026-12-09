import React, { useState } from 'react';
import {
  Building2,
  ArrowRight,
  Calendar,
  FileCheck2,
  SlidersHorizontal,
  Layers
} from 'lucide-react';
import { InstitutionalProjectRecord, PageRoute } from '../types';
import { useProjectsRegistry } from '../hooks/useProjectsRegistry';
import { ProjectsSubNav } from '../components/ProjectsSubNav';
import { EngineeringVisualPlate } from '../components/EngineeringVisualPlate';
import { MaintenancePartnerCTA } from '../components/MaintenancePartnerCTA';

interface InstitutionalExperiencePageProps {
  onNavigate: (route: PageRoute) => void;
  onViewProject: (slug: string) => void;
  onRequestAssessment: () => void;
}

export const InstitutionalExperiencePage: React.FC<InstitutionalExperiencePageProps> = ({
  onNavigate,
  onViewProject,
  onRequestAssessment
}) => {
  const { projects, disciplines } = useProjectsRegistry();
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');

  const experienceRecords = projects
    .filter(
      (p) =>
        p.sectionCategory === 'institutional-experience' &&
        p.published &&
        !p.requiresProviderResolution
    )
    .sort((a, b) => (a.linkedExperienceOrder ?? 99) - (b.linkedExperienceOrder ?? 99));

  // Organise assignments strictly by Engineering Discipline
  const activeDisciplines = disciplines.filter((disc) =>
    experienceRecords.some((rec) => rec.engineeringDiscipline === disc)
  );

  // Include any custom discipline assigned to a record even if not in initial order
  experienceRecords.forEach((rec) => {
    if (!activeDisciplines.includes(rec.engineeringDiscipline)) {
      activeDisciplines.push(rec.engineeringDiscipline);
    }
  });

  const visibleDisciplines =
    selectedDiscipline === 'all'
      ? activeDisciplines
      : activeDisciplines.filter((d) => d === selectedDiscipline);

  const groupedByDiscipline: { discipline: string; items: InstitutionalProjectRecord[] }[] =
    visibleDisciplines.map((discipline) => ({
      discipline,
      items: experienceRecords.filter((rec) => rec.engineeringDiscipline === discipline)
    }));

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute="institutional-experience" onNavigate={onNavigate} />

      {/* HERO */}
      <section className="relative bg-[#171A1D] text-white pt-14 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-engineering-grid-dark border-b border-[#2B3035]">
        <div className="max-w-7xl mx-auto relative z-10 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F57C00] uppercase">
            <Building2 className="w-4 h-4" />
            <span>Hospital &amp; Critical Infrastructure Experience · Uganda</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight [text-wrap:balance]">
              Selected Institutional Experience
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl font-normal">
              Documented healthcare and institutional engineering maintenance assignments across national referral hospitals and specialist clinical centers, organized by core engineering discipline.
            </p>
          </div>

          <div className="pt-1 flex flex-wrap gap-6 text-xs text-slate-300 border-t border-slate-800 max-w-3xl pt-4">
            <div>
              <span className="font-bold text-white tabular-nums">{activeDisciplines.length}</span>{' '}
              <span>Engineering Disciplines</span>
            </div>
            <div>
              <span className="font-bold text-white tabular-nums">{experienceRecords.length}</span>{' '}
              <span>Documented Institutional Assignments</span>
            </div>
            <div>
              <span className="font-bold text-white">3</span>{' '}
              <span>National Referral &amp; Specialist Healthcare Institutions</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* DISCIPLINE FILTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-[#F3F5F6] p-4 rounded-[8px] border border-[#E5E7E9] flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#4B535A] flex items-center gap-1.5 mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8102E]" />
            Filter by Discipline:
          </span>

          <button
            onClick={() => setSelectedDiscipline('all')}
            className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedDiscipline === 'all'
                ? 'bg-[#C8102E] text-white'
                : 'bg-white text-[#171A1D] border border-[#E5E7E9] hover:border-[#C8102E]'
            }`}
          >
            All Disciplines ({experienceRecords.length})
          </button>

          {activeDisciplines.map((disc) => (
            <button
              key={disc}
              onClick={() => setSelectedDiscipline(disc)}
              className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedDiscipline === disc
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white text-[#171A1D] border border-[#E5E7E9] hover:border-[#C8102E]'
              }`}
            >
              {disc}
            </button>
          ))}
        </div>
      </section>

      {/* DISCIPLINE-GROUPED EXPERIENCE SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {groupedByDiscipline.map((group, groupIndex) => (
          <div key={group.discipline} className="space-y-6">
            <div className="border-b border-[#E5E7E9] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#F57C00] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="tabular-nums">
                    Discipline {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#171A1D]">
                  {group.discipline}
                </h2>
              </div>

              <span className="text-xs text-[#4B535A] font-medium tabular-nums">
                {group.items.length} {group.items.length === 1 ? 'assignment' : 'assignments'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {group.items.map((item) => {
                const primaryPhoto = item.approvedPhotos[0];
                return (
                  <article
                    key={item.id}
                    className="engineering-card overflow-hidden flex flex-col justify-between group"
                  >
                    <div
                      onClick={() => onViewProject(item.slug)}
                      className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer border-b border-[#E5E7E9]"
                    >
                      <EngineeringVisualPlate
                        theme={item.visualTheme}
                        discipline={item.engineeringDiscipline}
                        institution={item.clientInstitution}
                        imageSrc={primaryPhoto?.src}
                        imageAlt={primaryPhoto?.alt}
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B535A]">
                          <span className="font-semibold text-[#C8102E]">
                            {item.clientInstitution}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </div>

                        <h3
                          onClick={() => onViewProject(item.slug)}
                          className="text-base sm:text-lg font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors leading-snug cursor-pointer"
                        >
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#4B535A] leading-relaxed">
                          {item.briefScope}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5E7E9] space-y-3 text-xs">
                        {item.referenceDisclosedPublicly && (
                          <div className="flex items-start gap-2 text-[#4B535A]">
                            <FileCheck2 className="w-3.5 h-3.5 text-[#F57C00] shrink-0 mt-0.5" />
                            <span className="font-mono text-[#171A1D] break-words">
                              Ref: {item.contractReference}
                            </span>
                          </div>
                        )}

                        <div className="flex items-start gap-2 text-[#4B535A]">
                          <Calendar className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5" />
                          <span>{item.verifiedCommencementDate}</span>
                        </div>

                        <button
                          onClick={() => onViewProject(item.slug)}
                          className="btn-secondary w-full text-xs uppercase tracking-wider justify-center py-2.5 cursor-pointer"
                        >
                          <span>View Project</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <MaintenancePartnerCTA
        onNavigate={onNavigate}
        onRequestAssessment={onRequestAssessment}
      />
    </div>
  );
};
