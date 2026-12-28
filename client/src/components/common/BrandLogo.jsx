import React, { useId } from 'react';

/**
 * Bespoke Heritage360 Emblem combining:
 * - Ethiopian Tibeb tri-color heritage ribbon (Green, Gold, Terracotta)
 * - 360° orbital discovery ring with cardinal points
 * - Lalibela-inspired monolithic cruciform & Aksumite crown core
 */
export default function BrandLogo({ size = 40, style = {}, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `h360-bg-${uid}`;
  const goldId = `h360-gold-${uid}`;
  const tibebId = `h360-tibeb-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-label="Heritage360 Logo"
      className={className}
      style={{
        display: 'block',
        flexShrink: 0,
        filter: 'drop-shadow(0 4px 12px rgba(245, 158, 11, 0.35))',
        ...style,
      }}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e2433" />
          <stop offset="100%" stopColor="#090b10" />
        </linearGradient>
        <linearGradient id={goldId} x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={tibebId} x1="10" y1="8" x2="54" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>

      {/* Medallion Frame */}
      <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} stroke={`url(#${goldId})`} strokeWidth="2.5" />

      {/* Ethiopian Tibeb Heritage Ribbon */}
      <path d="M14 9.5 H50" stroke={`url(#${tibebId})`} strokeWidth="2.5" strokeLinecap="round" opacity="0.95" />

      {/* 360° Orbital Ring & Cardinal Points */}
      <circle cx="32" cy="33" r="19" stroke={`url(#${goldId})`} strokeWidth="1.6" strokeDasharray="3.2 2.4" opacity="0.72" />
      <circle cx="32" cy="14" r="1.8" fill="#34d399" />
      <circle cx="51" cy="33" r="1.8" fill="#f59e0b" />
      <circle cx="32" cy="52" r="1.8" fill="#ef4444" />
      <circle cx="13" cy="33" r="1.8" fill="#f59e0b" />

      {/* Lalibela Cruciform & Aksumite Crown Core */}
      <path
        d="M32 17 L35.5 22.5 H39 V26.5 H45 V29.5 L49.5 33 L45 36.5 V39.5 H39 V43.5 H35.5 L32 49 L28.5 43.5 H25 V39.5 H19 V36.5 L14.5 33 L19 29.5 V26.5 H25 V22.5 H28.5 Z"
        fill={`url(#${goldId})`}
      />
      <path
        d="M32 23.5 L34.5 27.5 H38.5 V30.5 L42.5 33 L38.5 35.5 V38.5 H34.5 L32 42.5 L29.5 38.5 H25.5 V35.5 L21.5 33 L25.5 30.5 V27.5 H29.5 Z"
        fill="#0d0f14"
      />
      <path d="M32 27.5 L37.5 33 L32 38.5 L26.5 33 Z" fill={`url(#${goldId})`} />
      <circle cx="32" cy="33" r="2.1" fill="#0d0f14" />
    </svg>
  );
}
