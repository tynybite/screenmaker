// ============================================================================
// EDITOR STORE - Zustand
// ============================================================================
// Viewport + selection + tools. Editor-only state.
// NEVER serialized into exports.
// ============================================================================

import { create } from 'zustand';

type Tool = 'select' | 'text' | 'pan';

interface EditorState {
  // Viewport (editor-only, never affects scene)
  zoom: number;
  panX: number;
  panY: number;
  
  // Selection
  selectedLayerId: string | null;
  
  // Tools
  activeTool: Tool;
  
  // Stage dimensions (container size)
  stageWidth: number;
  stageHeight: number;
}

interface EditorActions {
  // Viewport
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  setPan: (x: number, y: number) => void;
  
  // Selection
  selectLayer: (id: string | null) => void;
  clearSelection: () => void;
  
  // Tools
  setTool: (tool: Tool) => void;
  
  // Stage
  setStageSize: (width: number, height: number) => void;
}

const ZOOM_MIN = 0.1;
const ZOOM_MAX = 3;
const ZOOM_STEP = 0.1;

export const useEditorStore = create<EditorState & EditorActions>((set) => ({
  // Initial state
  zoom: 1,
  panX: 0,
  panY: 0,
  selectedLayerId: null,
  activeTool: 'select',
  stageWidth: 800,
  stageHeight: 600,
  
  // Viewport actions
  setZoom: (zoom) => set({
    zoom: Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom)),
  }),
  
  zoomIn: () => set((state) => ({
    zoom: Math.min(ZOOM_MAX, state.zoom + ZOOM_STEP),
  })),
  
  zoomOut: () => set((state) => ({
    zoom: Math.max(ZOOM_MIN, state.zoom - ZOOM_STEP),
  })),
  
  resetZoom: () => set({ zoom: 1, panX: 0, panY: 0 }),
  
  setPan: (x, y) => set({ panX: x, panY: y }),
  
  // Selection actions
  selectLayer: (id) => set({ selectedLayerId: id }),
  clearSelection: () => set({ selectedLayerId: null }),
  
  // Tool actions
  setTool: (tool) => set({ activeTool: tool }),
  
  // Stage actions
  setStageSize: (width, height) => set({ stageWidth: width, stageHeight: height }),
}));
