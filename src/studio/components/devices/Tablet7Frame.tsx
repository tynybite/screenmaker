import React from 'react';

export interface TabletFrameProps {
  width: number;
  height: number;
  screenshot?: string;
  className?: string;
  style?: React.CSSProperties;
  orientation?: 'portrait' | 'landscape';
}

export const Tablet7Frame = ({
  width,
  height,
  screenshot,
  className,
  style,
  orientation = 'portrait',
}: TabletFrameProps) => {
  // Reference dimensions for 7-inch tablet (Exact Play Console Spec: 1200x1920)
  const REF_WIDTH = 1200; 
  const REF_HEIGHT = 1920; 

  const bezelWidth = 60; // Proportional bezel
  const cornerRadius = 60; // Proportional radius
  
  // Design constants
  const outerRadius = cornerRadius + bezelWidth;
  const innerRadius = cornerRadius;
  
  const innerWidth = REF_WIDTH - (bezelWidth * 2);
  const innerHeight = REF_HEIGHT - (bezelWidth * 2);
  
  const uniqueId = React.useId().replace(/:/g, '');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${REF_WIDTH} ${REF_HEIGHT}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <clipPath id={`screen_mask_${uniqueId}`}>
          <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} rx={innerRadius} />
        </clipPath>
      </defs>

      {/* Frame Body */}
      <rect 
        x={0} 
        y={0} 
        width={REF_WIDTH} 
        height={REF_HEIGHT} 
        rx={outerRadius} 
        fill="#2a2a2a"
        className="transition-colors duration-300"
      />
      
      {/* Inner Bezel */}
      <rect 
        x={bezelWidth - 2} 
        y={bezelWidth - 2} 
        width={innerWidth + 4} 
        height={innerHeight + 4} 
        rx={innerRadius + 1} 
        stroke="#1a1a1a"
        strokeWidth={2}
        fill="transparent"
      />

      {/* Screen Area */}
      <g clipPath={`url(#screen_mask_${uniqueId})`}>
        {/* Background */}
        <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} fill="#FFFFFF" />
        
        {/* Screenshot */}
        {screenshot ? (
          <image
            href={screenshot}
            x={bezelWidth}
            y={bezelWidth}
            width={innerWidth}
            height={innerHeight}
            preserveAspectRatio="xMidYMid slice"
          />
        ) : (
          /* Placeholder */
         <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} fill="#F3F4F6" />
        )}
      </g>
      
      {/* Front Camera (Simple dot for tablet) */}
       <circle 
        cx={orientation === 'portrait' ? REF_WIDTH / 2 : bezelWidth / 2} 
        cy={orientation === 'portrait' ? bezelWidth / 2 : REF_HEIGHT / 2} 
        r={3} 
        fill="#1a1a1a" 
      />

    </svg>
  );
};
