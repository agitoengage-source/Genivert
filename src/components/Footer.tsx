import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Sun,
  Zap,
  ArrowRight,
  Award,
  Globe,
  FileText,
  Linkedin,
  Youtube
} from 'lucide-react';
import { GenivertLogo } from './GenivertLogo';
import { SolarisLogo } from './SolarisLogo';
import { PageRoute } from '../types';
import { COMPANY_DETAILS } from '../data/companyData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestAssessment }) => {
  const seoKeywords = [
    'Hospital engineering maintenance Uganda',
    'Biomedical equipment maintenance',
    'Generator servicing Uganda',
    'Commercial HVAC maintenance',
    'Cold-chain equipment servicing',
    'Institutional engineering services',
    'Preventive maintenance Uganda',
    'Commercial solar Uganda',
    'Hybrid inverter and backup power systems',
    'Solar readiness assessment Uganda'
  ];

  return (
    <footer className="relative bg-[#171A1D] text-[#FFFFFF] border-t border-[#2B3035]">
      {/* Genivert Signature Accent Line Above Footer (Section 35 & 42) */}
      <div className="genivert-signature-line w-full" />

      {/* Top Pre-Footer Engineering Callout Bar */}
      <div className="bg-[#2B3035] border-b border-[#171A1D] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F57C00] flex items-center justify-center lg:justify-start gap-1.5">
              <Sun className="w-4 h-4 text-[#F57C00]" />
              INSTITUTIONAL POWER TRANSFORMATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to Upgrade Your Institution's Power Infrastructure?
            </h3>
            <p className="text-sm text-[#B9C0C5] max-w-2xl">
              Consult directly with Genivert Systems electrical and solar engineers in Kampala for an engineering audit, load profiling, or solar feasibility analysis.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={onRequestAssessment}
              className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#D9A441]" />
              <span>Request Solar & Power Audit</span>
            </button>

            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="px-6 py-3.5 bg-[#171A1D] hover:bg-[#171A1D]/80 text-[#FFFFFF] font-semibold rounded-[6px] border border-slate-700 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider hover:border-[#F57C00]"
            >
              <Mail className="w-4 h-4 text-[#F57C00]" />
              <span>Email Engineering Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links (Charcoal Background #171A1D, Primary White, Secondary #B9C0C5, Link Hover #F57C00) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Col 1: Brand & Statement */}
        <div className="lg:col-span-4 space-y-4">
          <GenivertLogo variant="light" className="h-10 w-10" />

          <p className="text-xs text-[#B9C0C5] leading-relaxed">
            {COMPANY_DETAILS.brandMessage}
          </p>

          <div className="p-4 bg-[#2B3035] rounded-[6px] border border-slate-700/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F57C00]">
              <Sun className="w-4 h-4 text-[#F57C00]" />
              <span>AD IMPERIUM SOLARIS</span>
            </div>
            <p className="text-[11px] text-[#B9C0C5] leading-relaxed">
              Genivert Systems’ flagship solar energy programme, advancing intelligent solar solutions across Village, Education, Hospitality, Petroleum, and Industrial sectors.
            </p>
            <div className="pt-2 border-t border-slate-700/60 text-[11px] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B9C0C5]">Solar Inquiries:</span>
                <a
                  href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}`}
                  className="text-[#F57C00] hover:text-[#D9A441] hover:underline font-mono font-bold"
                >
                  {COMPANY_DETAILS.solarEmail}
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B9C0C5]">Solar WhatsApp:</span>
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D9A441] hover:text-[#F57C00] hover:underline font-mono font-bold"
                >
                  {COMPANY_DETAILS.solarPhone}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1 text-xs text-[#B9C0C5]">
            <ShieldCheck className="w-4 h-4 text-[#C8102E] shrink-0" />
            <span>ERA Class A Certified • ISO 9001 / 45001 Aligned</span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#2B3035] pb-2">
            Projects &amp; Site
          </h4>
          <ul className="space-y-2 text-xs text-[#FFFFFF]">
            <li>
              <button onClick={() => onNavigate('current-contracts')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Current Contracts</button>
            </li>
            <li>
              <button onClick={() => onNavigate('institutional-experience')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Institutional Experience</button>
            </li>
            <li>
              <button onClick={() => onNavigate('projects')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Completed Projects</button>
            </li>
            <li>
              <button onClick={() => onNavigate('engineering-capabilities')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Engineering Capabilities</button>
            </li>
            <li>
              <button onClick={() => onNavigate('solaris')} className="text-[#F57C00] hover:underline font-bold flex items-center gap-1 cursor-pointer text-left">
                <span>AD IMPERIUM SOLARIS</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('solutions')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Engineering Solutions</button>
            </li>
            <li>
              <button onClick={() => onNavigate('hsqe')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">HSQE System</button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="text-[#FFFFFF] hover:text-[#F57C00] transition-colors cursor-pointer text-left">Contact Desk</button>
            </li>
            <li>
              <button onClick={() => onNavigate('projects-admin')} className="text-[#B9C0C5] hover:text-[#D9A441] transition-colors cursor-pointer text-left">Contract Admin Portal</button>
            </li>
          </ul>
        </div>

        {/* Col 3: Engineering Solutions */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#2B3035] pb-2">
            Core Engineering
          </h4>
          <ul className="space-y-2 text-xs text-[#B9C0C5]">
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Electrical Infrastructure & Distribution</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Heavy Generator Systems & ATS Panels</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Online Double Conversion UPS Systems</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Hybrid Solar & Battery Storage (ESS)</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Institutional Solar Thermal Water Heating</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Voltage Regulation & Servo Stabilizers</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• Power Factor Correction (PFC) Banks</li>
            <li className="hover:text-[#F57C00] transition-colors cursor-default">• ICT & Data Center Cable Networks</li>
          </ul>
        </div>

        {/* Col 4: Contact & Location */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#2B3035] pb-2">
            Uganda Office & Contact
          </h4>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
              <span className="text-[#B9C0C5]">{COMPANY_DETAILS.address}</span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F57C00] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-[#FFFFFF] hover:text-[#F57C00] hover:underline font-mono">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pl-6 text-[11px]">
                <span className="text-[#F57C00] font-bold">Solar Desk:</span>
                <a href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}`} className="text-[#D9A441] hover:underline font-mono">
                  {COMPANY_DETAILS.solarEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
              <div className="text-[#B9C0C5] space-y-0.5">
                <div>Corporate: {COMPANY_DETAILS.phonePrimary}</div>
                <div>AD Imperium Solaris: <span className="text-[#D9A441] font-mono">{COMPANY_DETAILS.solarPhone}</span></div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#F57C00] shrink-0" />
              <a
                href={COMPANY_DETAILS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFFFFF] hover:text-[#F57C00] hover:underline font-mono"
              >
                www.{COMPANY_DETAILS.domain}
              </a>
            </div>

            <div className="pt-2 space-y-2">
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-[#2B3035] hover:bg-[#C8102E] text-white rounded-[6px] border border-slate-700 font-semibold text-xs transition-colors w-full justify-center"
              >
                <span>Corporate WhatsApp: +{COMPANY_DETAILS.whatsappNumber}</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-[#2B3035] hover:bg-[#F57C00] text-[#D9A441] hover:text-white rounded-[6px] border border-[#F57C00]/40 font-semibold text-xs transition-colors w-full justify-center"
              >
                <span>AD IMPERIUM SOLARIS WhatsApp: +{COMPANY_DETAILS.solarWhatsappNumber}</span>
              </a>

              <div className="pt-1">
                <span className="text-[10px] font-bold text-[#B9C0C5] uppercase tracking-wider block mb-1.5">
                  Follow Our Engineering Channels:
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={COMPANY_DETAILS.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#2B3035] hover:bg-[#C8102E] text-white rounded-[6px] border border-slate-700 transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>

                  <a
                    href={COMPANY_DETAILS.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#2B3035] hover:bg-[#C8102E] text-white rounded-[6px] border border-slate-700 transition-colors"
                    title="YouTube"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>

                  <a
                    href={COMPANY_DETAILS.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 bg-[#2B3035] hover:bg-[#2B3035]/80 text-white rounded-[6px] border border-slate-700 font-bold text-xs transition-colors flex items-center gap-1"
                    title="X (Twitter)"
                  >
                    <span className="font-mono">𝕏</span>
                    <span className="text-[10px]">@GenivertSystems</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Keyword Footer Tag Cloud */}
      <div className="bg-[#171A1D] border-t border-[#2B3035] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-2">
          <span className="text-[10px] uppercase font-bold text-[#B9C0C5] tracking-wider block">
            East Africa Engineering Capabilities & Solutions Keywords:
          </span>
          <div className="flex flex-wrap gap-1.5 text-[11px] text-[#B9C0C5]">
            {seoKeywords.map((kw, i) => (
              <span key={i} className="bg-[#2B3035] px-2.5 py-1 rounded-[4px] border border-slate-700/60 hover:text-white transition-colors">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#171A1D] border-t border-[#2B3035] py-4 px-4 sm:px-6 lg:px-8 text-xs text-[#B9C0C5] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            © {new Date().getFullYear()} {COMPANY_DETAILS.name}. All Rights Reserved. Kampala, Uganda | East Africa.
          </span>
          <div className="flex items-center gap-4 text-xs">
            <button onClick={() => onNavigate('hsqe')} className="text-[#B9C0C5] hover:text-[#F57C00] hover:underline cursor-pointer">HSQE Policy</button>
            <span>•</span>
            <button onClick={() => onNavigate('solaris')} className="text-[#B9C0C5] hover:text-[#F57C00] hover:underline cursor-pointer">Ad Imperium Solaris</button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="text-[#B9C0C5] hover:text-[#F57C00] hover:underline cursor-pointer">Support Desk</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
