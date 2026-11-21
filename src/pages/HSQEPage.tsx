import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  HardHat,
  Leaf,
  Award,
  Zap
} from 'lucide-react';
import { HSQE_POLICIES, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';

interface HSQEPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

export const HSQEPage: React.FC<HSQEPageProps> = ({
  onNavigate,
  onRequestAssessment
}) => {
  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F57C00]" />
            Corporate Governance & Safety
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {HSQE_POLICIES.title}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Positioning health, high-voltage safety, engineering quality, and environmental stewardship as core pillars of every Genivert Systems operation.
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* POLICY STATEMENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 rounded-[10px] shadow-sm border border-[#E5E7E9] space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#F3F5F6] text-[#C8102E] rounded-[6px] border border-[#E5E7E9]">
              <HardHat className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#C8102E] tracking-wider">
                Corporate HSQE Commitment
              </span>
              <h2 className="text-2xl font-bold text-[#171A1D]">
                Zero Harm & High-Voltage Operational Safety Policy
              </h2>
            </div>
          </div>

          <p className="text-[#4B535A] text-base leading-relaxed font-normal">
            {HSQE_POLICIES.statement}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {HSQE_POLICIES.commitments.map((comm, idx) => (
              <div key={idx} className="bg-[#F3F5F6] p-4 rounded-[6px] border border-[#E5E7E9] flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                <span>{comm}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest block mb-1">
            Integrated Management System
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
            The 4 Pillars of Genivert HSQE Excellence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HSQE_POLICIES.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-[10px] shadow-sm border border-[#E5E7E9] space-y-3 hover:border-[#C8102E]/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#C8102E]/10 text-[#C8102E] rounded-[6px] flex items-center justify-center font-bold text-lg border border-[#C8102E]/20">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-[#171A1D]">
                  {pillar.title}
                </h3>
              </div>

              <p className="text-[#4B535A] text-sm leading-relaxed pl-13 font-normal">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* REGULATORY ACCREDITATIONS & PERMIT SYSTEMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 border border-[#2B3035] shadow-xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest block mb-1">
              Regulatory Compliance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Licensing & Quality System Accreditations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#2B3035] p-6 rounded-[8px] border border-slate-700 space-y-2">
              <Award className="w-8 h-8 text-[#D9A441] mb-2" />
              <h4 className="font-bold text-white text-base">Class A ERA License</h4>
              <p className="text-xs text-slate-300 font-normal">
                Certified by the Electricity Regulatory Authority of Uganda to execute high-voltage electrical installations without capacity ceiling.
              </p>
            </div>

            <div className="bg-[#2B3035] p-6 rounded-[8px] border border-slate-700 space-y-2">
              <FileCheck2 className="w-8 h-8 text-[#F57C00] mb-2" />
              <h4 className="font-bold text-white text-base">Permit-to-Work (PTW)</h4>
              <p className="text-xs text-slate-300 font-normal">
                Strict energized connection protocols including Lock-Out/Tag-Out (LOTO) isolation, insulated arc-flash protection, and certified site supervisors.
              </p>
            </div>

            <div className="bg-[#2B3035] p-6 rounded-[8px] border border-slate-700 space-y-2">
              <Leaf className="w-8 h-8 text-[#2E7D32] mb-2" />
              <h4 className="font-bold text-white text-base">Carbon Offset Auditing</h4>
              <p className="text-xs text-slate-300 font-normal">
                Tracking every kWh produced by AD IMPERIUM SOLARIS microgrids to supply validated carbon reduction metrics for ESG reporting.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-[#2B3035]">
            <span className="text-xs text-slate-300 font-normal">
              Need our site safety manual for a tender pre-qualification?
            </span>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-primary py-3 px-6 rounded-[6px] text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Request HSQE Manual Copy
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
