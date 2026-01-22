// ============================================================================
// DEVICE FRAME TYPES
// ============================================================================

export type DevicePlatform = 'ios' | 'android' | 'tablet';

export interface DeviceColorVariant {
  id: string;
  name: string;
  svgPath: string;
  colorHex: string; // For UI color picker preview
}

export interface ScreenArea {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
}

export interface DeviceDimensions {
  width: number;
  height: number;
}

export interface DeviceFrame {
  id: string;
  name: string;
  platform: DevicePlatform;
  manufacturer: string;
  defaultSvgPath: string;
  screenArea: ScreenArea;
  dimensions: DeviceDimensions;
  colorVariants: DeviceColorVariant[];
}

export interface DeviceCategory {
  id: string;
  name: string;
  platform: DevicePlatform;
  devices: DeviceFrame[];
}

// ============================================================================
// DEVICE STATE (for canvas)
// ============================================================================

export interface CanvasDevice {
  frameId: string;
  colorVariantId: string;
  position: { x: number; y: number };
  scale: number;
  screenshotUrl?: string;
}
