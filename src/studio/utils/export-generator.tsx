import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { toBlob } from 'html-to-image';
import { Frame } from '@/store/frames.store';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { FrameCard } from '../components/FrameCard';

// Define export sizes
interface ExportSize {
  id: string;
  name: string;
  width: number;
  height: number;
  category: 'ios' | 'android';
}

const scaleFrame = (frame: Frame, width: number, height: number): Frame => {
  // Logic to scale frame properties if needed
  // Since FrameCard handles responsive scaling via width/height props, 
  // we just pass the frame data as is.
  return frame;
};

export const generateExport = async (frames: Frame[], sizes: any[], projectName: string) => {
  const zip = new JSZip();
  
  // Create a hidden container for rendering
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '-10000px';
  // visibility: hidden causes html-to-image to skip rendering in some cases
  // Instead, we just place it far off-screen
  document.body.appendChild(container);

  try {
    for (const size of sizes) {
      const folderName = size.category === 'ios' ? 'ios' : 'android';
      const subFolder = size.name.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      const folder = zip.folder(folderName)?.folder(subFolder);

      if (!folder) continue;

      for (let i = 0; i < frames.length; i++) {
        const frame = frames[i];
        
        // Create a wrapper for this specific export
        const wrapper = document.createElement('div');
        wrapper.style.width = `${size.width}px`;
        wrapper.style.height = `${size.height}px`;
        container.appendChild(wrapper);

        // Render FrameCard into wrapper
        const root = createRoot(wrapper);
        
        await new Promise<void>((resolve) => {
          root.render(
            <FrameCard
              index={i}
              isSelected={false}
              text={frame.text}
              deviceType={frame.deviceType} // Preserve user choice
              screenshot={frame.screenshot}
              scale={1} // Reset scale for export
              rotation={0} // Reset rotation for export
              x={0}
              y={0}
              frameColor={frame.frameColor}
              backgroundColor={frame.backgroundColor}
              textStyle={frame.textStyle}
              textTransform={{ 
                rotation: frame.textRotation || 0, 
                scale: frame.textScale || 1 
              }}
              textPosition={frame.textPosition}
              devicePosition={frame.devicePosition}
              subtitle={frame.subtitle}
              subtitleStyle={frame.subtitleStyle}
              badge={frame.badge}
              onSelect={() => {}}
              width={size.width} // Force export width
              height={size.height} // Force export height
            />
          );
          // Wait for render
          // Wait for render - ensure fonts and images are loaded
          // Increased to 1000ms to be safe for remote images
          setTimeout(resolve, 1000);
        });

        // Capture
        const blob = await toBlob(wrapper, {
          width: size.width,
          height: size.height,
          pixelRatio: 1, // 1:1 since we are rendering at target resolution
        });

        if (blob) {
          folder.file(`${i + 1}.png`, blob);
        }

        // Cleanup this frame
        root.unmount();
        container.removeChild(wrapper);
      }
    }

    // Generate zip
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `${projectName || 'screenshots'}-export.zip`);

  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  } finally {
    document.body.removeChild(container);
  }
};
