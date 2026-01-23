'use client';

import React from 'react';
import { ChevronDown, Minus, Plus, Zap, LayoutTemplate, ShoppingBag } from 'lucide-react';

interface FrameTimelineProps {
  totalFrames: number;
  activeFrameIndex: number;
  dimensions: { width: number; height: number };
  zoom: number;
  // Controls
  isStorePreview: boolean;
  isCollapsed: boolean;
  onSelectFrame: (index: number) => void;
  onSetZoom: (zoom: number) => void;
  onToggleStorePreview: () => void;
  onToggleCollapse: () => void;
  onSyncStyles: () => void;
  onAutoLayout: () => void;
}

export const FrameTimeline = ({
  totalFrames,
  activeFrameIndex,
  dimensions,
  zoom,
  isStorePreview,
  isCollapsed,
  onSelectFrame,
  onSetZoom,
  onToggleStorePreview,
  onToggleCollapse,
  onSyncStyles,
  onAutoLayout,
}: FrameTimelineProps) => {
  return (
    <div className={`bg-[#fafafa] border-t border-gray-200 flex items-center justify-between px-4 transition-all duration-300 ${isCollapsed ? 'h-10' : 'h-16'}`}>
      {/* Left: Action + View controls */}
      <div className="flex items-center gap-1">
        {/* Action Tools (Grouped) */}
        <div className="flex items-center gap-0.5 bg-gray-100 p-1 rounded-lg mr-2">
          <button 
            onClick={onSyncStyles}
            className="w-7 h-7 rounded flex items-center justify-center hover:bg-white hover:shadow-sm text-amber-500 transition-all"
            title="Sync Styles to All Frames"
          >
            <Zap className="w-4 h-4 fill-amber-500" />
          </button>
          <button 
            onClick={onAutoLayout}
            className="w-7 h-7 rounded flex items-center justify-center hover:bg-white hover:shadow-sm text-blue-500 transition-all"
            title="Cycle Auto Layout"
          >
            <LayoutTemplate className="w-4 h-4" />
          </button>
        </div>

        {/* View Tools */}
        <button 
          onClick={onToggleStorePreview}
          className={`w-7 h-7 rounded flex items-center justify-center transition-colors ${isStorePreview ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100 text-gray-500'}`}
          title="App Store Preview"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
        
        <div className="w-px h-4 bg-gray-300 mx-1" />

        <button 
          onClick={onToggleCollapse}
          className={`w-7 h-7 rounded flex items-center justify-center hover:bg-gray-100 text-gray-500 transition-all ${isCollapsed ? 'rotate-180' : ''}`}
          title="Collapse Timeline"
        >
          <ChevronDown className="w-4 h-4" />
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
