import React from 'react';

interface PortalLogoProps {
  variant?: 'full' | 'compact' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  darkBg?: boolean;
  className?: string;
}

export const PortalLogo: React.FC<PortalLogoProps> = ({
  variant = 'full',
  size = 'md',
  darkBg = true,
  className = ''
}) => {
  // Dimension tokens
  const sizeMap = {
    sm: {
      iconSize: 'w-7 h-7',
      svgDim: 28,
      titleText: 'text-xs',
      subText: 'text-[9px]',
      badgeText: 'text-[8px]',
      gap: 'gap-2'
    },
    md: {
      iconSize: 'w-9 h-9',
      svgDim: 36,
      titleText: 'text-sm font-extrabold',
      subText: 'text-[11px] font-medium',
      badgeText: 'text-[9px]',
      gap: 'gap-2.5'
    },
    lg: {
      iconSize: 'w-12 h-12',
      svgDim: 48,
      titleText: 'text-lg font-black',
      subText: 'text-xs font-semibold',
      badgeText: 'text-[10px]',
      gap: 'gap-3'
    },
    xl: {
      iconSize: 'w-16 h-16',
      svgDim: 64,
      titleText: 'text-2xl font-black',
      subText: 'text-sm font-bold',
      badgeText: 'text-xs',
      gap: 'gap-3.5'
    }
  };

  const currentSize = sizeMap[size];

  // Modern, institutional vector emblem:
  // Combines geometric forest pine/chinar leaf crown + open statutory parchment document + community arch base
  const LogoIcon = () => (
    <div className={`relative shrink-0 ${currentSize.iconSize} rounded-xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 p-0.5 shadow-md shadow-emerald-950/40 flex items-center justify-center`}>
      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden relative">
        {/* Subtle radial inner glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-400/10 pointer-events-none" />
        
        <svg
          viewBox="0 0 100 100"
          className="w-[82%] h-[82%] drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Protective Hexagonal / Arch Boundary */}
          <path
            d="M50 8L86 26V68L50 92L14 68V26L50 8Z"
            stroke="url(#emblemBorderGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Central Stylized Forest Tree & Canopy (Forest Rights Motif) */}
          <path
            d="M50 20L62 38H56L66 54H57L68 70H32L43 54H34L44 38H38L50 20Z"
            fill="url(#treeGrad)"
          />

          {/* Central Trunk / Document Spine */}
          <path
            d="M48 70V80H52V70H48Z"
            fill="#34D399"
          />

          {/* Statutory Document Lines on Left & Right Wings */}
          <line x1="28" y1="36" x2="34" y2="36" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <line x1="26" y1="44" x2="33" y2="44" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <line x1="66" y1="36" x2="72" y2="36" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <line x1="67" y1="44" x2="74" y2="44" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />

          {/* Community Base Arc */}
          <path
            d="M26 78C33 84 41 87 50 87C59 87 67 84 74 78"
            stroke="url(#communityArcGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Central Core Star / Jewel */}
          <circle cx="50" cy="20" r="3" fill="#FBBF24" />

          {/* Gradients */}
          <defs>
            <linearGradient id="emblemBorderGrad" x1="14" y1="8" x2="86" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="0.5" stopColor="#059669" />
              <stop offset="1" stopColor="#0F766E" />
            </linearGradient>
            <linearGradient id="treeGrad" x1="50" y1="20" x2="50" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="0.6" stopColor="#10B981" />
              <stop offset="1" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="communityArcGrad" x1="26" y1="78" x2="74" y2="78" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="0.5" stopColor="#34D399" />
              <stop offset="1" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );

  if (variant === 'icon-only') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <LogoIcon />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center ${currentSize.gap} ${className}`}>
        <LogoIcon />
        <div className="flex flex-col leading-none">
          <span className={`${currentSize.titleText} ${darkBg ? 'text-white' : 'text-slate-900'} tracking-wider uppercase`}>
            FRA
          </span>
          <span className={`${currentSize.subText} text-emerald-400 font-bold uppercase tracking-tight`}>
            Portal
          </span>
        </div>
      </div>
    );
  }

  // Full Logo Variant
  return (
    <div className={`inline-flex items-center ${currentSize.gap} ${className}`}>
      <LogoIcon />
      <div className="flex flex-col text-left leading-tight">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`${currentSize.titleText} ${darkBg ? 'text-white' : 'text-slate-900'} tracking-tight uppercase`}>
            FRA OFFICIAL FORM PORTAL
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`${currentSize.subText} text-emerald-400 font-semibold uppercase tracking-wider`}>
            Forest Rights Act, 2006
          </span>
        </div>
      </div>
    </div>
  );
};
