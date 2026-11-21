import React from 'react';
import {
  GraduationCap,
  Hotel,
  HeartPulse,
  Building2,
  Church,
  Factory,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Building
} from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/companyData';
import { PageRoute } from '../types';

interface IndustriesPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onNavigate,
  onRequestAssessment
}) => {
  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <Building className="w-3.5 h-3.5 text-[#F57C00]" />
            Tailored Sector Solutions
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Industries & Institutions Served
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Custom power infrastructure architectures engineered for the specific operational demands of East African institutions.
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* SECTOR CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {INDUSTRIES_SERVED.map((ind, idx) => (
          <div
            key={ind.id}
            id={ind.id}
            className={`bg-white rounded-[10px] shadow-sm border border-[#E5E7E9] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 lg:p-8 hover:border-[#C8102E]/40 transition-colors ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold uppercase tracking-widest rounded-[4px] border border-[#C8102E]/20">
                  Institutional Sector
                </span>
                <span className="text-xs text-[#4B535A] font-semibold">• Uganda & East Africa</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                {ind.title}
              </h2>

              <p className="text-[#C8102E] font-semibold text-sm">
                {ind.subtitle}
              </p>

              {/* Target Clients */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B535A] block mb-1">
                  Facilities Served:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ind.targetClients.map((client, cidx) => (
                    <span key={cidx} className="px-2.5 py-1 bg-[#F3F5F6] text-slate-700 text-xs font-medium rounded-[4px] border border-[#E5E7E9]">
                      {client}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Challenges */}
              <div className="bg-[#F3F5F6] p-4 rounded-[8px] border-l-4 border-l-[#C8102E] border border-[#E5E7E9] space-y-1.5">
                <span className="text-xs font-bold uppercase text-[#C8102E] tracking-wider block">
                  Typical Sector Power Challenges:
                </span>
                <ul className="text-xs text-slate-700 space-y-1">
                  {ind.keyChallenges.map((ch, chidx) => (
                    <li key={chidx} className="flex items-start gap-2">
                      <span className="text-[#C8102E] font-bold">•</span>
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Solutions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                  Genivert Systems Integrated Solution Bundle:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ind.recommendedSolutions.map((rec, ridx) => (
                    <div key={ridx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Case Study Highlight */}
              {ind.caseStudyHighlight && (
                <div className="bg-[#171A1D] text-white p-4 rounded-[8px] border border-[#2B3035] space-y-1 relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#D9A441]" />
                  <span className="text-[11px] font-bold uppercase text-[#D9A441] block pl-2">
                    Proven Deployment: {ind.caseStudyHighlight.title}
                  </span>
                  <p className="text-xs text-slate-200 font-medium pl-2">
                    {ind.caseStudyHighlight.impact}
                  </p>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={onRequestAssessment}
                  className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Zap className="w-4 h-4" />
                  <span>Request Sector Specific Assessment</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[8px] overflow-hidden shadow-md border border-[#E5E7E9] h-[360px] group">
                <img
                  src={ind.image}
                  alt={ind.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold text-[#F57C00] uppercase tracking-widest block">
                    Sector Engineering Solution
                  </span>
                  <span className="text-sm font-bold block">{ind.title}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
