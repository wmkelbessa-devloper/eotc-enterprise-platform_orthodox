import React from 'react';

interface EotcLogoProps {
  className?: string;
}

export function EotcLogo({ className = 'w-9 h-9' }: EotcLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="Ethiopian Orthodox Tewahedo Church Institutional Emblem"
    >
      <circle cx="32" cy="32" r="30" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
      <path d="M10 44 A25 25 0 0 0 24 55" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 56 A25 25 0 0 0 38 56" stroke="#EAB308" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 55 A25 25 0 0 0 54 44" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="29" y="10" width="6" height="40" rx="1.5" fill="#92400E" />
      <rect x="13" y="26" width="38" height="6" rx="1.5" fill="#92400E" />
      <path d="M26 10 H38 L35 15 H29 Z" fill="#B45309" />
      <path d="M26 50 H38 L35 45 H29 Z" fill="#B45309" />
      <path d="M13 23 V35 L18 32 V26 Z" fill="#B45309" />
      <path d="M51 23 V35 L46 32 V26 Z" fill="#B45309" />
      <polygon points="32,20 41,29 32,38 23,29" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
      <circle cx="32" cy="29" r="3" fill="#B45309" />
    </svg>
  );
}
