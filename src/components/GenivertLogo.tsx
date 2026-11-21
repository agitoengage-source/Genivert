import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  variant?: 'light' | 'dark';
}

export const GenivertLogo: React.FC<LogoProps> = ({
  className = "h-10 w-10",
  showText = true,
  textClassName = "text-xl",
  variant = 'dark'
}) => {
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3 group cursor-pointer select-none">
      {/* Genivert Red Gear & G Monogram Emblem */}
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md overflow-visible">
          <defs>
            <linearGradient id="genivertRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="50%" stopColor="#C8102E" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
          </defs>

          {/* Clean Genivert Red Gear (#C8102E) with 10 Precision Industrial Teeth */}
          <g fill="url(#genivertRedGrad)">
            {/* Gear Outer Teeth Ring */}
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, idx) => (
              <path
                key={idx}
                d="M 88 12 L 112 12 L 118 42 L 82 42 Z"
                transform={`rotate(${angle} 100 100)`}
              />
            ))}
            {/* Central Gear Disk */}
            <circle cx="100" cy="100" r="74" />
            
            {/* Pure White Core Circle */}
            <circle cx="100" cy="100" r="50" fill="#FFFFFF" />

            {/* Official G Monogram in Genivert Red */}
            <path
              d="M 124 74
                 A 34 34 0 1 0 126 122
                 L 126 102
                 L 100 102
                 L 100 87
                 L 142 87
                 L 142 126
                 A 46 46 0 1 1 140 60
                 Z"
              fill="#C8102E"
            />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-tight leading-none ${textClassName} ${isLight ? 'text-white' : 'text-[#171A1D]'}`}>
            Genivert Systems
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[10px] font-bold tracking-widest uppercase ${isLight ? 'text-slate-300' : 'text-slate-600'}`}>
              LTD • UGANDA
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" title="Genivert Red - Primary Brand" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#F57C00]" title="Genivert Orange - Energy Accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" title="Genivert Gold - Premium Accent" />
          </div>
        </div>
      )}
    </div>
  );
};

