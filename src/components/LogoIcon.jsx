import React from 'react';

export default function LogoIcon({ size = 32, theme = 'dark' }) {
  const grad1Id = `logo-grad-1-${theme}`;
  const grad2Id = `logo-grad-2-${theme}`;
  
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 64 64" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      style={{ flexShrink: 0 }}
    >
      {/* Outer hexagon */}
      <path
        d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
        stroke={theme === 'light' ? "rgba(0, 168, 89, 0.4)" : "rgba(0, 230, 118, 0.3)"}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Leaf 1 */}
      <path
        d="M32 36C32 28.268 38.268 22 46 22V36H32Z"
        fill={`url(#${grad1Id})`}
      />
      {/* Leaf 2 */}
      <path
        d="M32 36C32 28.268 25.732 22 18 22V36H32Z"
        fill={`url(#${grad2Id})`}
      />
      {/* Center stem */}
      <line
        x1="32"
        y1="36"
        x2="32"
        y2="50"
        stroke={theme === 'light' ? "#00a859" : "#00e676"}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={grad1Id} x1="32" y1="22" x2="46" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor={theme === 'light' ? "#00a859" : "#00e676"} />
          <stop offset="1" stopColor={theme === 'light' ? "#006633" : "#00a859"} />
        </linearGradient>
        <linearGradient id={grad2Id} x1="32" y1="22" x2="18" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor={theme === 'light' ? "#69f0ae" : "#80f7bf"} />
          <stop offset="1" stopColor={theme === 'light' ? "#00e676" : "#00e676"} />
        </linearGradient>
      </defs>
    </svg>
  );
}
