import React from 'react';
import { Template } from '@/studio/config/templates';
import { MiniFramePreview } from './MiniFramePreview';

interface DynamicTemplateThumbnailProps {
  template: Template;
}

/**
 * Dynamic template thumbnail that shows a horizontal strip of actual frame previews.
 * Each frame is rendered with real content (device, text, background) at mini scale.
 */
export const DynamicTemplateThumbnail: React.FC<DynamicTemplateThumbnailProps> = ({ template }) => {
  const frames = template.frames;
  const frameCount = frames.length;
  
  // Calculate frame dimensions based on count to fit nicely
  // For many frames, make them smaller
  const frameWidth = frameCount <= 3 ? 85 : frameCount <= 5 ? 70 : 60;
  const frameHeight = frameWidth * 2;
  
  // Extract primary color for ambient background
  const primaryBg = frames[0]?.backgroundColor || '#1a1a1a';

  return (
    <div 
      className="relative w-full h-full overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, ${primaryBg}15 0%, transparent 50%),
          linear-gradient(315deg, ${primaryBg}10 0%, transparent 50%),
          #0c0c0c
        `,
      }}
    >
      {/* Subtle ambient glow from template colors */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at center bottom, ${primaryBg}40 0%, transparent 60%)`,
        }}
      />
      
      {/* Horizontal Strip of Frame Previews */}
      <div className="absolute inset-0 flex items-center justify-center gap-2 px-3 py-4">
        {frames.map((frame, idx) => (
          <MiniFramePreview
            key={idx}
            frame={frame}
            width={frameWidth}
            height={frameHeight}
          />
        ))}
      </div>
      
      {/* Fade edges for overflow indication */}
      {frameCount > 4 && (
        <>
          <div 
            className="absolute left-0 top-0 bottom-0 w-4 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #0c0c0c, transparent)' }}
          />
          <div 
            className="absolute right-0 top-0 bottom-0 w-4 pointer-events-none"
            style={{ background: 'linear-gradient(to left, #0c0c0c, transparent)' }}
          />
        </>
      )}
      
      {/* Hover glow effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 100%, ${primaryBg}25 0%, transparent 50%)`,
        }}
      />
    </div>
  );
};
