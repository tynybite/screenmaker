import { describe, it, expect } from 'vitest';
import { 
  constrainScreenshotPosition, 
  constrainScreenshotSize, 
  applyTransform 
} from './constraints';
import { IPHONE_17_PRO } from './device.types';

describe('Engine Constraints', () => {
  
  describe('constrainScreenshotPosition', () => {
    // iPhone 17 Pro: width=886, height=1782
    // Screen coords: x=24, y=24, w=838, h=1814
    const device = IPHONE_17_PRO;
    const scale = 1;
    
    // Bounds: x=24, y=24, right=862, bottom=1838

    it('should allow valid position inside bounds', () => {
      const screenshot = { x: 24, y: 24, width: 900, height: 1900 };
      const result = constrainScreenshotPosition(screenshot, device, scale);
      
      expect(result.x).toBe(24);
      expect(result.y).toBe(24);
    });

    it('should snap back if dragged too far right (leaving hole on left)', () => {
      // Screen X start = 24.
      // If we move screenshot to 30, we have a 6px hole on left? 
      // Wait, logic says: 
      // "Don't let left edge go past screen left" -> x > screenLeft ? x = screenLeft
      // Actually: screenshot must COVER screen.
      // So screenshot.x must be <= screenLeft.
      // And screenshot.x + width must be >= screenRight.
      
      const screenshot = { x: 100, y: 24, width: 900, height: 1900 };
      const result = constrainScreenshotPosition(screenshot, device, scale);
      
      // Should snap back to max allowed x (which is screenLeft = 24)
      expect(result.x).toBe(24);
    });

    it('should snap back if dragged too far left (leaving hole on right)', () => {
      // Screenshot right edge must be >= screenRight (862)
      // If x is too small...
      // Width = 838 (exact fit). screenRight = 862.
      // If x = 20, right = 858. Hole on right.
      
      const exactWidth = 838;
      const screenshot = { x: 0, y: 24, width: exactWidth, height: 1814 };
      // x=0 -> right=838. screenRight=862. Gap of 24px.
      // Should snap x to: screenRight - width = 862 - 838 = 24.
      
      const result = constrainScreenshotPosition(screenshot, device, scale);
      expect(result.x).toBe(24);
    });
  });

  describe('constrainScreenshotSize', () => {
    const device = IPHONE_17_PRO;
    const scale = 1;
    const originalAspect = 0.5; // width / height = 1/2
    const screenW = device.screenBounds.width; // 838
    
    it('should prevent shrinking smaller than screen min width', () => {
      // Screen dimensions: 838 x 1814 (Ratio ~0.46)
      // Screenshot Aspect: 0.5 (Wider than screen)
      // To cover screen, Height must match Screen Height (1814)
      // Width = 1814 * 0.5 = 907
      
      const tinySize = { width: 100, height: 200 };
      
      const result = constrainScreenshotSize(tinySize, originalAspect, device, scale);
      
      expect(result.width).toBe(907); // 1814 * 0.5
      expect(result.height).toBe(1814); // Screen height
    });

    it('should restore aspect ratio if broken', () => {
      // User tried to stretch width but keep height same
      const stretched = { width: 1000, height: 1000 }; // 1:1 aspect
      // Expected aspect is 0.5
      
      const result = constrainScreenshotSize(stretched, originalAspect, device, scale);
      
      // Should fix height to match width (or vice versa)
      expect(result.width / result.height).toBeCloseTo(originalAspect);
    });
  });

  describe('applyTransform (Anti-Drift)', () => {
    it('should reset scale to 1 after calculating new dimensions', () => {
      let currentScaleX = 2;
      let currentScaleY = 2;
      let currentWidth = 100;
      let currentHeight = 100;

      const mockNode = {
        scaleX: (v?: number) => {
          if (v !== undefined) currentScaleX = v;
          return currentScaleX;
        },
        scaleY: (v?: number) => {
          if (v !== undefined) currentScaleY = v;
          return currentScaleY;
        },
        width: (v?: number) => {
          if (v !== undefined) currentWidth = v;
          return currentWidth;
        },
        height: (v?: number) => {
          if (v !== undefined) currentHeight = v;
          return currentHeight;
        },
        x: () => 10,
        y: () => 10,
      };

      // Reset mock values to pre-transform state
      currentScaleX = 2; 
      currentWidth = 100;

      // Logic: newWidth = 100 * 2 = 200.
      // Then scaleX should be set to 1.
      
      applyTransform(mockNode as any);
      
      expect(currentWidth).toBe(200);
      expect(currentScaleX).toBe(1);
    });
  });

});
