import React, { useState } from 'react';
import {
  ClipboardCheck,
  Building2,
  Calendar,
  Clock,
  FileCheck2,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  SlidersHorizontal
} from 'lucide-react';
import { PageRoute, InstitutionalProjectRecord } from '../types';
import { useProjectsRegistry } from '../hooks/useProjectsRegistry';
import { ProjectsSubNav } from '../components/ProjectsSubNav';
import { EngineeringVisualPlate } from '../components/EngineeringVisualPlate';
import { MaintenancePartnerCTA } from '../components/MaintenancePartnerCTA';

interface CurrentContractsPageProps {
  onNavigate: (route: PageRoute) => void;
  onViewProject: (slug: string) => void;
  onRequestAssessment: () => void;
}

export const CurrentContractsPage: React.FC<CurrentContractsPageProps> = ({
  onNavigate,
  onViewProject,
  onRequestAssessment
}) => {
  const { projects } = useProjectsRegistry();
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');

  // Strictly exclude unpublished or unresolved provider-discrepancy contracts
  const publicContracts = projects.filter(
    (p) =>
      p.sectionCategory === 'current-contract' &&
      p.published &&
      !p.requiresProviderResolution
  );

  const disciplinesPresent = Array.from(
    new Set(publicContracts.map((c) => c.engineeringDiscipline))
  );

  const filteredContracts =
    selectedDiscipline === 'all'
      ? publicContracts
      : publicContracts.filter((c) => c.engineeringDiscipline === selectedDiscipline);

  const getStatusDisplay = (record: InstitutionalProjectRecord) => {
    if (record.status === 'Confirmed Active') {
      return {
        label: 'Confirmed Active Contract',
        containerClass: 'bg-emerald-50 text-emerald-900 border-emerald-300',
        Icon: ShieldCheck
      };
    }
    if (record.status === 'On Hold') {
      return {
        label: 'Contract Status: On Hold',
        containerClass: 'bg-slate-100 text-slate-800 border-slate-300',
        Icon: AlertCircle
      };
    }
    return {
      label: record.status,
      containerClass: 'bg-amber-50 text-amber-950 border-amber-300',
      Icon: AlertCircle
    };
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute="current-contracts" onNavigate={onNavigate} />

      {/* HERO */}
      <section className="relative bg-[#171A1D] text-white pt-14 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-engineering-grid-dark border-b border-[#2B3035]">
        <div className="max-w-7xl mx-auto relative z-10 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F57C00] uppercase">
            <ClipboardCheck className="w-4 h-4" />
            <span>Projects &amp; Contract Governance · Uganda</span>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight [text-wrap:balance]">
              Current Institutional Contracts
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl font-normal">
              Public register of ongoing and newly executed institutional engineering maintenance engagements for national referral healthcare facilities, presented with verified governance status disclosures.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* GOVERNANCE DISCLOSURE & DISCIPLINE FILTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <div className="bg-[#F3F5F6] border border-[#E5E7E9] rounded-[8px] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#4B535A] leading-relaxed">
              <strong className="text-[#171A1D]">Contract Verification Policy:</strong> Contract entries are disclosed only upon institutional clearance. Records awaiting written commencement or active service confirmation are explicitly marked as verification pending rather than automatically labelled active.
            </div>
          </div>
          <button
            onClick={() => onNavigate('institutional-experience')}
            className="text-xs font-semibold text-[#C8102E] hover:text-[#A80D26] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Institutional Experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Discipline Filter Tabs */}
        {disciplinesPresent.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E7E9] pb-4">
            <span className="text-xs font-semibold text-[#4B535A] flex items-center gap-1.5 mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8102E]" />
              Engineering Discipline:
            </span>
            <button
              onClick={() => setSelectedDiscipline('all')}
              className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedDiscipline === 'all'
                  ? 'bg-[#171A1D] text-white'
                  : 'bg-[#F3F5F6] text-[#171A1D] hover:bg-slate-200'
              }`}
            >
              All Current Contracts ({publicContracts.length})
            </button>
            {disciplinesPresent.map((disc) => (
              <button
                key={disc}
                onClick={() => setSelectedDiscipline(disc)}
                className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedDiscipline === disc
                    ? 'bg-[#171A1D] text-white'
                    : 'bg-[#F3F5F6] text-[#171A1D] hover:bg-slate-200'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* CONTRACT CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filteredContracts.length === 0 ? (
          <div className="bg-[#F3F5F6] border border-[#E5E7E9] rounded-[10px] p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#171A1D]">
              No published contract records match the selected discipline.
            </p>
            <button
              onClick={() => setSelectedDiscipline('all')}
              className="btn-secondary text-xs cursor-pointer"
            >
              Show All Published Contracts
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredContracts.map((contract) => {
              const statusInfo = getStatusDisplay(contract);
              const StatusIcon = statusInfo.Icon;
              const primaryPhoto = contract.approvedPhotos[0];

              return (
                <article
                  key={contract.id}
                  className="engineering-card overflow-hidden flex flex-col justify-between group"
                >
                  {/* Project Photograph or Engineering Visual */}
                  <div
                    onClick={() => onViewProject(contract.slug)}
                    className="relative aspect-[16/9] w-full overflow-hidden cursor-pointer border-b border-[#E5E7E9]"
                  >
                    <EngineeringVisualPlate
                      theme={contract.visualTheme}
                      discipline={contract.engineeringDiscipline}
                      institution={contract.clientInstitution}
                      imageSrc={primaryPhoto?.src}
                      imageAlt={primaryPhoto?.alt}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      {/* Clean unboxed metadata row */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B535A]">
                        <span className="font-semibold text-[#C8102E] flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          {contract.clientInstitution}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{contract.engineeringDiscipline}</span>
                      </div>

                      {/* Title */}
                      <h2
                        onClick={() => onViewProject(contract.slug)}
                        className="text-xl font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors leading-snug cursor-pointer"
                      >
                        {contract.title}
                      </h2>

                      {/* Brief scope */}
                      <p className="text-sm text-[#4B535A] leading-relaxed">
                        {contract.briefScope}
                      </p>

                      {/* Verified Metadata Table */}
                      <dl className="pt-3 border-t border-[#E5E7E9] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-0.5">
                          <dt className="text-[#4B535A] flex items-center gap-1.5">
                            <FileCheck2 className="w-3.5 h-3.5 text-[#F57C00]" />
                            <span>Contract Reference</span>
                          </dt>
                          <dd className="font-mono font-semibold text-[#171A1D] tabular-nums">
                            {contract.referenceDisclosedPublicly
                              ? contract.contractReference
                              : 'Disclosed upon formal verification'}
                          </dd>
                        </div>

                        <div className="space-y-0.5">
                          <dt className="text-[#4B535A] flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#F57C00]" />
                            <span>Verified Contract Period</span>
                          </dt>
                          <dd className="font-semibold text-[#171A1D] tabular-nums">
                            {contract.verifiedContractPeriod}
                          </dd>
                        </div>

                        <div className="sm:col-span-2 space-y-0.5">
                          <dt className="text-[#4B535A] flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#C8102E]" />
                            <span>Verified Commencement Date</span>
                          </dt>
                          <dd className="font-medium text-[#171A1D]">
                            {contract.verifiedCommencementDate}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Status + View Project Action */}
                    <div className="pt-4 border-t border-[#E5E7E9] space-y-4">
                      <div
                        className={`px-3.5 py-2 rounded-[6px] border text-xs font-semibold flex items-center gap-2 ${statusInfo.containerClass}`}
                      >
                        <StatusIcon className="w-4 h-4 shrink-0" />
                        <span>Status: {statusInfo.label}</span>
                      </div>

                      <button
                        onClick={() => onViewProject(contract.slug)}
                        className="btn-primary w-full text-xs uppercase tracking-wider justify-center cursor-pointer"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <MaintenancePartnerCTA
        onNavigate={onNavigate}
        onRequestAssessment={onRequestAssessment}
      />
    </div>
  );
};
