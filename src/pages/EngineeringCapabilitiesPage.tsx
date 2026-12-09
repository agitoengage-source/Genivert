import React from 'react';
import {
  Wrench,
  HeartPulse,
  Microscope,
  ThermometerSnowflake,
  Wind,
  Cpu,
  Shirt,
  Sun,
  ShieldCheck,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { PageRoute } from '../types';
import { ProjectsSubNav } from '../components/ProjectsSubNav';
import { MaintenancePartnerCTA } from '../components/MaintenancePartnerCTA';

interface EngineeringCapabilitiesPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

const CAPABILITY_PILLARS = [
  {
    code: '01',
    title: 'Biomedical & Operating Theatre Equipment Maintenance',
    disciplineRoute: 'institutional-experience' as PageRoute,
    Icon: HeartPulse,
    accent: '#C8102E',
    summary:
      'Preventive servicing, calibration support, electrical interface checks, and corrective engineering for national referral surgical suites and specialist clinical equipment.',
    scopes: [
      'Operating theatre equipment preventive inspection and functional verification',
      'Clean electrical isolation, medical UPS interfaces, and control circuit diagnostics',
      'Framework call-off maintenance coordinated around active hospital surgical lists'
    ]
  },
  {
    code: '02',
    title: 'Laboratory & Ophthalmology Equipment Maintenance',
    disciplineRoute: 'institutional-experience' as PageRoute,
    Icon: Microscope,
    accent: '#F57C00',
    summary:
      'Precision electro-mechanical servicing, optical alignment care, and clean-power protection for clinical diagnostic laboratories and specialist ophthalmology instruments.',
    scopes: [
      'Scheduled servicing of clinical laboratory analyzers and optical instruments',
      'Power quality, earthing, and voltage stability diagnostics for sensitive devices',
      'Structured maintenance service records supporting hospital asset registers'
    ]
  },
  {
    code: '03',
    title: 'Cold-Chain Equipment Servicing & Medical Refrigeration',
    disciplineRoute: 'current-contracts' as PageRoute,
    Icon: ThermometerSnowflake,
    accent: '#D9A441',
    summary:
      'Dedicated cold-chain equipment maintenance safeguarding vaccines, pharmaceuticals, laboratory reagents, and clinical storage systems across Uganda.',
    scopes: [
      'Compressor performance, condenser/evaporator cleaning, and leak diagnostics',
      'Temperature control calibration, alarm testing, and thermostat verification',
      'Preventive refrigeration inspection routines and electrical protection testing'
    ]
  },
  {
    code: '04',
    title: 'Commercial & Clinical HVAC Maintenance',
    disciplineRoute: 'current-contracts' as PageRoute,
    Icon: Wind,
    accent: '#F57C00',
    summary:
      'Preventive maintenance, obsolete unit replacement, ducted radiology cooling support, and environmental control unit (ECU) conditioning for hospitals and commercial institutions.',
    scopes: [
      'Environmentally controlled unit (ECU) air-conditioning reliability improvements',
      'Ducted imaging suite and hospital department HVAC preventive servicing',
      'Coil sanitization, refrigerant pressure checks, and control switchgear testing'
    ]
  },
  {
    code: '05',
    title: 'Standby Generator Servicing & Critical Power Systems',
    disciplineRoute: 'institutional-experience' as PageRoute,
    Icon: Cpu,
    accent: '#C8102E',
    summary:
      'Routine generator servicing in Uganda covering multi-campus hospital diesel plants, automatic transfer switches (ATS), synchronizing controls, and online double-conversion UPS infrastructure.',
    scopes: [
      'Multi-point mechanical servicing, filtration replacement, and cooling inspection',
      'Alternator, AVR, starter battery, and ATS transfer sequence testing',
      'Zero-millisecond hospital ICU and diagnostic UPS protection systems'
    ]
  },
  {
    code: '06',
    title: 'Institutional Laundry & Electro-Mechanical Systems',
    disciplineRoute: 'institutional-experience' as PageRoute,
    Icon: Shirt,
    accent: '#D9A441',
    summary:
      'Annual periodic preventive maintenance of commercial hospital washers, extractors, dryers, and thermal control circuits supporting infection-control operations.',
    scopes: [
      'Drive assemblies, bearings, seals, valves, and heating element inspection',
      'Control panel safety interlocks, emergency stops, and insulation testing',
      'Planned periodic service visits synchronized with institutional workflows'
    ]
  },
  {
    code: '07',
    title: 'Solar Hybrid, Battery Storage & Power Quality Infrastructure',
    disciplineRoute: 'solaris' as PageRoute,
    Icon: Sun,
    accent: '#F57C00',
    summary:
      'Commercial solar microgrids, LiFePO4 battery storage, automatic power factor correction (PFC), and voltage stabilization under Genivert Systems and AD IMPERIUM SOLARIS.',
    scopes: [
      'Institutional solar readiness assessments, PV microgrids, and hybrid backup',
      'Servo voltage stabilizers and harmonic mitigation for sensitive facilities',
      'Turnkey HV/LV electrical distribution and ERA Class A commissioned works'
    ]
  }
];

export const EngineeringCapabilitiesPage: React.FC<EngineeringCapabilitiesPageProps> = ({
  onNavigate,
  onRequestAssessment
}) => {
  return (
    <div className="bg-white min-h-screen text-[#171A1D]">
      <ProjectsSubNav activeRoute="engineering-capabilities" onNavigate={onNavigate} />

      {/* HERO */}
      <section className="relative bg-[#171A1D] text-white pt-14 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] bg-engineering-grid-dark">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F57C00] uppercase">
            <Wrench className="w-4 h-4" />
            <span>Institutional Engineering Services &amp; Preventive Maintenance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl [text-wrap:balance]">
            Engineering Capabilities for Critical Institutional Infrastructure
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl font-normal">
            Genivert Systems Limited supports hospitals, specialist medical institutes, universities, commercial enterprises, and industrial sites across Uganda with hospital engineering maintenance, biomedical equipment maintenance, generator servicing, commercial HVAC maintenance, cold-chain servicing, and intelligent power infrastructure.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('institutional-experience')}
              className="btn-primary text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>Inspect Institutional Experience</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('solutions')}
              className="px-5 py-3.5 rounded-[6px] bg-[#2B3035] hover:bg-slate-700 text-white border border-slate-600 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              View Core Power Solutions
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* CAPABILITIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
            Technical Scope Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171A1D]">
            Integrated Electro-Mechanical &amp; Clinical Facility Support
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CAPABILITY_PILLARS.map((pillar) => {
            const Icon = pillar.Icon;
            return (
              <div
                key={pillar.code}
                className="bg-white rounded-[10px] border border-[#E5E7E9] p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[#C8102E]/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono font-bold text-[#4B535A] tabular-nums">
                      Discipline {pillar.code}
                    </span>
                    <div
                      className="w-10 h-10 rounded-[8px] bg-[#F3F5F6] border border-[#E5E7E9] flex items-center justify-center shrink-0"
                      style={{ color: pillar.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#171A1D] leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#4B535A] leading-relaxed">
                    {pillar.summary}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#E5E7E9]">
                    {pillar.scopes.map((scope, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#4B535A]">
                        <CheckCircle2 className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onNavigate(pillar.disciplineRoute)}
                    className="text-xs font-semibold text-[#C8102E] hover:text-[#A80D26] flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Related Records</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PREVENTIVE MAINTENANCE & GOVERNANCE APPROACH */}
      <section className="bg-[#F3F5F6] border-y border-[#E5E7E9] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Service Delivery Governance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171A1D]">
              Preventive Maintenance Built for Zero-Surprises Operations
            </h2>
            <p className="text-sm text-[#4B535A] leading-relaxed">
              Every hospital and institutional engagement follows documented HSQE procedures, calibrated testing, and clear sign-off reporting between Genivert field teams and client engineering estates.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
              <div className="text-xs font-bold text-[#C8102E]">01. Baseline Audit</div>
              <p className="text-xs text-[#4B535A] leading-relaxed">
                Asset condition inspection, nameplate logging, electrical protection checks, and fault baseline documentation.
              </p>
            </div>
            <div className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
              <div className="text-xs font-bold text-[#F57C00]">02. Scheduled Servicing</div>
              <p className="text-xs text-[#4B535A] leading-relaxed">
                Periodic cleaning, mechanical alignment, calibration verification, and preventive consumable replacement.
              </p>
            </div>
            <div className="bg-white rounded-[8px] border border-[#E5E7E9] p-5 space-y-2">
              <div className="text-xs font-bold text-[#171A1D]">03. Service Reporting</div>
              <p className="text-xs text-[#4B535A] leading-relaxed">
                Traceable job cards, anomaly logs, and technical recommendations signed with client facility supervision.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MaintenancePartnerCTA
        onNavigate={onNavigate}
        onRequestAssessment={onRequestAssessment}
      />
    </div>
  );
};
