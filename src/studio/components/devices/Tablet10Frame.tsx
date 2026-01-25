import React from 'react';

export interface TabletFrameProps {
  width: number;
  height: number;
  screenshot?: string;
  className?: string;
  style?: React.CSSProperties;
  orientation?: 'portrait' | 'landscape';
}

export const Tablet10Frame = ({
  width,
  height,
  screenshot,
  className,
  style,
  orientation = 'portrait',
}: TabletFrameProps) => {
  // Reference dimensions for 10-inch tablet (Exact Play Console Spec: 1800x2560)
  const REF_WIDTH = 1800; 
  const REF_HEIGHT = 2560;

  const bezelWidth = 80;
  const cornerRadius = 80;
  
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
        fill="#202020"
      />
      
       {/* Screen Area */}
      <g clipPath={`url(#screen_mask_${uniqueId})`}>
        <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} fill="#FFFFFF" />
        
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
          <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} fill="#F3F4F6" />
        )}
      </g>

       {/* Camera */}
       <circle 
        cx={orientation === 'portrait' ? REF_WIDTH / 2 : bezelWidth / 2} 
        cy={orientation === 'portrait' ? bezelWidth / 2 : REF_HEIGHT / 2} 
        r={4} 
        fill="#111" 
      />
    </svg>
  );
};
