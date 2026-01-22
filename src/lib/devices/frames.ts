import type { DeviceFrame, DeviceCategory } from './types';

// ============================================================================
// DEVICE FRAMES DATA
// Based on SVG files in src/lib/devices/
// ============================================================================

export const DEVICE_FRAMES: DeviceFrame[] = [
  // iPhone 17 Pro
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    platform: 'ios',
    manufacturer: 'Apple',
    defaultSvgPath: '/devices/iPhone 17 Pro/iPhone_17_pro_blue.svg',
    screenArea: {
      x: 26,
      y: 26,
      width: 393,
      height: 852,
      borderRadius: 55,
    },
    dimensions: {
      width: 445,
      height: 904,
    },
    colorVariants: [
      {
        id: 'iphone-17-pro-blue',
        name: 'Blue Titanium',
        svgPath: '/devices/iPhone 17 Pro/iPhone_17_pro_blue.svg',
        colorHex: '#394E6A',
      },
      {
        id: 'iphone-17-pro-orange',
        name: 'Orange Titanium',
        svgPath: '/devices/iPhone 17 Pro/iPhone_17_pro_orange.svg',
        colorHex: '#C77B4E',
      },
    ],
  },

  // iPhone 17 Pro Max
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    platform: 'ios',
    manufacturer: 'Apple',
    defaultSvgPath: '/devices/iPhone 17 Pro Max/iPhone_17_pro_max_blue.svg',
    screenArea: {
      x: 26,
      y: 26,
      width: 430,
      height: 932,
      borderRadius: 60,
    },
    dimensions: {
      width: 482,
      height: 984,
    },
    colorVariants: [
      {
        id: 'iphone-17-pro-max-blue',
        name: 'Blue Titanium',
        svgPath: '/devices/iPhone 17 Pro Max/iPhone_17_pro_max_blue.svg',
        colorHex: '#394E6A',
      },
      {
        id: 'iphone-17-pro-max-orange',
        name: 'Orange Titanium',
        svgPath: '/devices/iPhone 17 Pro Max/iPhone_17_pro_max_orange.svg',
        colorHex: '#C77B4E',
      },
    ],
  },

  // iPhone 17
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    platform: 'ios',
    manufacturer: 'Apple',
    defaultSvgPath: '/devices/iPhone_17/iPhone_17_blue.svg',
    screenArea: {
      x: 24,
      y: 24,
      width: 390,
      height: 844,
      borderRadius: 50,
    },
    dimensions: {
      width: 438,
      height: 892,
    },
    colorVariants: [
      {
        id: 'iphone-17-blue',
        name: 'Blue',
        svgPath: '/devices/iPhone_17/iPhone_17_blue.svg',
        colorHex: '#6B8CAE',
      },
      {
        id: 'iphone-17-green',
        name: 'Green',
        svgPath: '/devices/iPhone_17/iPhone_17_green.svg',
        colorHex: '#A8C686',
      },
    ],
  },
];

// ============================================================================
// DEVICE CATEGORIES
// ============================================================================

export const DEVICE_CATEGORIES: DeviceCategory[] = [
  {
    id: 'ios-phones',
    name: 'iPhone',
    platform: 'ios',
    devices: DEVICE_FRAMES.filter(
      (d) => d.platform === 'ios' && !d.name.toLowerCase().includes('ipad')
    ),
  },
  {
    id: 'ios-tablets',
    name: 'iPad',
    platform: 'tablet',
    devices: DEVICE_FRAMES.filter((d) => d.name.toLowerCase().includes('ipad')),
  },
  {
    id: 'android-phones',
    name: 'Android Phones',
    platform: 'android',
    devices: DEVICE_FRAMES.filter(
      (d) =>
        d.platform === 'android' && !d.name.toLowerCase().includes('tablet')
    ),
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get a device frame by ID
 */
export function getDeviceById(id: string): DeviceFrame | undefined {
  return DEVICE_FRAMES.find((d) => d.id === id);
}

/**
 * Get a color variant by device ID and variant ID
 */
export function getColorVariant(
  deviceId: string,
  variantId: string
): { device: DeviceFrame; variant: typeof DEVICE_FRAMES[0]['colorVariants'][0] } | undefined {
  const device = getDeviceById(deviceId);
  if (!device) return undefined;

  const variant = device.colorVariants.find((v) => v.id === variantId);
  if (!variant) return undefined;

  return { device, variant };
}

/**
 * Get all devices for a platform
 */
export function getDevicesByPlatform(
  platform: 'ios' | 'android' | 'tablet'
): DeviceFrame[] {
  return DEVICE_FRAMES.filter((d) => d.platform === platform);
}

/**
 * Get default device (iPhone 17 Pro)
 */
export function getDefaultDevice(): DeviceFrame {
  return DEVICE_FRAMES[0];
}
