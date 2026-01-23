'use client';

// ============================================================================
// KONVA STAGE - Main Editor Canvas
// ============================================================================
// Stage structure:
//   Konva.Stage
//   └── Layer (scaled by viewport)
//       └── SceneGroup (rendered scene)
//           ├── Background
//           ├── DeviceFrames (with clipped screenshots)
//           └── TextLayers
// ============================================================================

import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import { Stage, Layer, Transformer } from 'react-konva';
import Konva from 'konva';
import { RenderScene } from '../engine/renderScene';
import { useSceneStore } from '../store/scene.store';
import { useEditorStore } from '../store/editor.store';
import { useHistoryStore } from '../store/history.store';
import { 
  applyTransform, 
  enforceLayerConstraints, 
  getTransformRules 
} from '../engine/constraints';

interface KonvaStageProps {
  className?: string;
}

export function KonvaStage({ className }: KonvaStageProps) {
  // Refs
  const stageRef = useRef<Konva.Stage>(null);
  const layerRef = useRef<Konva.Layer>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Stores
  const scene = useSceneStore((s) => s.scene);
  const updateLayer = useSceneStore((s) => s.updateLayer);
  const { zoom, panX, panY, selectedLayerId, stageWidth, stageHeight, setStageSize } = useEditorStore();
  const { selectLayer, setZoom, setPan } = useEditorStore();
  const { push: pushHistory } = useHistoryStore();
  
  // ============================================================================
  // RESIZE OBSERVER
  // ============================================================================
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setStageSize(width, height);
      }
    });
    
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [setStageSize]);

  // ============================================================================
  // AUTO-FIT ON LOAD
  // ============================================================================

  const initializedRef = useRef(false);

  useEffect(() => {
    if (stageWidth > 0 && stageHeight > 0 && scene.size.width > 0 && !initializedRef.current) {
      // Calculate fit
      const padding = 50;
      const scaleX = (stageWidth - padding * 2) / scene.size.width;
      const scaleY = (stageHeight - padding * 2) / scene.size.height;
      
      const newZoom = Math.min(scaleX, scaleY, 1); 
      
      // Center
      const newPanX = (stageWidth - scene.size.width * newZoom) / 2;
      const newPanY = (stageHeight - scene.size.height * newZoom) / 2;
      
      setZoom(newZoom);
      setPan(newPanX, newPanY);
      
      initializedRef.current = true;
    }
  }, [stageWidth, stageHeight, scene.size, setZoom, setPan]);
  
  // ============================================================================
  // SELECTION & TRANSFORMER
  // ============================================================================
  
  // Get selected layer
  const selectedLayer = scene.layers.find((l) => l.id === selectedLayerId);
  
  // Update transformer nodes when selection changes
  useEffect(() => {
    const stage = stageRef.current;
    const transformer = transformerRef.current;
    
    if (!stage || !transformer) return;
    
    if (!selectedLayerId) {
      transformer.nodes([]);
      return;
    }
    
    // Find the Konva node by ID
    const node = stage.findOne(`#${selectedLayerId}`);
    if (node) {
      transformer.nodes([node]);
    } else {
      transformer.nodes([]);
    }
  }, [selectedLayerId]);

  // Get transformer config based on selected layer type
  const transformerConfig = useMemo(() => {
    const rules = getTransformRules(selectedLayer || null);
    return {
      rotateEnabled: rules.canRotate,
      resizeEnabled: rules.canResize,
      keepRatio: rules.keepAspectRatio,
      enabledAnchors: rules.anchors,
    };
  }, [selectedLayer]);
  
  // ============================================================================
  // TRANSFORM END (WRITEBACK)
  // ============================================================================
  
  const handleTransformEnd = useCallback((e: Konva.KonvaEventObject<Event>) => {
    const node = e.target;
    const layerId = node.id();
    
    // Apply transform and get new dimensions
    const newTransform = applyTransform(node);
    
    // Find layer and apply constraints
    const layer = scene.layers.find((l) => l.id === layerId);
    if (!layer) return;
    
    const constraints = enforceLayerConstraints(
      { ...layer, ...newTransform } as typeof layer,
      scene.layers
    );
    
    // Update layer in store
    updateLayer(layerId, { ...newTransform, ...constraints });
    
    // Push to history
    pushHistory({ ...scene });
  }, [scene, updateLayer, pushHistory]);
  
  // ============================================================================
  // DRAG END
  // ============================================================================
  
  const handleDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>) => {
    const node = e.target;
    const layerId = node.id();
    
    const layer = scene.layers.find((l) => l.id === layerId);
    if (!layer) return;
    
    const newPos = { x: node.x(), y: node.y() };
    
    // Apply constraints
    const constraints = enforceLayerConstraints(
      { ...layer, ...newPos } as typeof layer,
      scene.layers
    );
    
    updateLayer(layerId, { ...newPos, ...constraints });
    pushHistory({ ...scene });
  }, [scene, updateLayer, pushHistory]);
  
  // ============================================================================
  // CANVAS INPUT HANDLERS
  // ============================================================================
  
  const handleStageClick = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    if (e.target === stageRef.current) {
      selectLayer(null);
    }
  }, [selectLayer]);
  
  const handleLayerSelect = useCallback((id: string | null) => {
    const layer = scene.layers.find((l) => l.id === id);
    if (layer?.locked) return;
    selectLayer(id);
  }, [scene.layers, selectLayer]);
  
  const handleWheel = useCallback((e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    if (!stage) return;
    
    const scaleBy = 1.1;
    const oldScale = zoom;
    const pointer = stage.getPointerPosition();
    if (!pointer) return;
    
    const mousePointTo = {
      x: (pointer.x - panX) / oldScale,
      y: (pointer.y - panY) / oldScale,
    };
    
    const direction = e.evt.deltaY > 0 ? -1 : 1;
    const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;
    const clampedScale = Math.max(0.1, Math.min(3, newScale));
    
    const newPos = {
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    };
    
    setZoom(clampedScale);
    setPan(newPos.x, newPos.y);
  }, [zoom, panX, panY, setZoom, setPan]);

  // ============================================================================
  // KEYBOARD SHORTCUTS
  // ============================================================================
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedLayerId) {
          const { removeLayer } = useSceneStore.getState();
          removeLayer(selectedLayerId);
          selectLayer(null);
          pushHistory({ ...scene });
        }
      }
      
      if (e.key === 'Escape') {
        selectLayer(null);
      }
      
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        const { undo } = useHistoryStore.getState();
        const prevScene = undo();
        if (prevScene) useSceneStore.getState().setScene(prevScene);
      }
      
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        const { redo } = useHistoryStore.getState();
        const nextScene = redo();
        if (nextScene) useSceneStore.getState().setScene(nextScene);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLayerId, scene, selectLayer, pushHistory]);

  // ============================================================================
  // DRAG & DROP (FILE UPLOAD)
  // ============================================================================

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.src = url;
    await new Promise((resolve) => (img.onload = resolve));
    
    const stage = stageRef.current;
    if (!stage) return;
    
    const pointerPosition = stage.getPointerPosition();
    if (!pointerPosition) return;
    
    const shape = stage.getIntersection(pointerPosition);
    let targetDeviceId: string | null = null;
    let current: Konva.Node | null = shape;
    let depth = 0;
    while (current && current !== (stage as unknown as Konva.Node) && depth < 20) {
      const id = current.id();
      if (id && id.startsWith('deviceFrame')) {
        targetDeviceId = id;
        break;
      }
      current = current.parent;
      depth++;
    }

    if (targetDeviceId) {
      const deviceLayer = scene.layers.find(l => l.id === targetDeviceId);
      if (deviceLayer && deviceLayer.type === 'deviceFrame') {
        const { getDevice } = await import('../engine/device.types');
        const { generateLayerId } = await import('../engine/scene.types');
        
        const deviceDef = getDevice(deviceLayer.deviceId);
        if (deviceDef) {
          const deviceScale = deviceLayer.width / deviceDef.dimensions.width;
          const bounds = deviceDef.screenBounds;
          const screenW = bounds.width * deviceScale;
          const screenH = bounds.height * deviceScale;
          const screenX = bounds.x * deviceScale;
          const screenY = bounds.y * deviceScale;
          
          const imgAspect = img.width / img.height;
          const screenAspect = screenW / screenH;
          
          let newW, newH;
          if (imgAspect > screenAspect) {
            newH = screenH;
            newW = newH * imgAspect;
          } else {
            newW = screenW;
            newH = newW / imgAspect;
          }
          
          const newX = screenX + (screenW - newW) / 2;
          const newY = screenY + (screenH - newH) / 2;
          
          const newLayer = {
            id: generateLayerId('screenshot'),
            type: 'screenshot' as const,
            x: newX,
            y: newY,
            width: newW,
            height: newH,
            rotation: 0,
            locked: false,
            visible: true,
            imageSrc: url,
            parentDeviceFrameId: targetDeviceId,
          };
          
          const { addLayer } = useSceneStore.getState();
          addLayer(newLayer);
          pushHistory({ ...scene, layers: [...scene.layers, newLayer] });
        }
      }
    }
  }, [scene, pushHistory]);

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div 
      ref={containerRef}
      className={className}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{ 
        width: '100%', 
        height: '100%',
        backgroundColor: '#1a1a1a',
        overflow: 'hidden',
      }}
    >
      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        onClick={handleStageClick}
        onWheel={handleWheel}
      >
        <Layer
          ref={layerRef}
          scaleX={zoom}
          scaleY={zoom}
          x={panX}
          y={panY}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        >
          <RenderScene
            scene={scene}
            selectedLayerId={selectedLayerId}
            onLayerSelect={handleLayerSelect}
          />
          
          {/* Single Transformer instance */}
          <Transformer
            ref={transformerRef}
            {...transformerConfig}
            borderStroke="#3b82f6"
            anchorStroke="#3b82f6"
            anchorFill="#ffffff"
            anchorCornerRadius={2}
            anchorSize={8}
            rotateEnabled={transformerConfig.rotateEnabled} 
            resizeEnabled={transformerConfig.resizeEnabled}
            keepRatio={transformerConfig.keepRatio}
            enabledAnchors={transformerConfig.enabledAnchors}
          />
        </Layer>
      </Stage>
    </div>
  );
}

// ============================================================================
// EXPORT
// ============================================================================

export function useStageRef() {
  return useRef<Konva.Stage>(null);
}
