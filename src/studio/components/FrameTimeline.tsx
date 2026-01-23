'use client';

import React from 'react';
import { ChevronDown, Eye, EyeOff, Minus, Plus } from 'lucide-react';

interface FrameTimelineProps {
  totalFrames: number;
  activeFrameIndex: number;
  dimensions: { width: number; height: number };
  zoom: number;
  onSelectFrame: (index: number) => void;
  onSetZoom: (zoom: number) => void;
}

export const FrameTimeline = ({
  totalFrames,
  activeFrameIndex,
  dimensions,
  zoom,
  onSelectFrame,
  onSetZoom,
}: FrameTimelineProps) => {
  return (
    <div className="h-14 bg-[#fafafa] border-t border-gray-200 flex items-center justify-between px-4">
      {/* Left: Panel controls */}
      <div className="flex items-center gap-2">
        <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100 transition-colors">
          <Eye className="w-4 h-4 text-gray-500" />
        </button>
        <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100 transition-colors">
          <EyeOff className="w-4 h-4 text-gray-500" />
        </button>
        <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100 transition-colors">
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Center: Frame indicators */}
      <div className="flex items-center gap-8">
        {Array.from({ length: totalFrames }).map((_, index) => (
          <button
            key={index}
            onClick={() => onSelectFrame(index)}
            className="flex flex-col items-center gap-1 group"
          >
            {/* Frame number */}
            <span className={`
              text-xs font-medium transition-colors
              ${activeFrameIndex === index ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}
            `}>
              #{index + 1}
            </span>
            {/* Dimensions */}
            <span className="text-[10px] text-gray-400">
              {dimensions.width}px × {dimensions.height}px
            </span>
          </button>
        ))}
      </div>

      {/* Right: Zoom Controls */}
      <div className="flex items-center gap-1">
        <button 
          onClick={() => onSetZoom(Math.max(0.1, zoom - 0.1))}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4 text-gray-500" />
        </button>
        <button 
          onClick={() => onSetZoom(1)}
          className="px-2 py-1 rounded hover:bg-gray-100 transition-colors text-sm font-medium text-gray-500 min-w-[3rem]"
          title="Reset Zoom"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button 
          onClick={() => onSetZoom(Math.min(3, zoom + 0.1))}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
          title="Zoom In"
        >
          <Plus className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </div>
  );
};
