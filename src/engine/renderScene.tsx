'use client';

// ============================================================================
// SCENE RENDERER - Konva React Components
// ============================================================================
// Renders Scene data to Konva canvas.
// No business logic here - just pure rendering.
// ============================================================================

import React, { useMemo } from 'react';
import { Group, Rect, Image, Text } from 'react-konva';
import useImage from 'use-image';
import { 
  Scene, 
  Layer, 
  DeviceFrameLayer, 
  ScreenshotLayer, 
  TextLayer,
  isDeviceFrameLayer,
  isScreenshotLayer,
  isTextLayer,
  getScreenshotsForDevice,
} from './scene.types';
import { getDevice, createClipFunc } from './device.types';

// ============================================================================
// LAYER COMPONENTS
// ============================================================================

interface DeviceFrameProps {
  layer: DeviceFrameLayer;
  screenshots: ScreenshotLayer[];
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

function DeviceFrameComponent({ 
  layer, 
  screenshots, 
  onSelect, 
  isSelected 
}: DeviceFrameProps) {
  const device = getDevice(layer.deviceId);
  const [frameImage] = useImage(device?.frameImage || '');
  
  if (!device) {
    return null;
  }
  
  // Calculate scale from layer dimensions to device dimensions
  const scale = layer.width / device.dimensions.width;
  
  return (
    <Group
      id={layer.id}
      x={layer.x}
      y={layer.y}
      visible={layer.visible}
      listening={!layer.locked}
      draggable={!layer.locked}
      onClick={(e) => {
        onSelect?.(layer.id);
        e.cancelBubble = true;
      }}
    >
      {/* 1. Native Body (Background) */}
      {device.nativeMockup && (
        <Rect
          width={layer.width}
          height={layer.height}
          cornerRadius={device.nativeMockup.outerRadius * scale}
          fill={device.nativeMockup.borderColor}
          shadowColor="black"
          shadowBlur={20}
          shadowOpacity={0.3}
          shadowOffset={{ x: 0, y: 10 }}
        />
      )}
      
      {/* 2. Screenshots (Clipped) */}
      <Group clipFunc={createClipFunc(device, scale)}>
        {/* Black screen background behind screenshots */}
        <Rect 
          x={device.screenBounds.x * scale}
          y={device.screenBounds.y * scale}
          width={device.screenBounds.width * scale}
          height={device.screenBounds.height * scale}
          fill="#000000" 
        />
        {screenshots.map((ss) => (
          <ScreenshotComponent 
            key={ss.id}
            layer={ss}
            onSelect={onSelect}
          />
        ))}
      </Group>
      
      {/* 3. Native Overlay (Island / Glare) */}
      {device.nativeMockup && device.nativeMockup.island && (
        <Rect
          x={(layer.width - device.nativeMockup.island.width * scale) / 2}
          y={device.nativeMockup.island.y * scale}
          width={device.nativeMockup.island.width * scale}
          height={device.nativeMockup.island.height * scale}
          cornerRadius={device.nativeMockup.island.height * scale / 2}
          fill="#000000"
        />
      )}
      
      {/* 4. Legacy Frame Image (fallback) */}
      {!device.nativeMockup && frameImage && (
        <Image
          image={frameImage}
          width={layer.width}
          height={layer.height}
          listening={false}
        />
      )}
    </Group>
  );
}

interface ScreenshotProps {
  layer: ScreenshotLayer;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

function ScreenshotComponent({ layer, onSelect, isSelected }: ScreenshotProps) {
  const [image] = useImage(layer.imageSrc);
  
  return (
    <Image
      id={layer.id}
      image={image}
      x={layer.x}
      y={layer.y}
      width={layer.width}
      height={layer.height}
      visible={layer.visible}
      draggable={!layer.locked}
      onClick={(e) => {
        onSelect?.(layer.id);
        e.cancelBubble = true;
      }}
    />
  );
}

interface TextProps {
  layer: TextLayer;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

function TextComponent({ layer, onSelect, isSelected }: TextProps) {
  return (
    <Text
      id={layer.id}
      x={layer.x}
      y={layer.y}
      width={layer.width}
      height={layer.height}
      text={layer.text}
      fontSize={layer.fontSize}
      fontFamily={layer.fontFamily}
      fontStyle={layer.fontWeight >= 600 ? 'bold' : 'normal'}
      fill={layer.color}
      align={layer.align}
      lineHeight={layer.lineHeight}
      visible={layer.visible}
      draggable={!layer.locked}
      onClick={() => onSelect?.(layer.id)}
    />
  );
}

// ============================================================================
// MAIN SCENE RENDERER
// ============================================================================

interface RenderSceneProps {
  scene: Scene;
  selectedLayerId?: string | null;
  onLayerSelect?: (id: string | null) => void;
}

export function RenderScene({ scene, selectedLayerId, onLayerSelect }: RenderSceneProps) {
  // Group layers by type for proper rendering order
  const { deviceFrames, screenshots, textLayers } = useMemo(() => {
    const deviceFrames: DeviceFrameLayer[] = [];
    const screenshots: ScreenshotLayer[] = [];
    const textLayers: TextLayer[] = [];
    
    for (const layer of scene.layers) {
      if (isDeviceFrameLayer(layer)) {
        deviceFrames.push(layer);
      } else if (isScreenshotLayer(layer)) {
        screenshots.push(layer);
      } else if (isTextLayer(layer)) {
        textLayers.push(layer);
      }
    }
    
    return { deviceFrames, screenshots, textLayers };
  }, [scene.layers]);
  
  // Handle background
  const backgroundStyle = useMemo(() => {
    if (scene.background.type === 'solid') {
      return scene.background.value;
    }
    // For gradients, we'd need a more complex approach
    // For now, return first color or white
    return scene.background.value.includes('linear-gradient')
      ? '#ffffff'
      : scene.background.value;
  }, [scene.background]);
  
  return (
    <Group>
      {/* Background */}
      <Rect
        x={0}
        y={0}
        width={scene.size.width}
        height={scene.size.height}
        fill={backgroundStyle}
        listening={false}
      />
      
      {/* Device frames (with their screenshots) */}
      {deviceFrames.map((df) => (
        <DeviceFrameComponent
          key={df.id}
          layer={df}
          screenshots={getScreenshotsForDevice(screenshots, df.id)}
          onSelect={onLayerSelect}
          isSelected={selectedLayerId === df.id}
        />
      ))}
      
      {/* Text layers (always on top) */}
      {textLayers.map((tl) => (
        <TextComponent
          key={tl.id}
          layer={tl}
          onSelect={onLayerSelect}
          isSelected={selectedLayerId === tl.id}
        />
      ))}
    </Group>
  );
}
