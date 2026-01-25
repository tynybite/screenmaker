'use client';

import React from 'react';
import { ChevronDown, Minus, Plus, ShoppingBag, Smartphone, Type } from 'lucide-react';
import { useFramesStore } from '@/store/frames.store';
import { DEVICES } from '@/studio/config/devices';
import { GOOGLE_FONTS } from '@/studio/config/fonts';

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
        {/* Global Properties Controls */}
        <div className="flex items-center gap-2 mr-4 bg-white/50 p-1 rounded-lg border border-gray-100">
          
          {/* Global Device */}
          <div className="relative group">
            <select
              className="appearance-none pl-7 pr-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium text-gray-600 hover:border-blue-400 focus:border-blue-500 focus:outline-none transition-colors cursor-pointer w-32 truncate"
              onChange={(e) => useFramesStore.getState().updateAllFramesDevice(e.target.value)}
              title="Set device for all frames"
              defaultValue=""
            >
              <option value="" disabled selected>Device...</option>
              {Object.values(DEVICES).map(device => (
                <option key={device.id} value={device.id}>{device.name}</option>
              ))}
            </select>
            <Smartphone className="w-3.5 h-3.5 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Global Font */}
          <div className="relative group">
            <select
              className="appearance-none pl-7 pr-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium text-gray-600 hover:border-blue-400 focus:border-blue-500 focus:outline-none transition-colors cursor-pointer w-28 truncate"
              onChange={(e) => {
                const font = e.target.value;
                // Load the font
                const link = document.createElement('link');
                link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;700&display=swap`;
                link.rel = 'stylesheet';
                document.head.appendChild(link);
                // Update store
                useFramesStore.getState().updateAllFramesFont(font);
              }}
              title="Set font for all frames"
              defaultValue=""
            >
              <option value="" disabled selected>Font...</option>
              {GOOGLE_FONTS.map(font => (
                <option key={font} value={font} style={{ fontFamily: font }}>{font}</option>
              ))}
            </select>
            <Type className="w-3.5 h-3.5 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Global Background */}
          <div className="relative group flex items-center">
            <div className="relative overflow-hidden w-6 h-6 rounded border border-gray-200 cursor-pointer hover:border-blue-400 transition-colors shadow-sm">
              <input 
                type="color" 
                className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer p-0 border-0"
                onChange={(e) => useFramesStore.getState().updateAllFramesBackgroundColor(e.target.value)}
                title="Set background color for all frames"
              />
            </div>
          </div>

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
