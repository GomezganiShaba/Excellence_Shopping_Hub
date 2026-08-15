import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'icon' | 'text';
  theme?: 'dark' | 'light';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  theme = 'dark',
  className = '',
  size = 'md',
}) => {
  // Size mappings
  const iconSizes = {
    sm: 'w-7 h-8',
    md: 'w-9 h-10',
    lg: 'w-12 h-14',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const subtitleSizes = {
    sm: 'text-[8.5px] tracking-[0.22em]',
    md: 'text-[10px] tracking-[0.26em]',
    lg: 'text-[11.5px] tracking-[0.28em]',
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* ESH Shield Emblem */}
      {(variant === 'full' || variant === 'icon') && (
        <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
          <svg
            viewBox="0 0 100 120"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Shield Outline */}
            <path
              d="M10 12 C10 12 50 2 90 12 V55 C90 85 50 112 50 112 C50 112 10 85 10 55 Z"
              fill={isDark ? 'url(#shield-grad-dark)' : 'url(#shield-grad-light)'}
              stroke="#f58926"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Inner Shield Inset Line */}
            <path
              d="M18 20 C18 20 50 12 82 20 V53 C82 78 50 100 50 100 C50 100 18 78 18 53 Z"
              stroke="#f58926"
              strokeWidth="2.5"
              strokeOpacity="0.8"
              fill="none"
            />
            {/* ESH Monogram Lettering Inside Shield */}
            <g fill={isDark ? '#FFFFFF' : '#f58926'} fontWeight="900" fontFamily="serif" textAnchor="middle">
              {/* E */}
              <text x="32" y="66" fontSize="36" letterSpacing="-1">E</text>
              {/* S */}
              <text x="50" y="74" fontSize="34" fill="#f58926" stroke={isDark ? '#0f172a' : '#ffffff'} strokeWidth="2">S</text>
              {/* H */}
              <text x="68" y="66" fontSize="36" letterSpacing="-1">H</text>
            </g>

            {/* Gradients */}
            <defs>
              <linearGradient id="shield-grad-dark" x1="0" y1="0" x2="100" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="shield-grad-light" x1="0" y1="0" x2="100" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fff7ed" />
                <stop offset="100%" stopColor="#ffedd5" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {/* Brand Typography Lockup */}
      {(variant === 'full' || variant === 'text') && (
        <div className="flex flex-col min-w-0 text-left">
          {/* Excellence */}
          <span
            className={`font-serif font-black tracking-tight leading-none ${titleSizes[size]} ${
              isDark ? 'text-white' : 'text-[#f58926]'
            }`}
            style={{ fontFamily: "'Georgia', 'Garamond', 'Times New Roman', serif" }}
          >
            Excellence
          </span>
          {/* Shopping Hub */}
          <span
            className={`font-sans font-extrabold uppercase truncate mt-0.5 ${subtitleSizes[size]} ${
              isDark ? 'text-[#f58926]' : 'text-[#f58926]'
            }`}
          >
            S h o p p i n g &nbsp; H u b
          </span>
        </div>
      )}
    </div>
  );
};
