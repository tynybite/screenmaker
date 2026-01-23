import { IPHONE_17_PRO } from './device.types';

export interface Scene {
  id: string;
  name: string;
  size: {
    width: number;
    height: number;
  };
  background: Background;
  layers: Layer[];
}

export interface Background {
  type: 'solid' | 'gradient';
  value: string;
}

export type Layer = DeviceFrameLayer | ScreenshotLayer | TextLayer;

export interface LayerBase {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  locked: boolean;
  visible: boolean;
}

export interface DeviceFrameLayer extends LayerBase {
  type: 'deviceFrame';
  deviceId: string;
}

export interface ScreenshotLayer extends LayerBase {
  type: 'screenshot';
  imageSrc: string;
  parentDeviceFrameId?: string; // Optional: logical grouping
}

export interface TextLayer extends LayerBase {
  type: 'text';
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  color: string;
  align: 'left' | 'center' | 'right';
  lineHeight: number;
}

// ============================================================================
// TYPE GUARDS
// ============================================================================

export function isDeviceFrameLayer(layer: Layer): layer is DeviceFrameLayer {
  return layer.type === 'deviceFrame';
}

export function isScreenshotLayer(layer: Layer): layer is ScreenshotLayer {
  return layer.type === 'screenshot';
}

export function isTextLayer(layer: Layer): layer is TextLayer {
  return layer.type === 'text';
}

// ============================================================================
// UTILITIES
// ============================================================================

export function generateLayerId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

export function createEmptyScene(
  id: string, 
  name: string, 
  width: number, 
  height: number
): Scene {
  // Default Scene: iPhone 17 Pro centered
  const device = IPHONE_17_PRO;
  const targetWidth = width * 0.65;
  const scale = targetWidth / device.dimensions.width;
  const deviceWidth = device.dimensions.width * scale;
  const deviceHeight = device.dimensions.height * scale;
  
  const x = (width - deviceWidth) / 2;
  const y = (height - deviceHeight) / 2;
  
  const defaultDevice: DeviceFrameLayer = {
    id: generateLayerId('deviceFrame'),
    type: 'deviceFrame',
    x,
    y,
    width: deviceWidth,
    height: deviceHeight,
    rotation: 0,
    locked: false, // Unlocked by default for freeform composition
    visible: true,
    deviceId: device.id,
  };

  return {
    id,
    name,
    size: { width, height },
    background: { type: 'solid', value: '#1a1a2e' },
    layers: [defaultDevice],
  };
}

export function getScreenshotsForDevice(
  allLayers: ScreenshotLayer[], 
  deviceId: string
): ScreenshotLayer[] {
  return allLayers.filter(l => l.parentDeviceFrameId === deviceId);
}
