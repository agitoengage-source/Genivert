import React, { useState } from 'react';
import {
  Sun,
  GraduationCap,
  Hotel,
  Fuel,
  Factory,
  ArrowRight,
  CheckCircle2,
  Zap,
  Wrench
} from 'lucide-react';
import { SOLARIS_PILLARS, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute, SolarisPillar } from '../types';

interface SolarisFivePillarsProps {
  variant?: 'home' | 'page';
  onNavigate: (route: PageRoute) => void;
  onRequestSRA: (sector?: string) => void;
}

const getPillarIcon = (id: SolarisPillar['id']) => {
  switch (id) {
    case 'village':
      return Sun;
    case 'education':
      return GraduationCap;
    case 'hospitality':
      return Hotel;
    case 'petroleum':
      return Fuel;
    case 'industrial':
      return Factory;
  }
};

export const SolarisFivePillars: React.FC<SolarisFivePillarsProps> = ({
  variant = 'home',
  onNavigate,
  onRequestSRA
}) => {
  const [activePillarId, setActivePillarId] = useState<SolarisPillar['id']>('village');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const activePillar =
    SOLARIS_PILLARS.find((p) => p.id === activePillarId) || SOLARIS_PILLARS[0];

  const markFailed = (src: string) => {
    setFailedImgs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section
      id="five-pillars"
      aria-labelledby="five-pillars-heading"
      className={
        variant === 'home'
          ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
          : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
      }
    >
      <div className="bg-[#171A1D] text-white rounded-[10px] p-6 sm:p-10 lg:p-12 border border-[#2B3035] shadow-xl space-y-10 relative overflow-hidden">
        {/* Genivert Tricolor Signature Top Line */}
        <div className="absolute top-0 left-0 right-0 genivert-signature-line-thick" />

        {/* Campaign Header & Corporate Positioning */}
        <div className="space-y-5 border-b border-[#2B3035] pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-[#F57C00]">
                <span>AD IMPERIUM SOLARIS</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-[#D9A441]">FIVE PILLARS. ONE ENGINEERING VISION.</span>
              </div>

              <h2
                id="five-pillars-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight [text-wrap:balance]"
              >
                THE FIVE PILLARS OF AD IMPERIUM SOLARIS
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                <strong className="text-white font-semibold">AD IMPERIUM SOLARIS</strong> is{' '}
                <strong className="text-white font-semibold">Genivert Systems Limited&apos;s</strong> flagship solar energy programme, advancing solar solutions across five strategic market sectors.{' '}
                <span className="text-[#F57C00] font-semibold">Start with a Solar Readiness Assessment.</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestSRA()}
                className="btn-solar text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>REQUEST A SOLAR READINESS ASSESSMENT</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('solutions')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#F57C00] transition-colors cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
                <span>View Genivert&apos;s Full Engineering Services Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Pillar Navigation Strip (Desktop & Mobile) */}
          <div
            role="tablist"
            aria-label="Select AD IMPERIUM SOLARIS strategic pillar"
            className="flex flex-wrap gap-2 pt-2"
          >
            {SOLARIS_PILLARS.map((pillar) => {
              const Icon = getPillarIcon(pillar.id);
              const isSelected = activePillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`px-3.5 py-2 rounded-[6px] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-[#F57C00] text-white border-[#F57C00] shadow-sm'
                      : 'bg-[#2B3035] text-slate-300 border-slate-700 hover:border-[#F57C00] hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{pillar.number}</span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span>{pillar.sectorLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pillar Detailed Spotlight */}
        <div
          role="tabpanel"
          aria-label={activePillar.code}
          className="bg-[#2B3035] rounded-[10px] border border-slate-700 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Image Column */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-[#171A1D] overflow-hidden">
            {!failedImgs[activePillar.image] ? (
              <img
                src={activePillar.image}
                alt={activePillar.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => markFailed(activePillar.image)}
                className={`w-full h-full object-cover ${
                  activePillar.id === 'village' ? 'object-[center_35%]' : 'object-center'
                }`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Sun className="w-10 h-10 text-[#F57C00] mb-2" />
                <span className="text-sm font-bold text-white">{activePillar.code}</span>
                <span className="text-xs text-slate-400 mt-1">{activePillar.title}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="font-bold uppercase tracking-wider text-[#D9A441]">
                {activePillar.code}
              </span>
              <span className="text-slate-300 font-medium">Uganda &amp; East Africa</span>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div
                className="h-0.5 w-16 rounded-full"
                style={{ backgroundColor: activePillar.accentHex }}
              />
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F57C00] block">
                  {activePillar.code}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {activePillar.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activePillar.overview}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D9A441]">
                  Programme Engineering Focus
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activePillar.focusAreas.map((area, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestSRA(activePillar.assessmentSector)}
                className="btn-solar text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>Request Assessment for {activePillar.sectorLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {activePillar.storyRoute && (
                <button
                  type="button"
                  onClick={() => onNavigate(activePillar.storyRoute!)}
                  className="px-4 py-3 bg-[#171A1D] hover:bg-[#171A1D]/80 text-white border border-slate-600 hover:border-[#D9A441] rounded-[6px] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>{activePillar.storyLabel || 'View Project Story'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D9A441]" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* All Five Pillars Grid Overview (Always scannable on Desktop & Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {SOLARIS_PILLARS.map((pillar) => {
            const Icon = getPillarIcon(pillar.id);
            const isSelected = activePillarId === pillar.id;
            return (
              <article
                key={pillar.id}
                className={`rounded-[8px] border transition-all flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? 'bg-[#2B3035] border-[#F57C00]'
                    : 'bg-[#2B3035]/70 border-slate-700/80 hover:border-slate-500'
                }`}
              >
                <div>
                  {/* Pillar Top Color Strip */}
                  <div
                    className="h-1 w-full"
                    style={{ backgroundColor: pillar.accentHex }}
                  />

                  <div
                    onClick={() => setActivePillarId(pillar.id)}
                    className="relative aspect-[4/3] bg-[#171A1D] overflow-hidden cursor-pointer"
                  >
                    {!failedImgs[pillar.image] ? (
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(pillar.image)}
                        className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03] ${
                          pillar.id === 'village' ? 'object-[center_35%]' : 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-[#F57C00]" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/85 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                      <span className="text-[#F57C00] tabular-nums">Pillar {pillar.number}</span>
                      <Icon className="w-3.5 h-3.5 text-[#D9A441]" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5">
                    <h3
                      onClick={() => setActivePillarId(pillar.id)}
                      className="text-sm font-bold text-white leading-snug cursor-pointer hover:text-[#F57C00] transition-colors"
                    >
                      {pillar.title}
                    </h3>

                    <ul className="space-y-1 text-[11px] text-slate-300">
                      {pillar.focusAreas.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#F57C00] mt-0.5 shrink-0" aria-hidden="true">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 pt-2 border-t border-slate-700/70 space-y-2">
                  <button
                    type="button"
                    onClick={() => onRequestSRA(pillar.assessmentSector)}
                    className="w-full py-2 px-3 rounded-[6px] bg-[#171A1D] hover:bg-[#F57C00] text-white border border-slate-700 hover:border-[#F57C00] text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>Start Assessment</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {pillar.storyRoute && (
                    <button
                      type="button"
                      onClick={() => onNavigate(pillar.storyRoute!)}
                      className="w-full text-left text-[11px] font-semibold text-[#D9A441] hover:underline flex items-center justify-between cursor-pointer pt-0.5"
                    >
                      <span>Bamutakudde Story</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Positioning Bar */}
        <div className="bg-[#2B3035] border border-slate-700 rounded-[8px] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-widest text-[#D9A441]">
              {COMPANY_DETAILS.legalName} — {COMPANY_DETAILS.positioningStatement}
            </div>
            <p className="text-xs text-slate-300">
              Every AD IMPERIUM SOLARIS engagement is engineered and delivered by Genivert Systems Limited, starting with a structured Solar Readiness Assessment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {variant === 'home' && (
              <button
                type="button"
                onClick={() => onNavigate('solaris')}
                className="btn-solar text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                <span>Explore AD IMPERIUM SOLARIS</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="px-4 py-3 rounded-[6px] bg-[#171A1D] hover:bg-[#C8102E] text-white border border-slate-600 hover:border-[#C8102E] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Full Engineering Services</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
