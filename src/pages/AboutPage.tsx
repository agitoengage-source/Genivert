import React, { useState } from 'react';
import {
  Building2,
  Target,
  Eye,
  ShieldCheck,
  Award,
  Zap,
  Users,
  CheckCircle2,
  FileText,
  MapPin,
  ArrowRight,
  Palette,
  Type,
  Copy,
  Check
} from 'lucide-react';
import { COMPANY_DETAILS, CORE_VALUES } from '../data/companyData';
import { GenivertLogo } from '../components/GenivertLogo';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
  onOpenBrochure: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onRequestAssessment,
  onOpenBrochure
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <Building2 className="w-3.5 h-3.5 text-[#F57C00]" />
            Company Profile & Credentials
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            About GENIVERT SYSTEMS LTD
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            {COMPANY_DETAILS.statement}
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* EXECUTIVE SUMMARY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                Engineering Excellence Since Inception
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
              Institutional Engineering Partner Across Uganda & East Africa
            </h2>

            <p className="text-[#4B535A] text-sm sm:text-base leading-relaxed font-normal">
              <strong>Genivert Systems Ltd</strong> designs, delivers and supports intelligent power, connectivity, and sustainable engineering solutions for institutions, businesses, industries, and communities.
            </p>

            <p className="text-[#4B535A] text-sm sm:text-base leading-relaxed font-normal">
              We position ourselves as long-term engineering advisors and lifecycle partners for universities, hospitals, hotels, banking networks, religious complexes, and industrial plants. From detailed feasibility studies and ERA-approved electrical designs to installation, commissioning, and 24/7 preventive maintenance.
            </p>

            {/* Official Brand Values Box from Brand Book */}
            <div className="p-6 bg-[#171A1D] text-white rounded-[8px] border border-[#2B3035] space-y-3 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#F57C00]">
                  Brand Book • Core Purpose & Values
                </span>
                <span className="text-[10px] px-2 py-0.5 bg-[#2B3035] rounded-[4px] text-[#D9A441] border border-slate-700 font-mono">
                  Digital Brand System v1.0
                </span>
              </div>
              <p className="text-base font-medium italic text-slate-100 leading-relaxed">
                "{COMPANY_DETAILS.brandVoice.valuesHeadline}"
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 bg-[#2B3035] rounded-[4px] text-slate-300 border border-slate-700">
                  <strong className="text-white">Aesthetic:</strong> {COMPANY_DETAILS.brandVoice.aesthetic}
                </span>
                <span className="px-2.5 py-1 bg-[#2B3035] rounded-[4px] text-slate-300 border border-slate-700">
                  <strong className="text-white">Tone of Voice:</strong> {COMPANY_DETAILS.brandVoice.toneOfVoice}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onRequestAssessment}
                className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Request Energy Assessment</span>
              </button>

              <button
                onClick={onOpenBrochure}
                className="btn-secondary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#C8102E]" />
                <span>Download Corporate Profile</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#171A1D] text-white p-6 rounded-[10px] border border-[#2B3035] shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-[#F57C00] border-b border-[#2B3035] pb-2">
                Operational Fast Facts
              </h3>

              <ul className="space-y-3.5 text-xs">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-200">Regional Footprint</strong>
                    <span className="text-slate-400">Plot 679 Block 1-4 Mengo Hill, Kampala HQ • East Africa Coverage</span>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-200">Licensing & Regulatory</strong>
                    <span className="text-slate-400">Class A Electrical Contractor (Electricity Regulatory Authority)</span>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-200">Flagship Solar Programme</strong>
                    <span className="text-slate-400">AD IMPERIUM SOLARIS — Five Strategic Sectors</span>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <Users className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-200">Engineering Capacity</strong>
                    <span className="text-slate-400">Certified electrical engineers, solar designers, and 24/7 technicians</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DIGITAL BRAND SYSTEM SPECIFICATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-[10px] p-8 sm:p-12 border border-[#E5E7E9] shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7E9] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#F3F5F6] text-[#C8102E] px-3 py-1 rounded-[4px] text-xs font-bold uppercase tracking-wider mb-2 border border-[#E5E7E9]">
                <Palette className="w-3.5 h-3.5 text-[#C8102E]" />
                Brand Architecture & Visual System
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                Genivert Digital Brand System v1.0
              </h2>
              <p className="text-sm text-[#4B535A] mt-1">
                Engineered to balance institutional authority, technical precision, and cohesive readability across all touchpoints.
              </p>
            </div>
            <div className="text-xs bg-[#F3F5F6] px-3 py-2 rounded-[6px] text-slate-700 font-mono self-start border border-[#E5E7E9]">
              Brand System v1.0
            </div>
          </div>

          {/* Color Palette Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#171A1D] flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 bg-[#C8102E]/10 text-[#C8102E] rounded-[4px] font-mono font-bold">01</span>
              Official Core & Functional Palette
            </h3>
            <p className="text-xs text-[#4B535A]">
              Distinctive Genivert identity based on RED + ORANGE + GOLD + CHARCOAL + WHITE. Controlled, premium, and engineered.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPANY_DETAILS.brandPalette.map((color, idx) => (
                <div
                  key={idx}
                  className="bg-[#F3F5F6] rounded-[8px] p-4 border border-[#E5E7E9] shadow-sm flex flex-col justify-between space-y-3"
                >
                  {/* Swatch */}
                  <div
                    className="w-full h-20 rounded-[6px] shadow-inner border border-black/10 relative flex items-end p-2"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm font-mono ${
                        color.hex === '#FFFFFF' || color.hex === '#F3F5F6' ? 'bg-[#171A1D] text-white' : 'bg-white/95 text-[#171A1D]'
                      }`}
                    >
                      {color.hex}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-[#171A1D]">
                      {color.name}
                    </h4>
                    <p className="text-[11px] text-[#4B535A] mt-0.5 leading-snug">
                      {color.role}
                    </p>
                  </div>

                  {/* Technical Specs */}
                  <div className="space-y-1 pt-2 border-t border-[#E5E7E9] text-[10px] font-mono text-slate-600">
                    <div className="flex justify-between">
                      <span>HEX:</span>
                      <button
                        onClick={() => copyToClipboard(color.hex)}
                        className="hover:text-[#C8102E] flex items-center gap-1 cursor-pointer font-bold"
                        title="Click to copy HEX"
                      >
                        {color.hex}
                        {copiedHex === color.hex ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                      </button>
                    </div>
                    <div className="flex justify-between">
                      <span>RGB:</span>
                      <span>{color.rgb}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography and Logo Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-[#E5E7E9]">
            {/* Typography */}
            <div className="space-y-3 bg-[#F3F5F6] p-6 rounded-[8px] border border-[#E5E7E9]">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 bg-[#C8102E]/10 text-[#C8102E] rounded-[4px] font-mono font-bold">02</span>
                <h3 className="text-base font-bold text-[#171A1D] flex items-center gap-2">
                  <Type className="w-4 h-4 text-[#C8102E]" />
                  Primary Typeface: Inter
                </h3>
              </div>
              <p className="text-xs text-[#4B535A]">
                Standard, clean, neutral sans-serif communicating clarity and engineering discipline across headings and body text.
              </p>

              <div className="p-4 bg-white rounded-[6px] border border-[#E5E7E9] space-y-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#171A1D] block">
                  Inter Sans
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#4B535A] block">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </span>
                <span className="text-xs text-[#4B535A] block">
                  abcdefghijklmnopqrstuvwxyz • 0123456789!@#$%
                </span>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-slate-600 border-t border-[#E5E7E9]">
                  <span className="font-normal">Regular 400</span>
                  <span>•</span>
                  <span className="font-medium">Medium 500</span>
                  <span>•</span>
                  <span className="font-semibold">SemiBold 600</span>
                  <span>•</span>
                  <span className="font-bold">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Logo Clear Space & Minimum Size */}
            <div className="space-y-3 bg-[#F3F5F6] p-6 rounded-[8px] border border-[#E5E7E9]">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 bg-[#C8102E]/10 text-[#C8102E] rounded-[4px] font-mono font-bold">03</span>
                <h3 className="text-base font-bold text-[#171A1D] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#F57C00]" />
                  Brand Logo Clear Space & Scale
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white rounded-[6px] border border-[#E5E7E9] space-y-1">
                  <strong className="block text-[#171A1D]">Clear Space</strong>
                  <span className="text-[#4B535A]">50px buffer perimeter</span>
                  <p className="text-[11px] text-slate-500 pt-1">
                    Always maintain 50px buffer around the logo to preserve legibility and institutional presence.
                  </p>
                </div>

                <div className="p-3 bg-white rounded-[6px] border border-[#E5E7E9] space-y-1">
                  <strong className="block text-[#171A1D]">Minimum Size</strong>
                  <span className="text-[#4B535A]">124 px digital width</span>
                  <p className="text-[11px] text-slate-500 pt-1">
                    Below this threshold geometric clarity is compromised. Always respect scaling limits.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#171A1D] rounded-[6px] border border-[#2B3035] flex items-center justify-center gap-4">
                <GenivertLogo className="h-10 w-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION, VISION & CORE VALUES */}
      <section className="bg-[#F3F5F6] py-16 border-y border-[#E5E7E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[10px] shadow-sm border border-[#E5E7E9] space-y-4">
              <div className="w-12 h-12 bg-[#C8102E]/10 text-[#C8102E] rounded-[6px] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#171A1D]">Our Mission</h3>
              <p className="text-[#4B535A] text-sm leading-relaxed font-normal">
                To engineer reliable, efficient, and sustainable power systems that enable institutions and businesses across East Africa to operate without disruption.
              </p>
            </div>

            <div className="bg-white p-8 rounded-[10px] shadow-sm border border-[#E5E7E9] space-y-4">
              <div className="w-12 h-12 bg-[#F57C00]/10 text-[#F57C00] rounded-[6px] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#171A1D]">Our Vision</h3>
              <p className="text-[#4B535A] text-sm leading-relaxed font-normal">
                To become East Africa’s most trusted engineering partner in intelligent energy, power infrastructure, and renewable transformation.
              </p>
            </div>
          </div>

          {/* Core Values Grid */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
                <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">
                  Engineering Guiding Principles
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                Our Core Corporate Values
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-[10px] shadow-sm border border-[#E5E7E9] space-y-2 hover:border-[#C8102E] transition-colors"
                >
                  <div className="flex items-center gap-2.5 text-[#171A1D] font-bold text-base">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2E7D32]" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-xs text-[#4B535A] leading-relaxed pl-7 font-normal">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY GENIVERT SYSTEMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 border border-[#2B3035] shadow-xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest block mb-1">
              Institutional Trust
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Why Institutional Decision-Makers Choose Genivert Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            {[
              { title: "Engineering Expertise", desc: "Registered electrical engineers with decades of combined experience in East African grid conditions." },
              { title: "Institutional Experience", desc: "Proven deployments across universities, referral hospitals, bank headquarters, and luxury lodges." },
              { title: "Complete Lifecycle Support", desc: "Single-point responsibility from initial energy audit and system design to commissioning and preventive maintenance." },
              { title: "Safety-Driven Operations", desc: "Embedded HSQE management system with ISO 45001 safety compliance and zero-compromise site standards." },
              { title: "Flagship Solar Programme", desc: "AD IMPERIUM SOLARIS, engineered by Genivert Systems, delivering hybrid solar PV, battery storage, and solar street lighting." },
              { title: "24/7 Maintenance Support", desc: "Dedicated emergency response engineering team in Kampala for rapid fault rectification and SLA maintenance." }
            ].map((item, i) => (
              <div key={i} className="bg-[#2B3035] p-5 rounded-[8px] border border-slate-700 space-y-2">
                <div className="flex items-center gap-2 text-[#D9A441] font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2E7D32]" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#2B3035]">
            <span className="text-xs text-[#B9C0C5]">
              Need to review our complete engineering credentials for a procurement tender?
            </span>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-primary text-xs uppercase tracking-wider py-3 px-6 rounded-[6px] transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Procurement Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
