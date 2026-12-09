import React, { useState } from 'react';
import {
  ThermometerSnowflake,
  Wind,
  HeartPulse,
  Microscope,
  Cpu,
  Shirt,
  Sun
} from 'lucide-react';
import { VisualPlateTheme } from '../types';

interface EngineeringVisualPlateProps {
  theme: VisualPlateTheme;
  discipline: string;
  institution: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

const THEME_CONFIG: Record<
  VisualPlateTheme,
  {
    code: string;
    subtitle: string;
    accentHex: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  'cold-chain': {
    code: 'THERMAL COLD-CHAIN',
    subtitle: 'Medical Refrigeration & Temperature Control',
    accentHex: '#D9A441',
    Icon: ThermometerSnowflake
  },
  'hvac-ecu': {
    code: 'CLINICAL & ECU HVAC',
    subtitle: 'Air-Conditioning & Controlled Environment Units',
    accentHex: '#F57C00',
    Icon: Wind
  },
  'biomedical-theatre': {
    code: 'THEATRE SYSTEMS',
    subtitle: 'Surgical & Biomedical Infrastructure Support',
    accentHex: '#C8102E',
    Icon: HeartPulse
  },
  'lab-ophthalmology': {
    code: 'DIAGNOSTIC & OPTICS',
    subtitle: 'Laboratory & Ophthalmology Instrumentation',
    accentHex: '#F57C00',
    Icon: Microscope
  },
  'generator-power': {
    code: 'STANDBY GENERATION',
    subtitle: 'Institutional Genset & ATS Power Continuity',
    accentHex: '#D9A441',
    Icon: Cpu
  },
  'laundry-systems': {
    code: 'ELECTRO-MECHANICAL',
    subtitle: 'Hospital Laundry Plant Preventive Maintenance',
    accentHex: '#C8102E',
    Icon: Shirt
  },
  'solar-microgrid': {
    code: 'SOLAR & ESS',
    subtitle: 'Hybrid Microgrids & Clean Energy Storage',
    accentHex: '#F57C00',
    Icon: Sun
  }
};

export const EngineeringVisualPlate: React.FC<EngineeringVisualPlateProps> = ({
  theme,
  discipline,
  institution,
  imageSrc,
  imageAlt,
  className = ''
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const config = THEME_CONFIG[theme] || THEME_CONFIG['generator-power'];
  const Icon = config.Icon;

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#171A1D] ${className}`}>
        <img
          src={imageSrc}
          alt={imageAlt || `${institution} — ${discipline}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/75 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#171A1D] bg-engineering-grid-dark flex flex-col justify-between p-5 text-white select-none ${className}`}
    >
      {/* Subtle Architectural Schematic Overlay */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${theme}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#FFFFFF" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#grid-${theme})`} />
        <circle cx="320" cy="65" r="58" fill="none" stroke={config.accentHex} strokeWidth="1.2" />
        <circle cx="320" cy="65" r="34" fill="none" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="4 4" />
        <line x1="20" y1="210" x2="380" y2="210" stroke={config.accentHex} strokeWidth="1.2" />
        <line x1="262" y1="65" x2="378" y2="65" stroke="#FFFFFF" strokeWidth="0.7" />
        <line x1="320" y1="7" x2="320" y2="123" stroke="#FFFFFF" strokeWidth="0.7" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-wider text-slate-300 truncate">
          {config.code}
        </span>
        <div
          className="w-9 h-9 rounded-[6px] bg-[#2B3035] border border-slate-700 flex items-center justify-center shrink-0"
          style={{ color: config.accentHex }}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="relative z-10 space-y-1.5 mt-auto">
        <div className="genivert-signature-line w-16" />
        <div className="text-xs font-semibold text-white line-clamp-1">
          {institution}
        </div>
        <div className="text-[11px] text-slate-300 line-clamp-1">
          {config.subtitle}
        </div>
        <div className="text-[10px] text-slate-400">
          Site photography pending client approval
        </div>
      </div>
    </div>
  );
};
