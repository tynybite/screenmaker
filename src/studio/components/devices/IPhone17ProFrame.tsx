'use client';

import React from 'react';

interface IPhone17ProFrameProps {
  width?: number;
  height?: number;
  screenshot?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const IPhone17ProFrame = ({
  width = 445,
  height = 904,
  screenshot,
  className,
  style,
}: IPhone17ProFrameProps) => {
  // SVG Aspect Ratio: 417 / 876 = 0.476
  // We use viewBox to scale automatically
  
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 417 876"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        {/* Device Body Gradient/Effects */}
        <linearGradient id="body_gradient" x1="0" y1="0" x2="417" y2="876" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#32394F" />
          <stop offset="1" stopColor="#1E2330" />
        </linearGradient>
        
        {/* Screen Mask */}
        <clipPath id="screen_mask">
          <rect x="12" y="12" width="393" height="852" rx="55" />
        </clipPath>
      </defs>

      {/* 1. Main Body Shadow/Border */}
      <rect x="0" y="0" width="417" height="876" rx="63" fill="#141620" />

      {/* 2. Device Frame (Bezel) */}
      <rect x="2" y="2" width="413" height="872" rx="60" fill="url(#body_gradient)" stroke="#5E6685" strokeWidth="1.5" />

      {/* 3. Inner Screen Border (Black) */}
      <rect x="8" y="8" width="401" height="860" rx="58" fill="#000000" />

      {/* 4. Screen Content Area */}
      <g clipPath="url(#screen_mask)">
        {/* Background (if transparent screenshot) */}
        <rect x="12" y="12" width="393" height="852" fill="#FFFFFF" />
        
        {/* Screenshot Image */}
        {screenshot ? (
          <image
            href={screenshot}
            x="12"
            y="12"
            width="393"
            height="852"
            preserveAspectRatio="xMidYMid slice"
          />
        ) : (
          /* Placeholder Skeleton */
          <g>
            <rect x="12" y="12" width="393" height="852" fill="#F3F4F6" />
            
            {/* Header Area */}
            <rect x="32" y="86" width="200" height="24" rx="4" fill="#E5E7EB" />
            <rect x="32" y="126" width="140" height="16" rx="4" fill="#E5E7EB" />
            
            {/* Card 1 */}
            <rect x="32" y="176" width="353" height="180" rx="12" fill="#FFFFFF" />
            <rect x="48" y="192" width="60" height="60" rx="8" fill="#E5E7EB" />
            <rect x="124" y="202" width="240" height="16" rx="4" fill="#E5E7EB" />
            <rect x="124" y="228" width="180" height="12" rx="4" fill="#E5E7EB" />
            
            {/* Card 2 */}
            <rect x="32" y="376" width="353" height="180" rx="12" fill="#FFFFFF" />
            <rect x="48" y="392" width="60" height="60" rx="8" fill="#E5E7EB" />
            <rect x="124" y="402" width="240" height="16" rx="4" fill="#E5E7EB" />
            <rect x="124" y="428" width="180" height="12" rx="4" fill="#E5E7EB" />
            
            {/* Card 3 */}
            <rect x="32" y="576" width="353" height="180" rx="12" fill="#FFFFFF" />
            <rect x="48" y="592" width="60" height="60" rx="8" fill="#E5E7EB" />
            <rect x="124" y="602" width="240" height="16" rx="4" fill="#E5E7EB" />
            <rect x="124" y="628" width="180" height="12" rx="4" fill="#E5E7EB" />
          </g>
        )}
      </g>

      {/* 5. Dynamic Island */}
      <rect x="134" y="22" width="149" height="44" rx="22" fill="#000000" />
      {/* Camera/Sensors */}
      <circle cx="236" cy="44" r="6" fill="#1a1a1a" />
      <rect x="146" y="38" width="40" height="12" rx="6" fill="#1a1a1a" />

      {/* 6. Buttons */}
      {/* Volume Up */}
      <path d="M-1 226H1V266H-1V226Z" fill="#32394F" />
      {/* Volume Down */}
      <path d="M-1 286H1V326H-1V286Z" fill="#32394F" />
      {/* Action Button */}
      <path d="M-1 166H1V196H-1V166Z" fill="#32394F" />
      {/* Power Button */}
      <path d="M416 236H418V296H416V236Z" fill="#32394F" />

      {/* 7. Reflection/Gloss (Subtle) */}
      <path d="M12 12C12 12 112 112 208.5 112C305 112 405 12 405 12" stroke="white" strokeOpacity="0.1" strokeWidth="2" fill="none" />
    </svg>
  );
};
