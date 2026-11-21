import React, { useState } from 'react';
import {
  Zap,
  ServerCog,
  ShieldCheck,
  Activity,
  Network,
  Cpu,
  CheckCircle2,
  Building,
  ArrowRight,
  FileText,
  SlidersHorizontal
} from 'lucide-react';
import { ENGINEERING_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';

interface SolutionsPageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onNavigate,
  onRequestAssessment
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'electrical', label: 'Electrical Engineering' },
    { id: 'generators', label: 'Generator Systems' },
    { id: 'ups', label: 'UPS & Critical Power' },
    { id: 'smart-energy', label: 'Smart Energy & PFC' },
    { id: 'ict', label: 'Data & Network' },
    { id: 'voltage', label: 'Voltage Stabilisation' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? ENGINEERING_SERVICES
    : ENGINEERING_SERVICES.filter(s => s.category === selectedCategory);

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* HEADER BANNER */}
      <section className="relative bg-[#171A1D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2B3035] px-3.5 py-1.5 rounded-[4px] text-xs font-bold text-[#F57C00] uppercase tracking-widest border border-slate-700">
            <Zap className="w-3.5 h-3.5 text-[#F57C00]" />
            Core Engineering Division
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Engineering Solutions & Infrastructure
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            Turnkey power infrastructure design, installation, testing, commissioning, and 24/7 maintenance for East African institutional clients.
          </p>
        </div>

        {/* Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* FILTER BUTTONS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F3F5F6] p-3 sm:p-4 rounded-[8px] border border-[#E5E7E9] flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#4B535A] uppercase tracking-wider flex items-center gap-1.5 mr-2">
            <SlidersHorizontal className="w-4 h-4 text-[#C8102E]" />
            Filter Solutions:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-[6px] text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#C8102E] text-white shadow-sm'
                  : 'bg-white text-[#171A1D] border border-[#E5E7E9] hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* DETAILED SERVICES LIST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {filteredServices.map((service, index) => (
          <div
            key={service.id}
            id={service.id}
            className={`bg-white rounded-[10px] shadow-sm border border-[#E5E7E9] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 lg:p-8 hover:border-[#C8102E]/40 transition-colors ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-[#C8102E]/10 text-[#C8102E] text-xs font-bold uppercase tracking-widest rounded-[4px] border border-[#C8102E]/20">
                  {service.category}
                </span>
                <span className="text-xs text-[#4B535A] font-semibold">• Class A Licensed</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                {service.title}
              </h2>

              <p className="text-[#4B535A] text-sm sm:text-base leading-relaxed font-normal">
                {service.fullDesc}
              </p>

              {/* Features List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                  Key Capabilities & Scope:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.features.map((feat, fidx) => (
                    <div key={fidx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications */}
              {service.specs && (
                <div className="bg-[#F3F5F6] p-4 rounded-[8px] border border-[#E5E7E9] space-y-1.5">
                  <span className="text-[11px] font-bold uppercase text-[#F57C00] tracking-wider block">
                    Technical Specifications & Standards
                  </span>
                  <ul className="text-xs text-slate-700 space-y-1">
                    {service.specs.map((s, sidx) => (
                      <li key={sidx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#C8102E] rounded-full shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Applications */}
              <div>
                <span className="text-xs text-[#4B535A] font-semibold block mb-1">Target Facilities:</span>
                <div className="flex flex-wrap gap-1.5">
                  {service.applications.map((app, aidx) => (
                    <span key={aidx} className="px-2.5 py-1 bg-[#F3F5F6] text-slate-700 text-xs font-medium rounded-[4px] border border-[#E5E7E9]">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={onRequestAssessment}
                  className="btn-primary text-xs uppercase tracking-wider py-3 px-5 rounded-[6px] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Zap className="w-4 h-4" />
                  <span>Request Engineering Quote</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[8px] overflow-hidden shadow-md border border-[#E5E7E9] h-[360px] group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold text-[#F57C00] uppercase tracking-widest block">
                    Genivert Systems Field Service
                  </span>
                  <span className="text-sm font-bold block">{service.title}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 text-center space-y-6 border border-[#2B3035] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white max-w-2xl mx-auto">
            Need a Customized Electrical Design or Technical Single-Line Diagram?
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto font-normal">
            Our Kampala engineering desk provides technical specifications, load calculations, and ERA-certified single line diagrams for new site developments or facility upgrades.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={onRequestAssessment}
              className="btn-primary text-xs uppercase tracking-wider py-4 px-8 rounded-[6px] shadow-lg transition-all cursor-pointer"
            >
              Request Engineering Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
