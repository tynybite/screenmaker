'use client';

import React from 'react';
import { FrameCard } from './FrameCard';
import { FrameToolbar } from './FrameToolbar';
import { MAX_FRAMES, Frame, ViewMode } from '@/store/frames.store';
import { DEVICES } from '@/studio/config/devices';

interface EditorCanvasProps {
  frames: Frame[];
  activeFrameIndex: number;
  onSelectFrame: (index: number, context: 'text' | 'device' | 'background' | 'uploads') => void;
  onAddFrame: (afterIndex: number) => void;
  onDuplicateFrame: (index: number) => void;
  onDeleteFrame: (index: number) => void;
  onMoveFrame: (from: number, to: number) => void;
  zoom: number;
  activePanel: string;
  isStorePreview?: boolean;
  viewMode: ViewMode;
}

export const EditorCanvas = ({
  frames,
  activeFrameIndex,
  onSelectFrame,
  onAddFrame,
  onDuplicateFrame,
  onDeleteFrame,
  onMoveFrame,
  zoom,
  activePanel,
  isStorePreview,
  viewMode,
}: EditorCanvasProps) => {
  return (
    <div 
      className="flex-1 overflow-x-auto overflow-y-hidden relative"
      style={{ backgroundColor: '#e5e5e5' }}
    >
      {/* Store Preview Overlay - Background */}
      {isStorePreview && (
          <div className="fixed inset-0 bg-[#f5f5f7] z-10 pointer-events-none">
              {/* Fake App Store Header */}
              <div className="h-16 border-b border-gray-200 flex items-center justify-between px-8 bg-white/80 backdrop-blur">
                  <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg shadow-sm"></div>
                      <div>
                          <h1 className="text-sm font-semibold text-gray-900 leading-tight">ScreenMaker</h1>
                          <p className="text-[10px] text-gray-500 leading-tight">Developer Tools • 5.0 ★</p>
                      </div>
                  </div>
                   <div className="flex items-center gap-3">
                     <div className="text-blue-500 text-sm font-medium">More</div>
                     <button className="px-5 py-1.5 bg-blue-500 text-white rounded-full text-xs font-bold uppercase tracking-wide hover:bg-blue-600 transition-colors">
                       Open
                     </button>
                   </div>
              </div>
          </div>
      )}

      <div 
        className={`h-full flex items-center gap-6 px-32 py-20 transition-transform duration-200 ease-out origin-center ${isStorePreview ? 'z-20 relative' : ''}`}
        style={{ 
          minWidth: 'max-content',
          transform: `scale(${zoom})`,
        }}
      >
        {frames.map((frame, index) => (
          <div key={frame.id} className="relative group">
            {/* Floating Toolbar (visible on hover) - Hidden in Store Preview */}
            {!isStorePreview && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                <FrameToolbar
                    onAddFrame={() => onAddFrame(index)}
                    onDuplicate={() => onDuplicateFrame(index)}
                    onDelete={() => onDeleteFrame(index)}
                    onMoveLeft={() => onMoveFrame(index, index - 1)}
                    onMoveRight={() => onMoveFrame(index, index + 1)}
                    canMoveLeft={index > 0}
                    canMoveRight={index < frames.length - 1}
                    canDelete={frames.length > 1}
                    canAddFrame={frames.length < MAX_FRAMES}
                />
                </div>
            )}

            {/* Frame Card */}
            <FrameCard
              index={index}
              isSelected={!isStorePreview && activeFrameIndex === index}
              text={frame.text}
              // Override device type based on view mode
              deviceType={viewMode === 'phone' ? frame.deviceType : viewMode}
              screenshot={frame.screenshot}
              scale={frame.scale}
              rotation={frame.rotation}
              frameColor={frame.frameColor} // Pass color
              backgroundColor={frame.backgroundColor} // Pass background color
              textStyle={frame.textStyle}
              textTransform={{ rotation: frame.textRotation || 0, scale: frame.textScale || 1 }}
              // Pass missing layout & content props
              textPosition={frame.textPosition}
              devicePosition={frame.devicePosition}
              subtitle={frame.subtitle}
              subtitleStyle={frame.subtitleStyle}
              badge={frame.badge}
              onSelect={(context) => onSelectFrame(index, context)}
              activeContext={activePanel}
            />
          </div>
        ))}

        {/* Add Frame Button (always visible at end unless Store Preview) */}
        {!isStorePreview && (
            <button
            onClick={() => onAddFrame(frames.length - 1)}
            className="
                flex-shrink-0 w-16 h-32 rounded-xl
                border-2 border-dashed border-gray-400
                flex items-center justify-center
                text-gray-400 hover:text-gray-600 hover:border-gray-500
                transition-colors duration-200 cursor-pointer
                ${frames.length >= MAX_FRAMES ? 'opacity-50 cursor-not-allowed hidden' : ''}
            "
            title={frames.length >= MAX_FRAMES ? 'Max frames reached' : 'Add new frame'}
            disabled={frames.length >= MAX_FRAMES}
            >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            </button>
        )}
      </div>
    </div>
  );
};
