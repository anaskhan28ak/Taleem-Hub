import React from 'react';

interface RibbonEmblemProps {
  className?: string;
  size?: number;
}

export const RibbonEmblem: React.FC<RibbonEmblemProps> = ({ className = '', size = 48 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-md ${className}`}
    >
      <defs>
        {/* Yellow Stripe */}
        <linearGradient id="ribbonYellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        {/* Coral Pink Stripe */}
        <linearGradient id="ribbonPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        {/* Peach Coral Stripe */}
        <linearGradient id="ribbonCoral" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        {/* Lavender Violet Stripe */}
        <linearGradient id="ribbonViolet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        {/* Small Dot */}
        <linearGradient id="ribbonDot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
      </defs>

      {/* Floating Dot on Left */}
      <circle cx="16" cy="38" r="5" fill="url(#ribbonDot)" />

      {/* Yellow Outer Diagonal Loop */}
      <path
        d="M26 48 L46 68 C48 70 52 70 54 68 L78 44 C84 38 84 28 78 22 C72 16 62 16 56 22 L42 36"
        stroke="url(#ribbonYellow)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />

      {/* Coral Middle Diagonal Band */}
      <path
        d="M32 54 L48 70 C50 72 54 72 56 70 L72 54"
        stroke="url(#ribbonPink)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Violet Right Chevron Loop */}
      <path
        d="M48 30 L64 46 C70 52 70 60 64 66 C58 72 50 72 44 66 L34 56"
        stroke="url(#ribbonViolet)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
