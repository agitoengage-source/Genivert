import React from 'react';
import {
  ClipboardCheck,
  FileText,
  ArrowRight,
  CheckCircle2,
  Zap,
  Wrench
} from 'lucide-react';
import {
  SRA_ASSESSMENT_SCOPE,
  SRAR_REPORT_DELIVERABLES,
  COMPANY_DETAILS
} from '../data/companyData';
import { PageRoute } from '../types';

interface SolarReadinessFrameworkProps {
  onRequestSRA: (sector?: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const SolarReadinessFramework: React.FC<SolarReadinessFrameworkProps> = ({
  onRequestSRA,
  onNavigate
}) => {
  return (
    <section
      id="solar-readiness-assessment"
      aria-labelledby="sra-framework-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-white rounded-[10px] border border-[#E5E7E9] shadow-sm overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />

        <div className="p-6 sm:p-10 lg:p-12 space-y-10">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E5E7E9] pb-8">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-[#C8102E]">
                <span>GENIVERT SYSTEMS ENGINEERING ENTRY POINT</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#F57C00]">AD IMPERIUM SOLARIS</span>
              </div>

              <h2
                id="sra-framework-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171A1D] tracking-tight [text-wrap:balance]"
              >
                THE SOLAR READINESS ASSESSMENT (SRA)
              </h2>

              <p className="text-sm sm:text-base text-[#4B535A] leading-relaxed max-w-3xl">
                Every solar project delivered by{' '}
                <strong className="text-[#171A1D] font-semibold">Genivert Systems Limited</strong>{' '}
                begins with a structured technical evaluation—understanding your existing electrical infrastructure, electricity consumption, critical loads, and site conditions before specifying equipment.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onRequestSRA()}
                className="btn-solar text-xs uppercase tracking-wider cursor-pointer w-full sm:w-auto"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>REQUEST A SOLAR READINESS ASSESSMENT</span>
              </button>
            </div>
          </div>

          {/* 8-Point Assessment Scope + SRAR Deliverable */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 8 Technical Assessment Areas */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
                <h3 className="text-base sm:text-lg font-bold text-[#171A1D]">
                  What the Solar Readiness Assessment Covers
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SRA_ASSESSMENT_SCOPE.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] flex items-start gap-3"
                  >
                    <span className="text-xs font-bold text-[#F57C00] tabular-nums shrink-0 pt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#171A1D] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Solar Readiness Assessment Report (SRAR) Deliverable */}
            <div className="lg:col-span-5 bg-[#171A1D] text-white rounded-[10px] p-6 sm:p-8 border border-[#2B3035] space-y-5">
              <div className="space-y-2 border-b border-[#2B3035] pb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D9A441]">
                  <FileText className="w-4 h-4 text-[#F57C00]" aria-hidden="true" />
                  <span>Engineering Deliverable</span>
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">
                  Solar Readiness Assessment Report (SRAR)
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Following the site evaluation, Genivert Systems delivers a formal Solar Readiness Assessment Report containing:
                </p>
              </div>

              <ul className="space-y-3">
                {SRAR_REPORT_DELIVERABLES.map((deliverable, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2
                      className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#2B3035] space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestSRA()}
                  className="w-full btn-primary text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>REQUEST A SOLAR READINESS ASSESSMENT</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span>{COMPANY_DETAILS.solarEmail}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:underline font-mono"
                    >
                      WhatsApp {COMPANY_DETAILS.solarPhone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('solutions')}
                    className="inline-flex items-center gap-1 text-[#D9A441] hover:text-[#F57C00] font-semibold cursor-pointer"
                  >
                    <Wrench className="w-3 h-3" aria-hidden="true" />
                    <span>All Engineering Services</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
