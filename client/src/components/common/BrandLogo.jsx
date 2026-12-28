import React, { useId } from 'react';

/**
 * Secular Heritage360 Brand Emblem:
 * - Ancient Ethiopian stone monument / archway silhouette rising before a golden sun
 * - Tilted 360° orbital panorama sweep
 * - Ethiopian Highlands curved horizon terraces in Emerald, Gold, and Terracotta
 */
export default function BrandLogo({ size = 40, style = {}, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `h360-bg-${uid}`;
  const goldId = `h360-gold-${uid}`;
  const sunId = `h360-sun-${uid}`;
  const clipId = `h360-clip-${uid}`;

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
        <linearGradient id={bgId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e2638" />
          <stop offset="100%" stopColor="#090b10" />
        </linearGradient>
        <linearGradient id={goldId} x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <radialGradient id={sunId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 25) rotate(90) scale(13)">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="27.5" />
        </clipPath>
      </defs>

      {/* Circular Medallion Frame */}
      <circle cx="32" cy="32" r="29" fill={`url(#${bgId})`} stroke={`url(#${goldId})`} strokeWidth="3" />

      <g clipPath={`url(#${clipId})`}>
        {/* Golden Highland Sun */}
        <circle cx="32" cy="25" r="13" fill={`url(#${sunId})`} />

        {/* Tilted 360° Orbital Panorama Sweep */}
        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="8.5"
          transform="rotate(-18 32 32)"
          stroke={`url(#${goldId})`}
          strokeWidth="1.6"
          strokeDasharray="4 2.5"
          opacity="0.7"
        />

        {/* Monumental Stone Archway / Heritage Tower */}
        <path d="M27.5 41 L29 18.5 C29 15.8 35 15.8 35 18.5 L36.5 41 Z" fill={`url(#${goldId})`} />
        <rect x="29.8" y="23" width="4.4" height="1.5" rx="0.75" fill="#0d0f14" opacity="0.75" />
        <rect x="29.4" y="28.5" width="5.2" height="1.5" rx="0.75" fill="#0d0f14" opacity="0.75" />
        <rect x="29" y="34" width="6" height="1.5" rx="0.75" fill="#0d0f14" opacity="0.75" />
        <rect x="24" y="40.5" width="16" height="3" rx="1" fill={`url(#${goldId})`} />

        {/* Ethiopian Highlands Layered Terraces (Emerald, Gold, Terracotta) */}
        <path d="M3 45 C14 39, 24 44, 34 42 C44 40, 52 42, 61 46 L61 62 L3 62 Z" fill="#047857" />
        <path d="M3 49.5 C16 45, 29 50, 42 47 C51 45, 57 47, 61 50" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M3 53 C18 49, 32 54, 46 51 C54 49, 58 51, 61 53.5 L61 62 L3 62 Z" fill="#b91c1c" />
      </g>
    </svg>
  );
}
