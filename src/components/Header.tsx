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
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  const navLinks: { route: PageRoute; label: string; highlight?: boolean }[] = [
    { route: 'home', label: 'Home' },
    { route: 'about', label: 'About Us' },
    { route: 'solutions', label: 'Engineering Solutions' },
    { route: 'solaris', label: 'AD IMPERIUM SOLARIS', highlight: true },
    { route: 'industries', label: 'Industries Served' },
    { route: 'projects', label: 'Projects' },
    { route: 'hsqe', label: 'HSQE' },
    { route: 'resources', label: 'Resources' },
    { route: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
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
              className="flex items-center gap-1.5 px-2.5 py-0.5 bg-[#F57C00]/15 hover:bg-[#F57C00]/30 text-[#F57C00] hover:text-white rounded border border-[#F57C00]/40 font-semibold text-[11px] transition-all cursor-pointer"
            >
              <Sun className="w-3.5 h-3.5 text-[#F57C00]" />
              <span>AD IMPERIUM SOLARIS</span>
            </button>

            <span className="hidden lg:inline text-slate-600">|</span>

            <span className="hidden lg:flex items-center gap-1 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>ERA Class A Certified</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Clean White Background, Charcoal Text, Red Active & CTA) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <div onClick={() => handleNavClick('home')} className="shrink-0">
          <GenivertLogo variant="dark" className="h-10 w-10" />
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="hidden xl:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((item) => {
            const isActive =
              activeRoute === item.route ||
              (item.route === 'solaris' && activeRoute === 'bamutakudde');

            if (item.highlight) {
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-[6px] font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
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

            return (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded-[4px] ${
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
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onRequestAssessment}
            className="bg-[#C8102E] hover:bg-[#A80D26] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-[6px] shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
          >
            <Zap className="w-4 h-4 text-[#D9A441]" />
            <span>Request Assessment</span>
          </button>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={onRequestAssessment}
            className="sm:hidden px-3 py-1.5 bg-[#C8102E] text-white font-bold text-[11px] rounded-[6px] flex items-center gap-1"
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
        <div className="xl:hidden bg-white border-b border-[#E5E7E9] px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-lg">
          <div className="p-3 bg-[#F3F5F6] rounded-[6px] mb-3 border border-[#E5E7E9] flex items-center justify-between">
            <SolarisLogo size="sm" variant="dark" />
            <span className="text-[10px] text-[#F57C00] font-bold bg-[#F57C00]/10 px-2 py-0.5 rounded border border-[#F57C00]/30 uppercase">
              Solar Programme
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => {
              const isActive = activeRoute === item.route;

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
