import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  Building,
  ShieldCheck,
  MessageSquare,
  Globe
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
  initialSubject?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onRequestAssessment,
  initialSubject
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    sector: 'Education — Schools & Learning Institutions',
    location: '',
    email: '',
    phone: '',
    subject: initialSubject || 'Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS',
    message: ''
  });

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isSolarInquiry =
    formData.subject.includes('Solar') ||
    formData.subject.includes('SRA') ||
    formData.subject.includes('AD IMPERIUM');

  const solarMailto = `mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}&subject=${encodeURIComponent(
    `[AD IMPERIUM SOLARIS Inquiry] ${formData.subject} - ${formData.organization || formData.name}`
  )}&body=${encodeURIComponent(
    `Contact Person: ${formData.name}\nOrganization: ${formData.organization}\nSector: ${formData.sector}\nLocation: ${formData.location || 'Uganda'}\nTelephone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nAssessment / Engineering Requirements:\n${formData.message}`
  )}`;

  const whatsappLink = `https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent(
    `Hello Genivert Systems Engineering Team, I would like to inquire regarding power solutions for my organization.`
  )}`;

  const solarWhatsappLink = `https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}?text=${encodeURIComponent(
    `Hello Genivert Systems — AD IMPERIUM SOLARIS Team, I would like to inquire regarding a Solar Readiness Assessment or solar energy solution.`
  )}`;

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <Phone className="w-3.5 h-3.5 text-[#F57C00]" />
            Direct Engineering Support
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Contact Genivert Systems Ltd
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Get in touch with our Kampala engineering team for site audits, technical inquiries, quotation requests, or 24/7 emergency support.
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* CONTACT DETAILS & FORM GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Contact Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#171A1D] text-white p-8 rounded-[10px] border border-[#2B3035] shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
              <div>
                <span className="text-xs font-bold uppercase text-[#F57C00] tracking-widest block mb-1">
                  GENIVERT SYSTEMS LTD
                </span>
                <h2 className="text-2xl font-bold text-white">Engineering Headquarters</h2>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-sm">Physical Address:</strong>
                    <span>{COMPANY_DETAILS.address}</span>
                    <br />
                    <span className="text-[#B9C0C5]">{COMPANY_DETAILS.poBox}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F57C00] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <div>
                      <strong className="block text-white text-sm">Official Corporate Email:</strong>
                      <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-[#F57C00] hover:underline font-mono text-sm font-bold">
                        {COMPANY_DETAILS.email}
                      </a>
                    </div>
                    <div className="pt-2 border-t border-[#2B3035]">
                      <div className="flex items-center gap-1.5 text-xs text-[#D9A441] font-bold uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-[#D9A441]"></span>
                        <span>AD IMPERIUM SOLARIS Inquiries:</span>
                      </div>
                      <a
                        href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}`}
                        className="text-[#D9A441] hover:underline font-mono text-sm font-bold block"
                      >
                        {COMPANY_DETAILS.solarEmail}
                      </a>
                      <a
                        href={solarWhatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F57C00] hover:text-white hover:underline font-mono text-xs font-bold block mt-1"
                      >
                        WhatsApp: {COMPANY_DETAILS.solarPhone}
                      </a>
                      <span className="text-[11px] text-[#B9C0C5] block mt-0.5">Dedicated desk for commercial &amp; institutional solar proposals</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-sm">Phone &amp; WhatsApp Lines:</strong>
                    <span>Corporate Line: {COMPANY_DETAILS.phonePrimary}</span>
                    <br />
                    <span>AD Imperium Solaris WhatsApp: <strong className="text-[#D9A441] font-mono">{COMPANY_DETAILS.solarPhone}</strong></span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-sm">Operating Hours:</strong>
                    <span>{COMPANY_DETAILS.operatingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#F57C00] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-sm">Official Website:</strong>
                    <a
                      href={COMPANY_DETAILS.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D9A441] hover:text-[#F57C00] hover:underline font-mono text-sm font-bold"
                    >
                      www.{COMPANY_DETAILS.domain}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#2B3035] space-y-2.5">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-[6px] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Corporate WhatsApp ({COMPANY_DETAILS.phonePrimary})</span>
                </a>

                <a
                  href={solarWhatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#F57C00] hover:bg-[#E06D00] text-white font-bold rounded-[6px] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>AD IMPERIUM SOLARIS WhatsApp ({COMPANY_DETAILS.solarPhone})</span>
                </a>

                <div className="pt-2">
                  <span className="text-[10px] font-bold text-[#B9C0C5] uppercase tracking-widest block mb-2">
                    Official Corporate Media Channels:
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <a
                      href={COMPANY_DETAILS.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#2B3035] hover:bg-[#0077b5] text-slate-200 hover:text-white rounded-[6px] border border-slate-700 transition-colors flex flex-col items-center justify-center gap-1 font-semibold"
                    >
                      <span className="text-[11px]">LinkedIn</span>
                    </a>

                    <a
                      href={COMPANY_DETAILS.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#2B3035] hover:bg-[#C8102E] text-slate-200 hover:text-white rounded-[6px] border border-slate-700 transition-colors flex flex-col items-center justify-center gap-1 font-semibold"
                    >
                      <span className="text-[11px]">YouTube</span>
                    </a>

                    <a
                      href={COMPANY_DETAILS.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#2B3035] hover:bg-black text-slate-200 hover:text-white rounded-[6px] border border-slate-700 transition-colors flex flex-col items-center justify-center gap-1 font-semibold"
                    >
                      <span className="text-[11px]">X (Twitter)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Location Card */}
            <div className="bg-white rounded-[10px] p-6 shadow-sm border border-[#E5E7E9] space-y-3">
              <h4 className="text-sm font-bold text-[#171A1D] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#C8102E]" />
                Kampala Engineering Hub Location
              </h4>
              <div className="bg-[#F3F5F6] h-44 rounded-[8px] flex flex-col items-center justify-center p-4 text-center border border-[#E5E7E9] space-y-2">
                <MapPin className="w-8 h-8 text-[#C8102E]" />
                <span className="text-xs font-bold text-[#171A1D]">
                  {COMPANY_DETAILS.address}
                </span>
                <span className="text-[11px] text-[#4B535A]">
                  Mengo Hill Road, Kampala, Uganda • Serving Institutions Nationwide & Across East Africa
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white p-8 rounded-[10px] shadow-sm border border-[#E5E7E9]">
            {submitted ? (
              <div className="p-8 text-center space-y-5">
                <div className="w-16 h-16 bg-[#F3F5F6] text-[#2E7D32] rounded-full flex items-center justify-center mx-auto border border-[#E5E7E9]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#171A1D]">
                  {isSolarInquiry ? 'AD IMPERIUM SOLARIS Inquiry Received' : 'Inquiry Transmitted Successfully'}
                </h3>
                
                {isSolarInquiry ? (
                  <div className="space-y-3 max-w-lg mx-auto">
                    <p className="text-[#4B535A] text-sm leading-relaxed font-normal">
                      Thank you, <strong className="text-[#C8102E]">{formData.name}</strong>. Your inquiry for <strong className="text-[#171A1D]">{formData.organization || 'your organization'}</strong> ({formData.sector}) has been registered and routed to Genivert Systems Limited’s <strong className="text-[#F57C00]">AD IMPERIUM SOLARIS</strong> engineering desk:
                    </p>
                    <div className="p-3.5 bg-[#F3F5F6] rounded-[6px] border border-[#E5E7E9] text-xs text-[#171A1D] space-y-1 text-left">
                      <div className="font-bold text-[#F57C00]">Dispatched to Engineering Desk:</div>
                      <div className="font-mono text-xs">Primary: <span className="text-[#C8102E] font-bold">{COMPANY_DETAILS.solarEmail}</span></div>
                      <div className="font-mono text-xs text-[#4B535A]">Corporate CC: {COMPANY_DETAILS.email}</div>
                    </div>
                    <p className="text-xs text-[#4B535A]">
                      Our commercial solar specialists will evaluate your power parameters and reply to <strong className="text-[#171A1D]">{formData.email}</strong>.
                    </p>
                  </div>
                ) : (
                  <p className="text-[#4B535A] text-sm max-w-md mx-auto font-normal">
                    Thank you, <strong className="text-[#C8102E]">{formData.name}</strong>. Your message has been received by Genivert Systems engineering desk in Kampala at <strong className="text-[#171A1D]">{COMPANY_DETAILS.email}</strong>. We will respond to <strong className="text-[#C8102E]">{formData.email}</strong> shortly.
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                  {isSolarInquiry && (
                    <>
                      <a
                        href={solarMailto}
                        className="btn-solar text-xs uppercase tracking-wider py-3 px-5 rounded-[6px] flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open Pre-filled Email (solar@)</span>
                      </a>
                      <a
                        href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}?text=${encodeURIComponent(
                          `Hello AD IMPERIUM SOLARIS Team, I submitted an inquiry for ${formData.organization || formData.name} (${formData.sector}) — ${formData.subject}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3 px-5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-[6px] transition-all flex items-center gap-2 text-xs uppercase tracking-wider"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>WhatsApp {COMPANY_DETAILS.solarPhone}</span>
                      </a>
                    </>
                  )}
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary text-xs uppercase tracking-wider py-3 px-5 rounded-[6px] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-[#E5E7E9] pb-3">
                  <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest block">
                    Institutional Contact Form
                  </span>
                  <h3 className="text-xl font-bold text-[#171A1D]">
                    Submit a Request for Quotation or Assessment
                  </h3>
                </div>

                {isSolarInquiry && (
                  <div className="p-3 bg-[#F57C00]/10 border border-[#F57C00]/30 rounded-[6px] flex items-center justify-between text-xs text-[#171A1D]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F57C00] animate-pulse"></span>
                      <span><strong>AD IMPERIUM SOLARIS Routing:</strong> Inquiries sent to <span className="font-mono font-bold text-[#C8102E]">{COMPANY_DETAILS.solarEmail}</span> & <span className="font-mono">{COMPANY_DETAILS.email}</span></span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eng. Robert Musoke"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                      Organization / Institution *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Uganda Martyrs Hospital"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. robert@hospital.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+256 700 000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                    Subject / Engineering Area
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  >
                    <option value="Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS">Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS</option>
                    <option value="Request Quotation & Site Assessment">Request Quotation & On-Site Engineering Audit</option>
                    <option value="AD IMPERIUM SOLARIS — Bamutakudde Community Lighting Partnership">AD IMPERIUM SOLARIS — Bamutakudde Community Lighting Partnership</option>
                    <option value="AD IMPERIUM Hybrid Solar Proposal">AD IMPERIUM SOLARIS — Hybrid Solar & Battery System</option>
                    <option value="Generator Supply & ATS Panel">Heavy Generator Systems & ATS</option>
                    <option value="Critical UPS & Power Quality">Medical / Data Center UPS Systems</option>
                    <option value="Solar Water Pumping & Heating">Solar Water Heating / Borehole Pumping</option>
                    <option value="Voltage Regulator & PFC">Industrial Voltage Regulation & PFC</option>
                  </select>
                </div>

                {isSolarInquiry && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                        Sector (Five Pillars)
                      </label>
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#F57C00]"
                      >
                        <option value="Village — Community Solar & Rural Infrastructure">Pillar 01: Village (Community Solar &amp; Street Lighting)</option>
                        <option value="Education — Schools & Learning Institutions">Pillar 02: Education (Schools &amp; Learning Institutions)</option>
                        <option value="Hospitality — Hotels & Tourism">Pillar 03: Hospitality (Hotels &amp; Tourism)</option>
                        <option value="Petroleum — Fuel Stations">Pillar 04: Petroleum (Fuel Stations)</option>
                        <option value="Industrial — Commercial & Industrial Optimisation">Pillar 05: Industrial (Commercial &amp; Industrial)</option>
                        <option value="Healthcare / Institutional / Other">Healthcare / Institutional / Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                        Site Location
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kampala, Entebbe, Wakiso"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#F57C00]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                    Assessment Requirements / Site Scope *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Share details about your organisation, existing electrical infrastructure, critical loads, generator capacity, or solar assessment requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] shadow-sm transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Genivert Engineers</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
