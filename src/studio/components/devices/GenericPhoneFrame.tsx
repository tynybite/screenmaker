import React from 'react';

export interface GenericPhoneFrameProps {
  width: number;
  height: number;
  screenshot?: string;
  className?: string;
  style?: React.CSSProperties;
  
  // Customization
  cornerRadius: number;
  bezelWidth: number;
  frameColor?: string;
  cameraType?: 'dynamic-island' | 'punch-hole' | 'notch' | 'none';
}

export const GenericPhoneFrame = ({
  width,
  height,
  screenshot,
  className,
  style,
  cornerRadius = 40,
  bezelWidth = 4, // Much thinner, user requested thinner bezels
  frameColor = '#32394F',
  cameraType = 'dynamic-island',
}: GenericPhoneFrameProps) => {
  // Use a fixed reference width for the internal coordinate system
  // This ensures that cornerRadius (e.g. 50) and bezelWidth (e.g. 4) mean the same *shape* 
  // regardless of the actual rendered size (width/height props).
  const REF_WIDTH = 450;
  const aspectRatio = width > 0 ? height / width : 2; // Default aspect ratio if width is 0
  const REF_HEIGHT = REF_WIDTH * aspectRatio;

  // Constants based on design
  const outerRadius = cornerRadius + bezelWidth;
  const innerRadius = cornerRadius;
  
  // Calculate inner dimensions based on Reference System
  const innerWidth = REF_WIDTH - (bezelWidth * 2);
  const innerHeight = REF_HEIGHT - (bezelWidth * 2);

  // Dynamic Island / Camera dimensions (relative to REF_WIDTH)
  const isDynamicIsland = cameraType === 'dynamic-island';
  const isPunchHole = cameraType === 'punch-hole';
  
  const cameraWidth = isDynamicIsland ? REF_WIDTH * 0.3 : REF_WIDTH * 0.04;
  const cameraHeight = isDynamicIsland ? REF_HEIGHT * 0.04 : REF_WIDTH * 0.04;
  const cameraY = bezelWidth + (isDynamicIsland ? REF_HEIGHT * 0.015 : REF_HEIGHT * 0.015);
  const cameraX = (REF_WIDTH - cameraWidth) / 2;

  // Generate unique ID for this instance to avoid mask conflicts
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
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="4" stdDeviation="15" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* Main Body (Frame + Bezel) */}
      <rect 
        x={0} 
        y={0} 
        width={REF_WIDTH} 
        height={REF_HEIGHT} 
        rx={outerRadius} 
        fill={frameColor}
        className="transition-colors duration-300"
      />
      
      {/* Inner Screen Border (Black Bezel) */}
      <rect 
        x={bezelWidth - 2} 
        y={bezelWidth - 2} 
        width={innerWidth + 4} 
        height={innerHeight + 4} 
        rx={innerRadius + 1} 
        fill="#000000" 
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
          <g>
            <rect x={bezelWidth} y={bezelWidth} width={innerWidth} height={innerHeight} fill="#F3F4F6" />
            <rect x={bezelWidth + 20} y={bezelWidth + 80} width={innerWidth * 0.6} height={20} rx={4} fill="#E5E7EB" />
            <rect x={bezelWidth + 20} y={bezelWidth + 110} width={innerWidth * 0.4} height={16} rx={4} fill="#E5E7EB" />
            <rect x={bezelWidth + 20} y={bezelWidth + 160} width={innerWidth - 40} height={160} rx={12} fill="#FFFFFF" />
          </g>
        )}
      </g>

      {/* Camera / Dynamic Island */}
      {cameraType !== 'none' && (
        <rect 
          x={cameraX} 
          y={cameraY} 
          width={cameraWidth} 
          height={cameraHeight} 
          rx={cameraHeight / 2} 
          fill="#000000" 
        />
      )}
      
      {/* Gloss Effect */}
      <rect 
        x={0} 
        y={0} 
        width={REF_WIDTH} 
        height={REF_HEIGHT} 
        rx={outerRadius} 
        fill="white" 
        fillOpacity="0.02" 
        style={{ pointerEvents: 'none' }}
      />
    </svg>
  );
};
