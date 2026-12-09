import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Sun,
  ShieldCheck,
  Zap,
  ArrowRight,
  FileText
} from 'lucide-react';
import { GenivertLogo } from './GenivertLogo';
import { SolarisLogo } from './SolarisLogo';
import { PageRoute } from '../types';
import { COMPANY_DETAILS } from '../data/companyData';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onRequestAssessment: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  onRequestAssessment
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);

  const projectRoutes: PageRoute[] = [
    'current-contracts',
    'institutional-experience',
    'projects',
    'engineering-capabilities',
    'project-detail',
    'projects-admin'
  ];

  const projectsSubMenu: { route: PageRoute; label: string; desc: string }[] = [
    {
      route: 'current-contracts',
      label: 'Current Contracts',
      desc: 'Active & verification-pending institutional contracts'
    },
    {
      route: 'institutional-experience',
      label: 'Selected Institutional Experience',
      desc: 'Hospital & clinical track record by engineering discipline'
    },
    {
      route: 'projects',
      label: 'Completed Projects',
      desc: 'Solar hybrid, UPS & infrastructure case studies'
    },
    {
      route: 'engineering-capabilities',
      label: 'Engineering Capabilities',
      desc: 'Biomedical, HVAC, cold-chain, generator & laundry scope'
    }
  ];

  const navLinks: { route: PageRoute; label: string; highlight?: boolean; hasDropdown?: boolean }[] = [
    { route: 'home', label: 'Home' },
    { route: 'about', label: 'About Us' },
    { route: 'solutions', label: 'Engineering Solutions' },
    { route: 'solaris', label: 'AD IMPERIUM SOLARIS', highlight: true },
    { route: 'industries', label: 'Industries Served' },
    { route: 'projects', label: 'Projects', hasDropdown: true },
    { route: 'hsqe', label: 'HSQE' },
    { route: 'resources', label: 'Resources' },
    { route: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
    setMobileProjectsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm border-b border-[#E5E7E9]">
      {/* Top Corporate Engineering Bar */}
      <div className="bg-[#171A1D] text-[#F3F5F6] text-xs border-b border-[#2B3035] py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
              <span className="hidden sm:inline">Plot 679 Block 1-4 Mengo Hill, Kampala, Uganda</span>
              <span className="sm:hidden">Kampala, UG</span>
            </span>

            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="flex items-center gap-1.5 text-slate-300 hover:text-[#F57C00] transition-colors font-mono"
            >
              <Mail className="w-3.5 h-3.5 text-[#F57C00] shrink-0" />
              <span>{COMPANY_DETAILS.email}</span>
            </a>

            <a
              href={`tel:${COMPANY_DETAILS.phonePrimary}`}
              className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
              <span>{COMPANY_DETAILS.phonePrimary}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('solaris')}
              className="flex items-center gap-1.5 px-2.5 py-0.5 bg-[#F57C00]/15 hover:bg-[#F57C00]/30 text-[#F57C00] hover:text-white rounded border border-[#F57C00]/40 font-semibold text-[11px] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sun className="w-3.5 h-3.5 text-[#F57C00]" />
              <span>AD IMPERIUM SOLARIS</span>
            </button>

            <span className="hidden lg:inline text-slate-600">|</span>

            <span className="hidden lg:flex items-center gap-1 text-[11px] text-slate-400 whitespace-nowrap shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>ERA Class A Certified</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Clean White Background, Charcoal Text, Red Active & CTA) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div onClick={() => handleNavClick('home')} className="shrink-0">
          <GenivertLogo variant="dark" className="h-10 w-10" />
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive =
              activeRoute === item.route ||
              (item.route === 'solaris' && activeRoute === 'bamutakudde') ||
              (item.route === 'projects' && projectRoutes.includes(activeRoute));

            if (item.highlight) {
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-[6px] font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#F57C00] text-white shadow-sm'
                      : 'bg-[#F57C00]/10 hover:bg-[#F57C00] hover:text-white text-[#D96800] border border-[#F57C00]/30'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            }

            if (item.hasDropdown) {
              return (
                <div
                  key={item.route}
                  className="relative"
                  onMouseEnter={() => setProjectsDropdownOpen(true)}
                  onMouseLeave={() => setProjectsDropdownOpen(false)}
                >
                  <button
                    onClick={() => setProjectsDropdownOpen((prev) => !prev)}
                    aria-expanded={projectsDropdownOpen}
                    className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded-[4px] flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#C8102E] font-bold bg-[#C8102E]/5 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-[#C8102E]'
                        : 'text-[#171A1D] hover:text-[#C8102E] hover:bg-[#F3F5F6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        projectsDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {projectsDropdownOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                      <div className="bg-white rounded-[8px] border border-[#E5E7E9] shadow-xl p-2 space-y-1">
                        {projectsSubMenu.map((sub) => {
                          const subActive = activeRoute === sub.route;
                          return (
                            <button
                              key={sub.route}
                              onClick={() => handleNavClick(sub.route)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-[6px] transition-colors cursor-pointer block ${
                                subActive
                                  ? 'bg-[#C8102E]/10 text-[#C8102E]'
                                  : 'hover:bg-[#F3F5F6] text-[#171A1D]'
                              }`}
                            >
                              <div className="text-xs font-bold flex items-center justify-between">
                                <span>{sub.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#F57C00]" />
                              </div>
                              <div className="text-[11px] text-[#4B535A] mt-0.5 leading-snug">
                                {sub.desc}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded-[4px] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#C8102E] font-bold bg-[#C8102E]/5 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-[#C8102E]'
                    : 'text-[#171A1D] hover:text-[#C8102E] hover:bg-[#F3F5F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Button (Primary Brand Red, 6px radius) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onRequestAssessment}
            className="bg-[#C8102E] hover:bg-[#A80D26] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-[6px] shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4 text-[#D9A441]" />
            <span>Request Assessment</span>
          </button>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={onRequestAssessment}
            className="sm:hidden px-3 py-1.5 bg-[#C8102E] text-white font-bold text-[11px] rounded-[6px] flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Zap className="w-3.5 h-3.5 text-[#D9A441]" />
            <span>Audit</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#171A1D] hover:text-[#C8102E] bg-[#F3F5F6] rounded-[6px] cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Genivert Signature Accent Line (Thin visual ribbon: Red -> Orange -> Gold) */}
      <div className="genivert-signature-line w-full" />

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-[#E5E7E9] px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-lg max-h-[82vh] overflow-y-auto">
          <div className="p-3 bg-[#F3F5F6] rounded-[6px] mb-3 border border-[#E5E7E9] flex items-center justify-between">
            <SolarisLogo size="sm" variant="dark" />
            <span className="text-[10px] text-[#F57C00] font-bold bg-[#F57C00]/10 px-2 py-0.5 rounded border border-[#F57C00]/30 uppercase">
              Solar Programme
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (item.route === 'projects' && projectRoutes.includes(activeRoute));

              if (item.highlight) {
                return (
                  <button
                    key={item.route}
                    onClick={() => handleNavClick(item.route)}
                    className="w-full text-left px-4 py-3 rounded-[6px] font-bold text-sm bg-[#F57C00] text-white flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Sun className="w-4 h-4" />
                      {item.label}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                );
              }

              if (item.hasDropdown) {
                return (
                  <div key={item.route} className="rounded-[6px] border border-[#E5E7E9] overflow-hidden">
                    <button
                      onClick={() => setMobileProjectsOpen((prev) => !prev)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#C8102E] text-white font-bold'
                          : 'text-[#171A1D] hover:bg-[#F3F5F6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileProjectsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {(mobileProjectsOpen || isActive) && (
                      <div className="bg-[#F3F5F6] p-1.5 space-y-1 border-t border-[#E5E7E9]">
                        {projectsSubMenu.map((sub) => (
                          <button
                            key={sub.route}
                            onClick={() => handleNavClick(sub.route)}
                            className={`w-full text-left px-3 py-2 rounded-[4px] text-xs font-semibold transition-colors ${
                              activeRoute === sub.route
                                ? 'bg-white text-[#C8102E] shadow-sm'
                                : 'text-[#171A1D] hover:bg-white'
                            }`}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-4 py-2.5 rounded-[6px] text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#C8102E] text-white font-bold'
                      : 'text-[#171A1D] hover:bg-[#F3F5F6] hover:text-[#C8102E]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E5E7E9] space-y-2">
            <button
              onClick={() => {
                onRequestAssessment();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-[#C8102E] hover:bg-[#A80D26] text-white font-bold py-3 rounded-[6px] flex items-center justify-center gap-2 text-sm shadow-sm"
            >
              <Zap className="w-4 h-4 text-[#D9A441]" />
              <span>Request Energy Assessment</span>
            </button>

            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="w-full bg-[#171A1D] hover:bg-[#2B3035] text-[#F3F5F6] font-medium py-2.5 rounded-[6px] flex items-center justify-center gap-2 text-xs border border-[#2B3035]"
            >
              <Mail className="w-4 h-4 text-[#F57C00]" />
              <span>{COMPANY_DETAILS.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
