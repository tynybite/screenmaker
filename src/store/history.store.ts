// ============================================================================
// HISTORY STORE - Zustand
// ============================================================================
// Undo/Redo operates ONLY on scene data.
// NEVER tracks: zoom, pan, selection, tool changes.
// ============================================================================

import { create } from 'zustand';
import { Scene } from '../engine/scene.types';

interface HistoryState {
  past: Scene[];
  present: Scene | null;
  future: Scene[];
  
  // Max history length to prevent memory issues
  maxLength: number;
}

interface HistoryActions {
  // Initialize with a scene
  init: (scene: Scene) => void;
  
  // Push new scene state (on: drag end, transform end, text confirm, device swap)
  push: (scene: Scene) => void;
  
  // Undo/Redo
  undo: () => Scene | null;
  redo: () => Scene | null;
  
  // Check capabilities
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  // Clear history
  clear: () => void;
}

const MAX_HISTORY = 50;

export const useHistoryStore = create<HistoryState & HistoryActions>((set, get) => ({
  past: [],
  present: null,
  future: [],
  maxLength: MAX_HISTORY,
  
  init: (scene) => set({
    past: [],
    present: scene,
    future: [],
  }),
  
  push: (scene) => set((state) => {
    if (!state.present) {
      return { present: scene };
    }
    
    // Don't push if scene is identical (shallow check on layers)
    if (JSON.stringify(state.present) === JSON.stringify(scene)) {
      return state;
    }
    
    const newPast = [...state.past, state.present];
    
    // Trim to max length
    while (newPast.length > state.maxLength) {
      newPast.shift();
    }
    
    return {
      past: newPast,
      present: scene,
      future: [], // Clear future on new action (standard undo behavior)
    };
  }),
  
  undo: () => {
    const state = get();
    if (state.past.length === 0 || !state.present) {
      return null;
    }
    
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, -1);
    
    set({
      past: newPast,
      present: previous,
      future: [state.present, ...state.future],
    });
    
    return previous;
  },
  
  redo: () => {
    const state = get();
    if (state.future.length === 0) {
      return null;
    }
    
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    
    set({
      past: state.present ? [...state.past, state.present] : state.past,
      present: next,
      future: newFuture,
    });
    
    return next;
  },
  
  canUndo: () => get().past.length > 0,
  
  canRedo: () => get().future.length > 0,
  
  clear: () => set({
    past: [],
    present: get().present,
    future: [],
  }),
}));

// ============================================================================
// HELPER: Sync history with scene store
// ============================================================================

/**
 * Hook to sync undo/redo with scene store
 * Call this in your editor component
 */
export function syncHistoryWithScene(
  scene: Scene,
  setScene: (scene: Scene) => void
) {
  const { init, present } = useHistoryStore.getState();
  
  // Initialize history if not already
  if (!present) {
    init(scene);
  }
  
  // Subscribe to history changes
  return useHistoryStore.subscribe((state) => {
    if (state.present && state.present !== scene) {
      setScene(state.present);
    }
  });
}
