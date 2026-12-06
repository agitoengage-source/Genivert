import React, { useState } from 'react';
import {
  Sun,
  BatteryCharging,
  Droplets,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Zap,
  Building,
  TrendingUp,
  ShieldCheck,
  FileText,
  Calculator,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Calendar
} from 'lucide-react';
import { SOLARIS_SOLUTIONS, COMPANY_DETAILS, BAMUTAKUDDE_MEDIA } from '../data/companyData';
import { SolarisLogo } from '../components/SolarisLogo';
import { SolarisFivePillars } from '../components/SolarisFivePillars';
import { SolarReadinessFramework } from '../components/SolarReadinessFramework';
import { PageRoute, SolarAssessmentInput, AssessmentResult } from '../types';

interface SolarisPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: (sector?: string) => void;
  onOpenAuditWithData: (input: SolarAssessmentInput, result: AssessmentResult) => void;
}

export const SolarisPage: React.FC<SolarisPageProps> = ({
  onNavigate,
  onRequestAssessment,
  onOpenAuditWithData
}) => {
  // Quick Calculator State for Solaris page
  const [gridBillUGX, setGridBillUGX] = useState<number>(25000000);
  const [genDieselUGX, setGenDieselUGX] = useState<number>(12000000);

  const annualSavingsUGX = Math.round((gridBillUGX * 0.75 + genDieselUGX * 0.85) * 12);
  const estimatedSolarKW = Math.max(20, Math.round((gridBillUGX / 920 / 30 * 0.7) / 5.2 / 5) * 5);
  const estimatedBatteryKWh = Math.max(40, Math.round((gridBillUGX / 920 / 30 / 24 * 3 * 1.3) / 10) * 10);
  const paybackYears = ( (estimatedSolarKW * 3200000 + estimatedBatteryKWh * 1800000) / annualSavingsUGX ).toFixed(1);

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER WITH AD IMPERIUM SOLARIS PROGRAMME POSITIONING */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#F57C00]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-10 w-80 h-80 bg-[#D9A441]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <SolarisLogo size="lg" variant="light" />

            <div className="bg-[#2B3035] p-4 rounded-[8px] border border-slate-700 md:text-right space-y-1">
              <span className="text-xs font-bold uppercase text-[#F57C00] block tracking-wider">
                ENGINEERED BY GENIVERT SYSTEMS LIMITED
              </span>
              <span className="text-xs text-[#B9C0C5] block">
                Flagship Solar Energy Programme · {COMPANY_DETAILS.positioningStatement}
              </span>
              <div className="pt-1.5 border-t border-slate-700 text-xs flex flex-col md:items-end gap-1">
                <a
                  href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}`}
                  className="inline-flex items-center gap-1.5 text-[#D9A441] hover:text-[#F57C00] font-mono font-bold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F57C00]" />
                  <span>{COMPANY_DETAILS.solarEmail}</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-[#F57C00] font-mono font-bold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp: {COMPANY_DETAILS.solarPhone}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="max-w-4xl space-y-4 pt-2">
            <div className="inline-flex items-center gap-2 bg-[#2B3035] border border-slate-700 text-[#D9A441] px-3.5 py-1.5 rounded-[4px] text-xs font-bold uppercase tracking-widest">
              <Sun className="w-4 h-4 text-[#F57C00]" />
              <span>Flagship Solar Energy Programme of Genivert Systems Limited</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              FIVE PILLARS. ONE ENGINEERING VISION.
            </h1>

            <p className="text-[#F57C00] font-bold text-base sm:text-lg tracking-wide">
              Start with a Solar Readiness Assessment.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              <strong>AD IMPERIUM SOLARIS</strong> is Genivert Systems Limited’s flagship solar energy programme, advancing commercial solar Uganda solutions, hybrid inverter and backup power systems, and community solar street and security lighting across five strategic market sectors. Every installation is engineered, integrated, and supported by Genivert Systems’ registered electrical engineering team.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestAssessment()}
                className="btn-solar text-xs uppercase tracking-wider py-3.5 px-6 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>REQUEST A SOLAR READINESS ASSESSMENT</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('solutions')}
                className="btn-dark-bg text-xs uppercase tracking-wider py-3.5 px-6 cursor-pointer"
              >
                <span>Genivert Engineering Services Portfolio</span>
                <ArrowRight className="w-4 h-4 text-[#F57C00]" />
              </button>
            </div>
          </div>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* THE FIVE PILLARS OF AD IMPERIUM SOLARIS */}
      <SolarisFivePillars
        variant="page"
        onNavigate={onNavigate}
        onRequestSRA={onRequestAssessment}
      />

      {/* THE SOLAR READINESS ASSESSMENT (SRA) COMMON ENTRY POINT */}
      <SolarReadinessFramework
        onRequestSRA={onRequestAssessment}
        onNavigate={onNavigate}
      />

      {/* CORE RENEWABLE SOLUTIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F57C00]" />
            <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest">
              Engineered Solar & Storage Systems
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
            Hybrid Inverter, Battery Storage &amp; Solar Thermal Architectures
          </h2>
          <p className="text-sm text-[#4B535A]">
            Core system architectures deployed across the Five Pillars under Genivert Systems’ single-point engineering responsibility.
          </p>
        </div>

        <div className="space-y-12">
          {SOLARIS_SOLUTIONS.map((sol, index) => (
            <div
              key={sol.id}
              className={`bg-white rounded-[10px] shadow-sm border border-[#E5E7E9] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 lg:p-8 hover:border-[#F57C00] transition-all ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-[#F57C00]/10 text-[#F57C00] border border-[#F57C00]/30 text-xs font-extrabold uppercase tracking-wider rounded-[4px]">
                    AD IMPERIUM SOLARIS
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">• Engineered by Genivert Systems</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                  {sol.title}
                </h2>

                <p className="text-[#F57C00] font-bold text-sm italic">
                  "{sol.tagline}"
                </p>

                <p className="text-[#4B535A] text-sm leading-relaxed font-normal">
                  {sol.description}
                </p>

                {/* Key Benefits */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    Operational & Engineering Benefits:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sol.benefits.map((b, bidx) => (
                      <div key={bidx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Highlights */}
                <div className="bg-[#F3F5F6] p-4 rounded-[6px] border border-[#E5E7E9] space-y-1.5">
                  <span className="text-[11px] font-bold uppercase text-[#F57C00] tracking-wider block">
                    Engineering & Hardware Specifications
                  </span>
                  <ul className="text-xs text-slate-700 space-y-1">
                    {sol.technicalHighlights.map((th, thidx) => (
                      <li key={thidx} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#F57C00] rounded-full" />
                        <span>{th}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Facilities */}
                <div>
                  <span className="text-xs text-slate-500 font-semibold block mb-1">Recommended For:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {sol.targetFacilities.map((fac, fidx) => (
                      <span key={fidx} className="px-2.5 py-1 bg-[#F3F5F6] text-slate-800 text-xs font-medium rounded-[4px] border border-[#E5E7E9]">
                        {fac}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onRequestAssessment()}
                    className="btn-solar text-xs uppercase tracking-wider py-3 px-6 rounded-[6px] cursor-pointer"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Request a Solar Readiness Assessment</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-[8px] overflow-hidden shadow-sm border border-[#E5E7E9] h-[380px] bg-[#171A1D] group">
                  <img
                    src={sol.image}
                    alt={`${sol.title} — AD IMPERIUM SOLARIS by Genivert Systems Limited`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-350"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold text-[#F57C00] uppercase tracking-widest block">
                      Genivert Systems · AD IMPERIUM SOLARIS
                    </span>
                    <span className="text-sm font-bold block">{sol.title}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AD IMPERIUM SOLARIS -> PROJECTS (Community Impact Feature) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3F5F6] rounded-[10px] border border-[#E5E7E9] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E7E9] pb-5">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F57C00]">
                AD IMPERIUM SOLARIS · PROJECTS
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                Community Solar &amp; Field Impact Stories
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="btn-secondary text-xs uppercase tracking-wider cursor-pointer self-start md:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <article className="bg-white rounded-[10px] border border-[#E5E7E9] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:border-[#F57C00] transition-colors group">
            <div
              onClick={() => onNavigate('bamutakudde')}
              className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-[#171A1D] cursor-pointer"
            >
              <img
                src={BAMUTAKUDDE_MEDIA.nightHero}
                alt="Bamutakudde at Night — Lighting a Village of Hope"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[center_35%] group-hover:scale-[1.03] transition-transform duration-350"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#F57C00]" />
                  Bamutakudde Model Village
                </span>
                <span className="font-bold text-[#D9A441] tabular-nums">12 / 50 Lights</span>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-wider text-[#F57C00]">
                  <span>COMMUNITY SOLAR / PROJECT IMPACT</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-[#4B535A] flex items-center gap-1 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    November 8, 2026
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors leading-snug">
                  BAMUTAKUDDE AT NIGHT — LIGHTING A VILLAGE OF HOPE
                </h3>

                <p className="text-sm text-[#4B535A] leading-relaxed">
                  The first 12 solar street lights are shining in Bamutakudde Model Village. A community vision led by Chairman Solomon Serwanjja is taking shape, with 38 more lights needed to achieve the target of 50.
                </p>

                {/* Progress bar preview */}
                <div className="pt-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#171A1D]">12 Solar Lights Installed · 38 Remaining</span>
                    <span className="text-[#F57C00] tabular-nums">12/50 completed (24%)</span>
                  </div>
                  <div className="w-full h-2 bg-[#F3F5F6] rounded-[4px] overflow-hidden border border-[#E5E7E9]">
                    <div className="h-full bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" style={{ width: '24%' }} />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('bamutakudde')}
                  className="btn-solar text-xs uppercase tracking-wider py-3 px-6 cursor-pointer"
                >
                  <span>READ PROJECT STORY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* QUICK SOLAR SAVINGS & SIZING ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 border border-[#2B3035] shadow-xl space-y-8 relative overflow-hidden">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F57C00] via-[#D9A441] to-[#F57C00]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#2B3035] pb-6">
            <div>
              <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-[#F57C00]" />
                INSTITUTIONAL SAVINGS ESTIMATOR
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Quick Solar Hybrid ROI Calculator
              </h3>
            </div>
            <span className="text-xs text-[#B9C0C5] max-w-xs">
              Adjust sliders below to view estimated solar array capacity, lithium battery storage size, and annual financial savings.
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-6">
              {/* Slider 1: Grid Bill */}
              <div>
                <div className="flex justify-between items-center mb-1.5 text-xs font-bold">
                  <span className="text-slate-300 uppercase">Monthly Umeme Electricity Bill</span>
                  <span className="text-[#F57C00] font-mono text-sm">
                    UGX {gridBillUGX.toLocaleString()} (~${Math.round(gridBillUGX / 3720).toLocaleString()})
                  </span>
                </div>
                <input
                  type="range"
                  min="3000000"
                  max="120000000"
                  step="1000000"
                  value={gridBillUGX}
                  onChange={(e) => setGridBillUGX(Number(e.target.value))}
                  className="w-full h-2 bg-[#2B3035] rounded-lg appearance-none cursor-pointer accent-[#F57C00]"
                />
              </div>

              {/* Slider 2: Diesel Spend */}
              <div>
                <div className="flex justify-between items-center mb-1.5 text-xs font-bold">
                  <span className="text-slate-300 uppercase">Monthly Generator Diesel Cost</span>
                  <span className="text-[#D9A441] font-mono text-sm">
                    UGX {genDieselUGX.toLocaleString()} (~${Math.round(genDieselUGX / 3720).toLocaleString()})
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="60000000"
                  step="1000000"
                  value={genDieselUGX}
                  onChange={(e) => setGenDieselUGX(Number(e.target.value))}
                  className="w-full h-2 bg-[#2B3035] rounded-lg appearance-none cursor-pointer accent-[#D9A441]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#2B3035] p-6 rounded-[8px] border border-slate-700 grid grid-cols-2 gap-4">
              <div className="p-3.5 bg-[#171A1D] rounded-[6px] border border-slate-700/60">
                <span className="text-[11px] text-[#B9C0C5] block font-semibold">Recommended Solar PV</span>
                <span className="text-2xl font-black text-[#F57C00]">{estimatedSolarKW} kWp</span>
                <span className="text-[10px] text-slate-400 block">TOPCon N-Type Bifacial</span>
              </div>

              <div className="p-3.5 bg-[#171A1D] rounded-[6px] border border-slate-700/60">
                <span className="text-[11px] text-[#B9C0C5] block font-semibold">Battery Storage</span>
                <span className="text-2xl font-black text-[#D9A441]">{estimatedBatteryKWh} kWh</span>
                <span className="text-[10px] text-slate-400 block">Industrial LiFePO4 Rack</span>
              </div>

              <div className="p-3.5 bg-[#171A1D] rounded-[6px] border border-slate-700/60 col-span-2 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-[#B9C0C5] block font-semibold">Estimated Annual Savings</span>
                  <span className="text-xl font-black text-white">UGX {annualSavingsUGX.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 block">
                    (~${Math.round(annualSavingsUGX / 3720).toLocaleString()} / year)
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[#B9C0C5] block font-semibold">Projected Payback</span>
                  <span className="text-2xl font-black text-[#F57C00]">{paybackYears} Years</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onRequestAssessment()}
                className="w-full sm:w-auto btn-solar text-xs uppercase tracking-wider py-3.5 px-8 rounded-[6px] cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Request a Solar Readiness Assessment</span>
              </button>

              <a
                href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}&subject=${encodeURIComponent(
                  'AD IMPERIUM SOLARIS - Solar Readiness Assessment & Microgrid Inquiry'
                )}&body=${encodeURIComponent(
                  `Hello Genivert Systems Limited — AD IMPERIUM SOLARIS Team,\n\nWe would like to request a Solar Readiness Assessment and technical proposal based on the following parameters:\n- Monthly Utility Bill: UGX ${gridBillUGX.toLocaleString()}\n- Monthly Generator Fuel: UGX ${genDieselUGX.toLocaleString()}\n- Estimated Solar Need: ~${estimatedSolarKW} kWp\n- Estimated Battery Storage: ~${estimatedBatteryKWh} kWh\n\nPlease reach back to schedule an assessment.\n\nOrganization:\nSector:\nLocation:\nContact Person:\nPhone:`
                )}`}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#171A1D] hover:bg-[#171A1D]/80 text-[#D9A441] hover:text-white border border-slate-700 hover:border-[#F57C00] font-semibold rounded-[6px] text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#F57C00]" />
                <span>Email solar@genivertsystems.com</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}?text=${encodeURIComponent(
                  `Hello AD IMPERIUM SOLARIS Team, we would like to request a Solar Readiness Assessment (Estimated Solar PV: ~${estimatedSolarKW} kWp, Storage: ~${estimatedBatteryKWh} kWh).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold rounded-[6px] text-xs uppercase tracking-wider transition-all inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp {COMPANY_DETAILS.solarPhone}</span>
              </a>
            </div>

            <div className="text-center text-xs text-[#B9C0C5] max-w-2xl mx-auto flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F57C00] shrink-0"></span>
              <span>
                All AD IMPERIUM SOLARIS programme inquiries are routed to <strong className="text-[#D9A441] font-mono">{COMPANY_DETAILS.solarEmail}</strong> (CC <span className="font-mono text-slate-300">{COMPANY_DETAILS.email}</span>) and WhatsApp <strong className="text-emerald-400 font-mono">{COMPANY_DETAILS.solarPhone}</strong>.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
