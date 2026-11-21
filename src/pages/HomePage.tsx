import React, { useState, useEffect } from 'react';
import {
  Zap,
  Sun,
  ShieldCheck,
  Building,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Award,
  ChevronRight,
  Clock,
  TrendingUp,
  Cpu,
  FileText,
  Activity,
  Droplets,
  ServerCog
} from 'lucide-react';
import { PageRoute, SolarAssessmentInput, AssessmentResult } from '../types';
import {
  COMPANY_DETAILS,
  ENGINEERING_SERVICES,
  INDUSTRIES_SERVED,
  PROJECTS_PORTFOLIO,
  CLIENT_TESTIMONIALS
} from '../data/companyData';
import { SolarReadinessAssessment } from '../components/SolarReadinessAssessment';
import { SolarReadinessFramework } from '../components/SolarReadinessFramework';
import { SolarisFivePillars } from '../components/SolarisFivePillars';
import { SolarisLogo } from '../components/SolarisLogo';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: (sector?: string) => void;
  onOpenAuditWithData: (input: SolarAssessmentInput, result: AssessmentResult) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onRequestAssessment,
  onOpenAuditWithData
}) => {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  const heroSlides = [
    {
      title: "Engineering Reliable Power, Smart Connectivity & Sustainable Energy Solutions",
      subtitle: "Genivert Systems Ltd designs, delivers and supports intelligent power, connectivity, and sustainable engineering solutions for institutions, businesses, industries, and communities across Uganda and East Africa.",
      image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1920&q=80",
      badge: "Premium • Trusted • Technical Engineering"
    },
    {
      title: "Zero Downtime Critical Power & Smart Microgrid Engineering",
      subtitle: "Protecting hospital ICUs, university computer labs, bank data centers, and manufacturing plants with online UPS systems and industrial hybrid solar storage.",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80",
      badge: "Critical Power & UPS Engineering"
    },
    {
      title: "AD IMPERIUM SOLARIS — Five Pillars. One Engineering Vision.",
      subtitle: "Genivert Systems Limited's flagship solar energy programme advancing solar solutions across Village, Education, Hospitality, Petroleum, and Industrial sectors. Start with a Solar Readiness Assessment.",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80",
      badge: "Flagship Solar Energy Programme"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-16 pb-12 bg-white text-[#171A1D]">
      {/* 22. HERO SECTION DESIGN (Charcoal #171A1D, Red/Orange Accents, Precision CTAs) */}
      <section className="relative bg-[#171A1D] text-white min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-[#2B3035] bg-engineering-grid-dark">
        {/* Subtle Brand Energy Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#C8102E]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-[#F57C00]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Background Slide Images with Overlay */}
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeHeroIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-[10000ms]"
            />
            {/* Subtle red/orange gradient overlay as required by #22 */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#171A1D] via-[#171A1D]/90 to-[#171A1D]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D] via-transparent to-[#171A1D]/40" />
          </div>
        ))}

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-[#2B3035]/90 border border-slate-700 text-[#F3F5F6] px-3.5 py-1.5 rounded-[4px] text-xs font-bold uppercase tracking-widest backdrop-blur shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span>{heroSlides[activeHeroIndex].badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.12] tracking-tight">
              {heroSlides[activeHeroIndex].title}
            </h1>

            {/* Subheadline */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
              {heroSlides[activeHeroIndex].subtitle}
            </p>

            {/* CTA Action Buttons (Genivert Red Primary #C8102E, Solar Orange #F57C00, White Outline) */}
            <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onRequestAssessment()}
                className="btn-primary text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#D9A441]" />
                <span>Request Assessment</span>
              </button>

              <button
                onClick={() => onNavigate('solaris')}
                className="btn-solar text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <Sun className="w-4 h-4" />
                <span>AD IMPERIUM SOLARIS</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="btn-dark-bg text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#C8102E]" />
                <span>Contact Engineers</span>
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="pt-6 flex items-center gap-2">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveHeroIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeHeroIndex ? 'w-8 bg-[#C8102E]' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Genivert Signature Accent Line at base of hero */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </section>

      {/* INSTITUTIONAL TRUST & TARGET SECTORS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 md:p-8 rounded-[10px] shadow-sm border border-[#E5E7E9]">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest block mb-1">
              Institutional Engineering Partner • Uganda & East Africa
            </span>
            <h2 className="text-xl font-bold text-[#171A1D]">
              Trusted by Decision-Makers Across Key Institutional Sectors
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {[
              { label: "Universities & Schools", icon: "GraduationCap" },
              { label: "Hotels & Safari Lodges", icon: "Hotel" },
              { label: "Hospitals & Healthcare", icon: "HeartPulse" },
              { label: "Banks & Data Centers", icon: "Building2" },
              { label: "Religious Institutions", icon: "Church" },
              { label: "Industrial & Factories", icon: "Factory" },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => onNavigate('industries')}
                className="p-4 bg-[#F3F5F6] rounded-[8px] border border-[#E5E7E9] hover:border-[#C8102E] transition-all cursor-pointer group hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-white text-[#C8102E] rounded-[6px] flex items-center justify-center mx-auto mb-2 group-hover:scale-110 group-hover:text-[#F57C00] transition-all shadow-xs border border-[#E5E7E9]">
                  <Building className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-[#171A1D] block">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND POSITIONING & EXECUTIVE PROFILE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#C8102E]/10 text-[#C8102E] px-3 py-1 rounded-[4px] text-xs font-bold uppercase tracking-wider border border-[#C8102E]/20">
              <ShieldCheck className="w-4 h-4 text-[#C8102E]" />
              Engineering Authority & Standards
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171A1D] leading-tight">
              An Institutional Infrastructure Partner — Not Simply an Equipment Reseller
            </h2>

            <p className="text-[#171A1D] text-sm sm:text-base font-semibold italic">
              &ldquo;{COMPANY_DETAILS.positioningStatement}&rdquo;
            </p>

            <p className="text-[#4B535A] text-sm sm:text-base leading-relaxed font-normal">
              <strong>GENIVERT SYSTEMS LIMITED</strong> is the engineering company delivering intelligent power solutions and infrastructure services—electrical distribution, critical UPS infrastructure, heavy generator systems, and smart energy management across Uganda.
            </p>

            <p className="text-[#4B535A] text-sm sm:text-base leading-relaxed font-normal">
              Through our flagship solar energy programme, <strong>AD IMPERIUM SOLARIS</strong>, we advance structured commercial solar, hybrid inverter, and community solar solutions across five strategic sectors—always beginning with a formal Solar Readiness Assessment.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {COMPANY_DETAILS.stats.map((stat, idx) => (
                <div key={idx} className="bg-[#F3F5F6] p-4 rounded-[8px] border border-[#E5E7E9]">
                  <span className="text-2xl sm:text-3xl font-black text-[#C8102E] block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="btn-secondary text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>Read Full Engineering Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[10px] overflow-hidden shadow-lg border border-[#E5E7E9] group">
              <img
                src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80"
                alt="Genivert Systems Engineers at work"
                className="w-full h-[450px] object-cover group-hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D] via-[#171A1D]/30 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                <span className="text-xs font-bold text-[#F57C00] uppercase tracking-widest">
                  Engineering Standards & Compliance
                </span>
                <h3 className="text-xl font-bold">ERA Class A Licensed Electrical Contractors</h3>
                <p className="text-xs text-slate-300">
                  Executing high-voltage sub-stations, switchgear distribution, synchronized generators, online UPS systems, and institutional hybrid solar plants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 23. CORE ENGINEERING SOLUTIONS (White Background, 1px #E5E7E9, 10px Radius, Red Icon) */}
      <section className="bg-[#F3F5F6] py-16 border-y border-[#E5E7E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
                <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">
                  Comprehensive Capabilities
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
                Integrated Electrical & Critical Power Solutions
              </h2>
            </div>
            <button
              onClick={() => onNavigate('solutions')}
              className="btn-secondary text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>View All 6 Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGINEERING_SERVICES.map((service) => (
              <div
                key={service.id}
                className="engineering-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#171A1D]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-350"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#C8102E] text-white text-[10px] font-bold uppercase tracking-wider rounded-[4px]">
                      {service.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs text-[#4B535A] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <ul className="space-y-1.5 pt-2">
                      {service.features.slice(0, 3).map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5 group-hover:text-[#F57C00] transition-colors" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-[#E5E7E9] mt-4">
                  <button
                    onClick={() => onNavigate('solutions')}
                    className="w-full py-2.5 text-xs font-semibold text-[#171A1D] bg-[#F3F5F6] hover:bg-[#C8102E] hover:text-white rounded-[6px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Technical Specifications</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 34. FLAGSHIP PROGRAMME: THE FIVE PILLARS OF AD IMPERIUM SOLARIS */}
      <SolarisFivePillars
        variant="home"
        onNavigate={onNavigate}
        onRequestSRA={onRequestAssessment}
      />

      {/* THE SOLAR READINESS ASSESSMENT (SRA) ENTRY FRAMEWORK */}
      <SolarReadinessFramework
        onRequestSRA={onRequestAssessment}
        onNavigate={onNavigate}
      />

      {/* SOLAR READINESS ASSESSMENT INTERACTIVE ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SolarReadinessAssessment
          onRequestAudit={(input, result) => onOpenAuditWithData(input, result)}
        />
      </section>

      {/* FEATURED PROJECTS PORTFOLIO PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">
                Proven Track Record
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
              Featured Institutional Case Studies in East Africa
            </h2>
          </div>

          <button
            onClick={() => onNavigate('projects')}
            className="btn-secondary text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>Explore All Projects & Specifications</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS_PORTFOLIO.filter(p => p.featured).map((proj) => (
            <article
              key={proj.id}
              className="engineering-card overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#171A1D]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-350"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#171A1D]/90 text-[#D9A441] text-[10px] font-bold rounded-[4px] border border-slate-700">
                    {proj.capacity}
                  </span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#C8102E] text-white text-[10px] font-bold uppercase rounded-[4px]">
                    {proj.clientCategory}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="text-xs text-slate-500 font-medium">
                    {proj.location} • Year: {proj.year}
                  </div>

                  <h3 className="text-base font-bold text-[#171A1D] group-hover:text-[#C8102E] transition-colors line-clamp-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#4B535A] leading-relaxed line-clamp-3">
                    {proj.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#E5E7E9] mt-4 space-y-3">
                <div className="bg-[#F3F5F6] p-3 rounded-[6px] border border-[#E5E7E9] text-xs text-slate-700 font-medium">
                  <strong className="text-[#C8102E]">Impact:</strong> {proj.results[0]}
                </div>

                <button
                  onClick={() => onNavigate('projects')}
                  className="w-full btn-secondary text-xs uppercase tracking-wider py-2.5 cursor-pointer justify-center"
                >
                  <span>View Project Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 33. HSQE EXCELLENCE BANNER (Charcoal, White, Red, small gold accents) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-10 border border-[#2B3035] shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          {/* Accent Line */}
          <div className="absolute top-0 left-0 right-0 genivert-signature-line" />

          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C8102E]" />
              HEALTH, SAFETY, QUALITY & ENVIRONMENTAL EXCELLENCE (HSQE)
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Zero Compromise on High-Voltage Safety and Engineering Rigor
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Every Genivert Systems project strictly enforces Job Safety Analysis (JSA), Permit-To-Work (PTW) protocols, certified PPE, and ISO 9001 / 45001 quality management procedures.
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2 bg-[#2B3035] px-3 py-1.5 rounded-[6px] border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#C8102E]" />
                <span>ERA Class A Certified Contractors</span>
              </div>
              <div className="flex items-center gap-2 bg-[#2B3035] px-3 py-1.5 rounded-[6px] border border-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#D9A441]" />
                <span>ISO 45001 Safety Management</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              onClick={() => onNavigate('hsqe')}
              className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-[6px] cursor-pointer"
            >
              <span>Explore HSQE Framework</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest block">
            Client Endorsements
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A1D]">
            What Institutional Leaders Say About Genivert Systems
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-[10px] shadow-sm border border-[#E5E7E9] flex flex-col justify-between space-y-4 hover:border-[#C8102E] transition-colors"
            >
              <p className="text-xs text-[#4B535A] italic leading-relaxed">
                "{t.quote}"
              </p>

              <div className="pt-3 border-t border-[#E5E7E9]">
                <h4 className="text-sm font-bold text-[#171A1D]">{t.author}</h4>
                <p className="text-xs text-[#C8102E] font-medium">{t.title}</p>
                <p className="text-[11px] text-slate-500">{t.organization}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
