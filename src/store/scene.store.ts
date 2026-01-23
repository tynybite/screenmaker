// ============================================================================
// SCENE STORE - Zustand
// ============================================================================
// Scene data is the source of truth for rendering.
// This store handles scene manipulation.
// ============================================================================

import { create } from 'zustand';
import { Scene, Layer, createEmptyScene, generateLayerId } from '../engine/scene.types';

interface SceneState {
  scene: Scene;
  
  // Scene actions
  setScene: (scene: Scene) => void;
  resetScene: (width: number, height: number) => void;
  
  // Background
  setBackground: (type: 'solid' | 'gradient', value: string) => void;
  
  // Layer actions
  addLayer: (layer: Layer) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  removeLayer: (id: string) => void;
  reorderLayers: (fromIndex: number, toIndex: number) => void;
  unlockAllLayers: () => void;
  
  // Helpers
  getLayerById: (id: string) => Layer | undefined;
}

const DEFAULT_SCENE = createEmptyScene(
  'scene-default',
  'Untitled',
  1290,
  2796
);

export const useSceneStore = create<SceneState>((set, get) => ({
  scene: DEFAULT_SCENE,
  
  setScene: (scene) => set({ scene }),
  
  resetScene: (width, height) => set({
    scene: createEmptyScene(
      `scene-${Date.now()}`,
      'Untitled',
      width,
      height
    ),
  }),
  
  setBackground: (type, value) => set((state) => ({
    scene: {
      ...state.scene,
      background: { type, value },
    },
  })),
  
  addLayer: (layer) => set((state) => ({
    scene: {
      ...state.scene,
      layers: [...state.scene.layers, layer],
    },
  })),
  
  updateLayer: (id, updates) => set((state) => {
    const newLayers = state.scene.layers.map((layer) => {
      if (layer.id === id) {
        // Merge updates while preserving the discriminator type
        return { ...layer, ...updates } as typeof layer;
      }
      return layer;
    });
    return {
      scene: {
        ...state.scene,
        layers: newLayers,
      },
    };
  }),
  
  removeLayer: (id) => set((state) => ({
    scene: {
      ...state.scene,
      layers: state.scene.layers.filter((layer) => layer.id !== id),
    },
  })),
  
  reorderLayers: (fromIndex, toIndex) => set((state) => {
    const layers = [...state.scene.layers];
    const [removed] = layers.splice(fromIndex, 1);
    layers.splice(toIndex, 0, removed);
    return {
      scene: {
        ...state.scene,
        layers,
      },
    };
  }),
  
  getLayerById: (id) => get().scene.layers.find((l) => l.id === id),
  
  unlockAllLayers: () => set((state) => ({
    scene: {
      ...state.scene,
      layers: state.scene.layers.map(l => ({ ...l, locked: false })),
    },
  })),
}));
