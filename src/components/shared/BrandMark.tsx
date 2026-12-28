import React from 'react';

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  subtitle?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  showWordmark = true,
  subtitle,
}) => (
  <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      viewBox="0 0 40 40"
      className="w-8 h-8 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cmeBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7967FF" />
          <stop offset="100%" stopColor="#53D8E8" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="#101521" />
      <polygon
        points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5"
        fill="none"
        stroke="url(#cmeBrandGrad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle
        cx="20"
        cy="20"
        r="6"
        fill="none"
        stroke="#53D8E8"
        strokeWidth="1.5"
        strokeDasharray="2.2 2"
      />
      <circle cx="20" cy="7" r="2.1" fill="#7967FF" />
      <circle cx="31" cy="26.5" r="2.1" fill="#53D8E8" />
      <circle cx="9" cy="26.5" r="2.1" fill="#7967FF" />
    </svg>
    {showWordmark && (
      <div className="leading-none">
        <span className="font-display font-bold text-[15px] tracking-tight text-midnight dark:text-surface block">
          Chemistry Made Easy
        </span>
        {subtitle && (
          <span className="text-[10px] font-medium text-slatec tracking-wide uppercase block mt-0.5">
            {subtitle}
          </span>
        )}
      </div>
    )}
  </div>
);
