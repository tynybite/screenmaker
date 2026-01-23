// ============================================================================
// TRANSFORM CONSTRAINTS - Engine Core
// ============================================================================
// This is where 90% of editors die. Follow these rules EXACTLY.
// - Transforms write back to Scene data
// - No scaleX/scaleY stored
// - Aspect ratio locked by default
// - Constraints enforced on every transform end
// ============================================================================

import Konva from 'konva';
import { Layer, ScreenshotLayer, isDeviceFrameLayer, isScreenshotLayer } from './scene.types';
import { Device, getDevice } from './device.types';

// ============================================================================
// TRANSFORM WRITEBACK (CRITICAL - Prevents drift)
// ============================================================================

/**
 * Apply transform from Konva node back to layer data
 * 
 * ❌ WRONG (classic bug):
 *    layer.width *= node.scaleX();
 *    This causes drift over multiple transforms.
 * 
 * ✅ CORRECT:
 *    Calculate new dimensions, then RESET scale to 1.
 */
export function applyTransform(
  node: Konva.Node
): { x: number; y: number; width: number; height: number } {
  const scaleX = node.scaleX();
  const scaleY = node.scaleY();
  
  // Calculate new dimensions
  const newWidth = Math.max(1, node.width() * scaleX);
  const newHeight = Math.max(1, node.height() * scaleY);
  
  // CRITICAL: Reset scale to 1 after calculating
  node.scaleX(1);
  node.scaleY(1);
  node.width(newWidth);
  node.height(newHeight);
  
  return {
    x: node.x(),
    y: node.y(),
    width: newWidth,
    height: newHeight,
  };
}

// ============================================================================
// SCREENSHOT CONSTRAINTS
// ============================================================================

/**
 * Constrain screenshot position to device screen bounds
 * Uses PURE LOCAL COORDINATES (relative to device).
 * Device position/rotation does not matter here.
 */
export function constrainScreenshotPosition(
  screenshot: { x: number; y: number; width: number; height: number },
  device: Device,
  deviceScale: number
): { x: number; y: number } {
  const bounds = device.screenBounds;
  
  // Calculate scaled screen bounds in LOCAL SPACE
  // (0,0 is the top-left of the device frame)
  const screenLeft = bounds.x * deviceScale;
  const screenTop = bounds.y * deviceScale;
  const screenRight = screenLeft + bounds.width * deviceScale;
  const screenBottom = screenTop + bounds.height * deviceScale;
  
  // Screenshot must cover the entire screen area
  let x = screenshot.x;
  let y = screenshot.y;
  
  // Don't let right edge go past screen left
  if (x + screenshot.width < screenRight) {
    x = screenRight - screenshot.width;
  }
  // Don't let left edge go past screen right
  if (x > screenLeft) {
    x = screenLeft;
  }
  
  // Don't let bottom edge go past screen top
  if (y + screenshot.height < screenBottom) {
    y = screenBottom - screenshot.height;
  }
  // Don't let top edge go past screen bottom
  if (y > screenTop) {
    y = screenTop;
  }
  
  return { x, y };
}

/**
 * Constrain screenshot size (maintains aspect ratio, min/max bounds)
 */
export function constrainScreenshotSize(
  screenshot: { width: number; height: number },
  originalAspect: number,
  device: Device,
  deviceScale: number
): { width: number; height: number } {
  const bounds = device.screenBounds;
  
  // Minimum: must cover screen area
  const minWidth = bounds.width * deviceScale;
  const minHeight = bounds.height * deviceScale;
  
  // Maximum: 3x screen area
  const maxWidth = minWidth * 3;
  const maxHeight = minHeight * 3;
  
  // Maintain aspect ratio
  let width = screenshot.width;
  let height = screenshot.height;
  
  const expectedHeight = width / originalAspect;
  if (Math.abs(expectedHeight - height) > 1) {
    height = width / originalAspect;
  }
  
  if (width < minWidth) {
    width = minWidth;
    height = width / originalAspect;
  }
  if (height < minHeight) {
    height = minHeight;
    width = height * originalAspect;
  }
  if (width > maxWidth) {
    width = maxWidth;
    height = width / originalAspect;
  }
  if (height > maxHeight) {
    height = maxHeight;
    width = height * originalAspect;
  }
  
  return { width, height };
}

// ============================================================================
// PER-LAYER TRANSFORM RULES
// ============================================================================

/**
 * Transform capability matrix
 */
export interface TransformRules {
  canMove: boolean;
  canResize: boolean;
  canRotate: boolean;
  keepAspectRatio: boolean;
  anchors: string[];
}

/**
 * Get transform rules for a layer type
 */
export function getTransformRules(layer: Layer | null): TransformRules {
  if (!layer) {
    return {
      canMove: false,
      canResize: false,
      canRotate: false,
      keepAspectRatio: true,
      anchors: [],
    };
  }

  switch (layer.type) {
    case 'deviceFrame':
      return {
        canMove: true,        // UNLOCKED: Drag freely
        canResize: true,      // UNLOCKED: Resize frame
        canRotate: true,      // UNLOCKED: Rotate frame
        keepAspectRatio: true,
        anchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      };
      
    case 'screenshot':
      return {
        canMove: true,
        canResize: true,
        canRotate: false,     // Screenshots never rotate independently (parent does)
        keepAspectRatio: true,
        anchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      };
      
    case 'text':
      return {
        canMove: true,
        canResize: true,
        canRotate: true,      // Text rotation allowed
        keepAspectRatio: false,
        anchors: ['middle-left', 'middle-right'],
      };
      
    default:
      return {
        canMove: false,
        canResize: false,
        canRotate: false,
        keepAspectRatio: true,
        anchors: [],
      };
  }
}

/**
 * Enforce layer constraints after transform
 * Returns updated layer data
 */
export function enforceLayerConstraints<T extends Layer>(
  layer: T,
  allLayers: Layer[]
): Partial<T> {
  const updates: Partial<T> = {};
  
  switch (layer.type) {
    case 'deviceFrame':
      // Device frames are always locked
      (updates as Partial<Layer>).locked = true;
      (updates as Partial<Layer>).rotation = 0;
      break;
      
    case 'screenshot':
      // Screenshots never rotate
      (updates as Partial<Layer>).rotation = 0;
      
      // Find parent device and constrain position
      const ssLayer = layer as ScreenshotLayer;
      const parentDevice = allLayers.find(
        l => isDeviceFrameLayer(l) && l.id === ssLayer.parentDeviceFrameId
      );
      
      if (parentDevice && isDeviceFrameLayer(parentDevice)) {
        const device = getDevice(parentDevice.deviceId);
        if (device) {
          const constrained = constrainScreenshotPosition(
            { x: layer.x, y: layer.y, width: layer.width, height: layer.height },
            device,
            parentDevice.width / device.dimensions.width
          );
          (updates as Partial<Layer>).x = constrained.x;
          (updates as Partial<Layer>).y = constrained.y;
        }
      }
      break;
      
    case 'text':
      // Limit rotation to 0 for now (spec says "limited")
      (updates as Partial<Layer>).rotation = 0;
      break;
  }
  
  return updates;
}

// ============================================================================
// TRANSFORMER CONFIGURATION
// ============================================================================

/**
 * Get Konva Transformer props for a layer
 */
export function getTransformerConfig(layer: Layer | null): Partial<Konva.TransformerConfig> {
  if (!layer) {
    return { nodes: [] };
  }
  
  const rules = getTransformRules(layer);
  
  return {
    rotateEnabled: rules.canRotate,
    keepRatio: rules.keepAspectRatio,
    enabledAnchors: rules.canResize ? rules.anchors : [],
    boundBoxFunc: rules.keepAspectRatio
      ? (oldBox, newBox) => {
          // Maintain aspect ratio
          const aspectRatio = oldBox.width / oldBox.height;
          if (Math.abs(newBox.width / newBox.height - aspectRatio) > 0.01) {
            // Recalculate based on which dimension changed more
            const widthRatio = Math.abs(newBox.width - oldBox.width);
            const heightRatio = Math.abs(newBox.height - oldBox.height);
            
            if (widthRatio > heightRatio) {
              newBox.height = newBox.width / aspectRatio;
            } else {
              newBox.width = newBox.height * aspectRatio;
            }
          }
          return newBox;
        }
      : undefined,
  };
}
