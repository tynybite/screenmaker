// ============================================================================
// EXPORT SCENE - Pixel-Perfect Export Pipeline
// ============================================================================
// Critical: Export NEVER includes viewport state.
// Export matches scene dimensions exactly.
// ============================================================================

import Konva from 'konva';
import { Scene } from './scene.types';

interface ExportOptions {
  /** Pixel ratio for export (1, 2, or 3). Default 2 for retina. */
  pixelRatio?: number;
  /** Image format */
  format?: 'png' | 'jpeg';
  /** JPEG quality (0-1) */
  quality?: number;
  /** Filename for download */
  filename?: string;
}

/**
 * Export scene to image data URL
 * 
 * CRITICAL: This function:
 * 1. Saves current viewport state
 * 2. Resets zoom to 1, pan to 0
 * 3. Exports at native resolution
 * 4. Restores viewport
 * 
 * This ensures export is ALWAYS pixel-perfect regardless of current view.
 */
export function exportSceneToDataURL(
  stage: Konva.Stage,
  scene: Scene,
  options: ExportOptions = {}
): string {
  const {
    pixelRatio = 2,
    format = 'png',
    quality = 1,
  } = options;
  
  // 1. Save current viewport state
  const prevScale = { x: stage.scaleX(), y: stage.scaleY() };
  const prevPosition = { x: stage.x(), y: stage.y() };
  
  // 2. Reset viewport to 1:1
  stage.scale({ x: 1, y: 1 });
  stage.position({ x: 0, y: 0 });
  
  // 3. Force redraw
  stage.batchDraw();
  
  // 4. Export at exact scene dimensions
  const dataURL = stage.toDataURL({
    x: 0,
    y: 0,
    width: scene.size.width,
    height: scene.size.height,
    pixelRatio,
    mimeType: format === 'png' ? 'image/png' : 'image/jpeg',
    quality: format === 'jpeg' ? quality : undefined,
  });
  
  // 5. Restore viewport
  stage.scale(prevScale);
  stage.position(prevPosition);
  stage.batchDraw();
  
  return dataURL;
}

/**
 * Export scene and trigger download
 */
export function downloadScene(
  stage: Konva.Stage,
  scene: Scene,
  options: ExportOptions = {}
): void {
  const {
    filename = `${scene.name || 'export'}_${scene.size.width}x${scene.size.height}`,
    format = 'png',
    ...rest
  } = options;
  
  const dataURL = exportSceneToDataURL(stage, scene, { format, ...rest });
  
  // Create download link
  const link = document.createElement('a');
  link.download = `${filename}.${format}`;
  link.href = dataURL;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export scene to Blob (for upload or further processing)
 */
export async function exportSceneToBlob(
  stage: Konva.Stage,
  scene: Scene,
  options: ExportOptions = {}
): Promise<Blob> {
  const dataURL = exportSceneToDataURL(stage, scene, options);
  
  // Convert data URL to Blob
  const response = await fetch(dataURL);
  return response.blob();
}

/**
 * Validate export dimensions match scene
 * Use this to verify export quality in tests
 */
export function validateExport(
  dataURL: string,
  scene: Scene,
  pixelRatio: number = 2
): Promise<{ valid: boolean; actualWidth: number; actualHeight: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const expectedWidth = scene.size.width * pixelRatio;
      const expectedHeight = scene.size.height * pixelRatio;
      
      resolve({
        valid: img.width === expectedWidth && img.height === expectedHeight,
        actualWidth: img.width,
        actualHeight: img.height,
      });
    };
    img.onerror = () => {
      resolve({ valid: false, actualWidth: 0, actualHeight: 0 });
    };
    img.src = dataURL;
  });
}

// ============================================================================
// BULK EXPORT (for all required store sizes)
// ============================================================================

interface StoreDimension {
  name: string;
  width: number;
  height: number;
}

const PLAY_CONSOLE_DIMENSIONS: StoreDimension[] = [
  { name: 'phone', width: 1080, height: 1920 },
  { name: 'tablet_7', width: 1200, height: 1920 },
  { name: 'tablet_10', width: 1600, height: 2560 },
  { name: 'chromebook', width: 1920, height: 1080 },
  { name: 'feature_graphic', width: 1024, height: 500 },
];

const APP_STORE_DIMENSIONS: StoreDimension[] = [
  { name: 'iphone_6.7', width: 1290, height: 2796 },
  { name: 'iphone_6.5', width: 1242, height: 2688 },
  { name: 'iphone_5.5', width: 1242, height: 2208 },
  { name: 'ipad_12.9', width: 2048, height: 2732 },
  { name: 'ipad_11', width: 1668, height: 2388 },
];

export function getStoreDimensions(store: 'play' | 'appstore'): StoreDimension[] {
  return store === 'play' ? PLAY_CONSOLE_DIMENSIONS : APP_STORE_DIMENSIONS;
}
