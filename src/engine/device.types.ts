// ============================================================================
// DEVICE TYPES - Asset Format for Device Frames
// ============================================================================
// Critical: Masks are PRECOMPUTED, not derived at runtime.
// Designers add devices without code changes.
// ============================================================================

import Konva from 'konva';

/**
 * Device mask definition
 * - rect: Simple rounded rectangle (most devices)
 * - path: SVG path for complex shapes (notch, Dynamic Island)
 */
export interface DeviceMask {
  type: 'rect' | 'path';
  borderRadius?: number;
  svgPath?: string;
}

/**
 * Screen bounds within the device frame
 * All values are in device-native pixels (before any scaling)
 */
export interface ScreenBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Device definition - static asset configuration
 */
export interface Device {
  id: string;
  name: string;
  platform: 'ios' | 'android' | 'tablet';
  
  // Frame image path (relative to public/)
  frameImage: string;
  
  // Native dimensions of the frame image
  dimensions: {
    width: number;
    height: number;
  };
  
  // Where the screen area is within the frame
  screenBounds: ScreenBounds;
  
  // Mask for clipping screenshots
  mask: DeviceMask;
  
  // Color variants (optional)
  colorVariants?: DeviceColorVariant[];
  
  // Programmatic rendering config (optional)
  nativeMockup?: {
    borderColor: string;
    borderWidth: number;
    outerRadius: number;
    island?: {
      width: number;
      height: number;
      y: number;
    };
  };
}

/**
 * Device color variant
 */
export interface DeviceColorVariant {
  id: string;
  name: string;
  frameImage: string;
  colorHex: string;
}

// ============================================================================
// DEVICE REGISTRY
// ============================================================================

/**
 * Device registry - all available devices
 * Loaded from JSON files in public/devices/
 */
export const DEVICES: Record<string, Device> = {};

/**
 * Register a device
 */
export function registerDevice(device: Device): void {
  DEVICES[device.id] = device;
}

/**
 * Get device by ID
 */
export function getDevice(id: string): Device | undefined {
  return DEVICES[id];
}

// ============================================================================
// DEFAULT DEVICES (Built-in)
// ============================================================================
// These are hardcoded for MVP. Later, load from JSON files.

export const IPHONE_17_PRO: Device = {
  id: 'iphone-17-pro',
  name: 'iPhone 17 Pro',
  platform: 'ios',
  frameImage: '/devices/iPhone 17 Pro/iPhone_17_pro_blue.svg',
  dimensions: {
    width: 886,
    height: 1782,
  },
  screenBounds: {
    x: 24,
    y: 24,
    width: 838,
    height: 1814,
  },
  mask: {
    type: 'rect',
    borderRadius: 92,
  },
  nativeMockup: {
    borderColor: '#1a1a1a', // Dark titanium
    borderWidth: 24, // Matches (886 - 838) / 2 = 24
    outerRadius: 110,
    island: {
      width: 250,
      height: 70,
      y: 35
    }
  },
  colorVariants: [
    {
      id: 'blue',
      name: 'Blue Titanium',
      frameImage: '/devices/iPhone 17 Pro/iPhone_17_pro_blue.svg',
      colorHex: '#4A5568',
    },
    {
      id: 'orange',
      name: 'Orange Titanium',
      frameImage: '/devices/iPhone 17 Pro/iPhone_17_pro_orange.svg',
      colorHex: '#DD6B20',
    },
  ],
};

// Register default devices
registerDevice(IPHONE_17_PRO);

// ============================================================================
// HELPER: Create clip function for Konva
// ============================================================================

/**
 * Create a Konva clipFunc from device mask
 * @param device - Device configuration
 * @param scale - Current scale factor
 * @returns Clip function for Konva Group
 */
export function createClipFunc(
  device: Device,
  scale: number = 1
): (ctx: Konva.Context) => void {
  const { screenBounds, mask } = device;
  
  return (ctx: Konva.Context) => {
    ctx.beginPath();
    
    if (mask.type === 'rect') {
      const radius = (mask.borderRadius || 0) * scale;
      const x = screenBounds.x * scale;
      const y = screenBounds.y * scale;
      const w = screenBounds.width * scale;
      const h = screenBounds.height * scale;
      
      // Draw rounded rectangle using lineTo and quadraticCurveTo
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
    } else if (mask.type === 'path' && mask.svgPath) {
      // For SVG paths, we need to parse and draw manually
      // For now, fall back to a simple rect
      const x = screenBounds.x * scale;
      const y = screenBounds.y * scale;
      const w = screenBounds.width * scale;
      const h = screenBounds.height * scale;
      ctx.rect(x, y, w, h);
    }
    
    ctx.closePath();
  };
}
