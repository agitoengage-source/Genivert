import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, Building, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS, SOLARIS_PILLARS } from '../../data/companyData';
import { SolarAssessmentInput, AssessmentResult } from '../../types';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledInput?: SolarAssessmentInput | null;
  prefilledResult?: AssessmentResult | null;
  prefilledSector?: string;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({
  isOpen,
  onClose,
  prefilledInput,
  prefilledResult,
  prefilledSector
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    institutionName: prefilledInput?.institutionName || '',
    contactName: prefilledInput?.contactPerson || '',
    email: prefilledInput?.email || '',
    phone: prefilledInput?.phone || '',
    location: prefilledInput?.location || 'Kampala, Uganda',
    facilityType: prefilledSector || prefilledInput?.facilityType || SOLARIS_PILLARS[1].assessmentSector,
    serviceInterest: 'Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS',
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        institutionName: prefilledInput?.institutionName || prev.institutionName,
        contactName: prefilledInput?.contactPerson || prev.contactName,
        email: prefilledInput?.email || prev.email,
        phone: prefilledInput?.phone || prev.phone,
        location: prefilledInput?.location || prev.location,
        facilityType: prefilledSector || prefilledInput?.facilityType || prev.facilityType,
        serviceInterest: prefilledSector
          ? 'Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS'
          : prev.serviceInterest
      }));
    }
  }, [isOpen, prefilledSector, prefilledInput]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  const isSolar =
    formData.serviceInterest.includes('Solar') ||
    formData.serviceInterest.includes('AD IMPERIUM') ||
    !!prefilledResult ||
    !!prefilledSector;

  const solarMailto = `mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}&subject=${encodeURIComponent(
    `[Solar Readiness Assessment Request] ${formData.institutionName || 'Organisation'} (${formData.facilityType})`
  )}&body=${encodeURIComponent(
    `Organisation: ${formData.institutionName}\nSector / Pillar: ${formData.facilityType}\nContact Person: ${formData.contactName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nLocation: ${formData.location}\nService: ${formData.serviceInterest}\n\nAssessment Requirements:\n${formData.notes || 'Requesting full Solar Readiness Assessment (SRA) and SRAR.'}${
      prefilledResult
        ? `\n\nPreliminary Estimator Reference:\nRecommended Solar PV: ${prefilledResult.recommendedSolarKW} kWp\nBattery Storage: ${prefilledResult.recommendedBatteryKWh} kWh`
        : ''
    }`
  )}`;

  const whatsappMessage = encodeURIComponent(
    `Hello Genivert Systems Engineering Team,\n\nI would like to request a Solar Readiness Assessment (SRA) for ${formData.institutionName || 'our organisation'}.\n\nSector: ${formData.facilityType}\nLocation: ${formData.location}\nContact: ${formData.contactName}\nPhone: ${formData.phone}\nRequirements: ${formData.notes || formData.serviceInterest}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171A1D]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-[10px] shadow-2xl border border-[#E5E7E9] my-8 overflow-hidden">
        {/* Header Bar */}
        <div className="bg-[#171A1D] p-6 text-white flex items-center justify-between border-b border-[#2B3035] relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <div>
            <div className="text-xs font-bold text-[#F57C00] uppercase tracking-widest mb-1">
              GENIVERT SYSTEMS LIMITED · AD IMPERIUM SOLARIS
            </div>
            <h3 className="text-xl font-bold text-white">Request a Solar Readiness Assessment (SRA)</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-[6px] bg-[#2B3035] hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-[#F3F5F6] rounded-full flex items-center justify-center mx-auto text-[#F57C00] border border-[#E5E7E9]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-2xl font-bold text-[#171A1D]">
                {isSolar ? 'Solar Readiness Assessment Request Received' : 'Engineering Assessment Request Received'}
              </h4>
              {isSolar ? (
                <div className="mt-2 max-w-md mx-auto space-y-2">
                  <p className="text-[#4B535A] text-sm">
                    Thank you. Your Solar Readiness Assessment request for{' '}
                    <strong className="text-[#171A1D]">{formData.facilityType}</strong> has been logged for our{' '}
                    <strong className="text-[#F57C00]">AD IMPERIUM SOLARIS</strong> engineering desk:
                  </p>
                  <div className="p-3 bg-[#F3F5F6] rounded-[6px] border border-[#E5E7E9] text-xs text-[#171A1D] font-mono text-left space-y-1">
                    <div>Primary: <strong className="text-[#C8102E]">{COMPANY_DETAILS.solarEmail}</strong></div>
                    <div className="text-[#4B535A]">Corporate CC: {COMPANY_DETAILS.email}</div>
                  </div>
                  <p className="text-xs text-[#4B535A]">
                    A Genivert Systems engineer will coordinate your site evaluation and Solar Readiness Assessment Report (SRAR) via <strong>{formData.email || formData.phone}</strong>.
                  </p>
                </div>
              ) : (
                <p className="text-[#4B535A] mt-2 max-w-md mx-auto text-sm">
                  Thank you. A Genivert Systems power infrastructure engineer will review your request and contact <strong className="text-[#C8102E]">{formData.email || formData.phone}</strong> shortly.
                </p>
              )}
            </div>

            {prefilledResult && (
              <div className="bg-[#F3F5F6] p-4 rounded-[6px] border border-[#E5E7E9] max-w-md mx-auto text-left text-xs space-y-1 text-slate-700">
                <p><strong>Estimator Reference PV:</strong> {prefilledResult.recommendedSolarKW} kWp</p>
                <p><strong>Storage Sizing Reference:</strong> {prefilledResult.recommendedBatteryKWh} kWh</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {isSolar && (
                <a
                  href={solarMailto}
                  className="w-full sm:w-auto btn-solar text-xs uppercase tracking-wider py-3 px-5 rounded-[6px]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email App (solar@)</span>
                </a>
              )}
              <a
                href={`https://wa.me/${
                  isSolar ? COMPANY_DETAILS.solarWhatsappNumber : COMPANY_DETAILS.whatsappNumber
                }?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-[6px] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                {isSolar
                  ? `WhatsApp Solaris (${COMPANY_DETAILS.solarPhone})`
                  : `WhatsApp (${COMPANY_DETAILS.phonePrimary})`}
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto btn-secondary text-xs uppercase py-3 px-5 rounded-[6px] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
            {prefilledResult && (
              <div className="bg-[#F57C00]/10 border border-[#F57C00]/30 p-3.5 rounded-[6px] text-xs text-[#171A1D] flex items-center justify-between">
                <div>
                  <strong className="font-bold">Estimator Reference Attached:</strong> {prefilledResult.recommendedSolarKW} kWp Solar / {prefilledResult.recommendedBatteryKWh} kWh Storage
                </div>
                <span className="font-bold text-[#F57C00]">{prefilledResult.feasibilityScore}% Score</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Organisation / Facility Name *
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. St. Mary's College / Kampala Fuel Hub"
                    value={formData.institutionName}
                    onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Sector / Strategic Pillar *
                </label>
                <select
                  value={formData.facilityType}
                  onChange={(e) => setFormData({ ...formData, facilityType: e.target.value })}
                  className="w-full px-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                >
                  {SOLARIS_PILLARS.map((pillar) => (
                    <option key={pillar.id} value={pillar.assessmentSector}>
                      {pillar.assessmentSector}
                    </option>
                  ))}
                  <option value="Hospital / Healthcare Facility">Hospital / Healthcare Facility</option>
                  <option value="Commercial Office / Banking">Commercial Office / Banking</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Contact Person &amp; Role *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eng. David / Operations Manager"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Site Location *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kampala, Wakiso, Jinja, Mbarara"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Official Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. info@organisation.co.ug"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                  Telephone / WhatsApp *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+256 700 000000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                Primary Engineering Interest
              </label>
              <select
                value={formData.serviceInterest}
                onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                className="w-full px-3 py-2 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
              >
                <option value="Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS">Solar Readiness Assessment (SRA) — AD IMPERIUM SOLARIS</option>
                <option value="Solar Hybrid & Energy Storage">Hybrid Inverter &amp; Battery Energy Storage Systems</option>
                <option value="Solar Street & Security Lighting">Solar Street &amp; Security Lighting</option>
                <option value="Electrical Engineering & Wiring">Electrical Engineering &amp; Switchgear</option>
                <option value="Generator Supply & Maintenance">Generator Systems &amp; ATS</option>
                <option value="UPS & Critical Power">UPS &amp; Critical Medical/Data Power</option>
                <option value="Solar Water Heating">Solar Water Heating / Borehole Pumping</option>
                <option value="Power Factor & Voltage Protection">Voltage Regulation &amp; Power Factor</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#171A1D] uppercase mb-1">
                Assessment Requirements &amp; Site Conditions
              </label>
              <textarea
                rows={3}
                placeholder="Share details on your existing electrical infrastructure, critical loads (classrooms, dispensers, POS, machinery, lighting), generator capacity, or roof/ground space..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-3 bg-[#F3F5F6] border border-[#E5E7E9] rounded-[6px] text-sm text-[#171A1D] focus:outline-none focus:border-[#C8102E]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-[#4B535A] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#F57C00] shrink-0" />
              <span>
                Delivered by Genivert Systems Limited. {isSolar ? (
                  <>Solar inquiries dispatched to <strong className="text-[#C8102E]">{COMPANY_DETAILS.solarEmail}</strong> &amp; {COMPANY_DETAILS.email}.</>
                ) : (
                  <>Direct enquiry sent to {COMPANY_DETAILS.email}.</>
                )}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full btn-solar text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>REQUEST A SOLAR READINESS ASSESSMENT</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
