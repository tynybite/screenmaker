'use client';

import React from 'react';
import { Frame, TextStyle, TextPosition, DevicePosition, Badge } from '@/store/frames.store';
import { DEVICES } from '@/studio/config/devices';

interface MiniFramePreviewProps {
  frame: Partial<Frame>;
  width?: number;
  height?: number;
}

/**
 * A scaled-down preview of a frame that renders actual content:
 * - Background color
 * - Device with screenshot placeholder
 * - Text at correct position
 * - Rotation/scale applied
 */
export const MiniFramePreview: React.FC<MiniFramePreviewProps> = ({
  frame,
  width = 80,
  height = 160,
}) => {
  const {
    text = 'Add text here',
    deviceType = 'iphone-17-pro',
    backgroundColor = '#d4f5f5',
    frameColor = '#1a1a1a',
    textStyle,
    textPosition = 'top',
    devicePosition = { x: 0.5, y: 0.5 },
    scale = 1,
    rotation = 0,
    badge,
    subtitle,
  } = frame;

  // Get device definition
  const deviceDef = DEVICES[deviceType] || DEVICES['iphone-17-pro'];
  
  // Calculate scaled dimensions
  const deviceWidth = width * 0.55 * Math.min(scale, 1.2);
  const deviceHeight = deviceWidth / deviceDef.aspectRatio;

  // Text styling (scaled down)
  const fontSize = Math.max(6, (textStyle?.fontSize || 20) * 0.18);
  const textColor = textStyle?.color || '#000000';
  
  // Layout calculations
  const isTextBottom = textPosition === 'bottom' || textPosition === 'overlay-bottom';
  const deviceOffsetX = (devicePosition.x - 0.5) * width * 0.3;
  const deviceOffsetY = (devicePosition.y - 0.5) * height * 0.2;

  return (
    <div
      className="relative flex-shrink-0 rounded-[6px] overflow-hidden shadow-lg"
      style={{
        width,
        height,
        backgroundColor,
      }}
    >
      {/* Badge (if present) */}
      {badge && (
        <div
          className={`absolute z-20 text-[5px] font-bold uppercase tracking-wider px-1.5 py-0.5 ${
            badge.position === 'bottom-center'
              ? 'bottom-0 left-0 right-0 text-center py-1'
              : badge.position === 'top-left'
              ? 'top-1 left-1 rounded-sm'
              : 'top-1 right-1 rounded-sm'
          }`}
          style={{
            backgroundColor: badge.backgroundColor || '#047857',
            color: badge.textColor || '#ffffff',
          }}
        >
          {badge.text}
        </div>
      )}

      {/* Content Layout */}
      <div
        className={`h-full w-full flex ${isTextBottom ? 'flex-col-reverse' : 'flex-col'} p-2`}
      >
        {/* Text Area */}
        <div className="flex-shrink-0 text-center px-1 z-10 w-full overflow-hidden">
          <p
            className="leading-tight break-words whitespace-pre-wrap"
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: textStyle?.fontWeight || '700',
              color: textColor,
              fontFamily: textStyle?.fontFamily || 'Inter, sans-serif',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {text || 'Add text here'}
          </p>
          {subtitle && (
            <p
              className="mt-0.5 opacity-70 truncate"
              style={{
                fontSize: `${Math.max(5, fontSize * 0.8)}px`,
                color: textColor,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Device Area */}
        <div
          className="flex-1 flex items-center justify-center relative w-full"
          style={{
            transform: `translate(${deviceOffsetX}px, ${deviceOffsetY}px)`,
          }}
        >
          <div
            style={{
              transform: `rotate(${rotation}deg) scale(${Math.min(scale, 1.1)})`,
              transformOrigin: 'center center',
              // Use contain layout to prevent layout thrashing
              contain: 'layout paint',
            }}
          >
             {/* Actual Device SVG Component */}
             <deviceDef.component
                width={deviceWidth}
                height={deviceHeight}
                frameColor={frameColor}
                // No screenshot for templates, or use placeholder if needed
                className="shadow-md"
             />
          </div>
        </div>
      </div>
    </div>
  );
};
