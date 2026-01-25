import { create } from 'zustand';
import { v4 as uuid } from 'uuid';
import { temporal } from 'zundo';
import { StorageService, ProjectData } from './storage.store';

// ============================================================================
// FRAME STORE - Manages multiple frames in the canvas
// ============================================================================

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  fontStyle: string;
  textDecoration: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: number;
  color: string;
}

export type TextPosition = 'top' | 'bottom' | 'overlay-top' | 'overlay-bottom';

export interface DevicePosition {
  x: number; // 0-1 normalized (0.5 = center)
  y: number; // 0-1 normalized (0.5 = center)
}

export interface Badge {
  text: string;
  position: 'top-left' | 'top-right' | 'bottom-center';
  backgroundColor?: string;
  textColor?: string;
}

export interface Frame {
  id: string;
  text: string;
  deviceType: string;
  screenshot?: string;
  scale: number;
  rotation: number;
  x: number;
  y: number;
  frameColor?: string;
  backgroundColor?: string;
  textStyle: TextStyle;
  textRotation?: number;
  textScale?: number;
  // New fields for Figma parity
  textPosition: TextPosition;
  devicePosition: DevicePosition;
  subtitle?: string;
  subtitleStyle?: TextStyle;
  badge?: Badge;
}

export const MAX_FRAMES = 8;

interface FrameTransform {
  scale?: number;
  rotation?: number;
  x?: number;
  y?: number;
}


export type ViewMode = 'phone' | 'tablet-7' | 'tablet-10';

interface FramesState {
  viewMode: ViewMode;
  frames: Frame[];
  activeFrameIndex: number;
  dimensions: { width: number; height: number };
  zoom: number;

  // Project Identity
  projectId: string | null;
  projectName: string;
  lastSaved: number | null;
  
  // Actions
  setActiveFrame: (index: number) => void;
  addFrame: (afterIndex: number) => void;
  duplicateFrame: (index: number) => void;
  removeFrame: (index: number) => void;
  moveFrame: (from: number, to: number) => void;
  updateFrameText: (index: number, text: string) => void;
  updateFrameDevice: (index: number, deviceType: string) => void;
  updateFrameColor: (index: number, color: string) => void;
  updateFrameBackgroundColor: (index: number, color: string) => void; // New
  updateFrameScreenshot: (index: number, screenshot: string) => void;
  updateFrameTextStyle: (index: number, style: Partial<TextStyle>) => void;
  updateFrameTextTransform: (index: number, transform: { rotation?: number; scale?: number }) => void;
  updateFrameTransform: (index: number, transform: FrameTransform) => void;
  setDimensions: (width: number, height: number) => void;
  setZoom: (zoom: number) => void;
  setViewMode: (mode: ViewMode) => void;
  // Template/Bulk Actions
  setFrames: (frames: Frame[]) => void;
  syncStyles: (sourceIndex: number) => void;
  applyAutoLayout: (pattern: 'center' | 'alternating') => void;
  
  // Global Batch Actions
  updateAllFramesDevice: (deviceType: string) => void;
  updateAllFramesBackgroundColor: (color: string) => void;
  updateAllFramesFont: (fontFamily: string) => void;

  // Project Actions
  loadProject: (data: ProjectData) => void;
  setProjectName: (name: string) => void;
  createNewProject: () => void;
  saveProject: () => void;
}

export const createDefaultFrame = (): Frame => ({
  id: uuid(),
  text: 'Add text here',
  deviceType: 'iphone-17-pro',
  screenshot: undefined,
  scale: 1,
  rotation: 0,
  x: 0,
  y: 0,
  backgroundColor: '#d4f5f5', // Default cyan
  textStyle: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '700',
    fontStyle: 'normal',
    textDecoration: 'none',
    textAlign: 'center',
    lineHeight: 1.2,
    color: '#000000',
  },
  textRotation: 0,
  textScale: 1,
  // New defaults
  textPosition: 'top',
  devicePosition: { x: 0.5, y: 0.5 },
  subtitle: undefined,
  subtitleStyle: undefined,
  badge: undefined,
});

// Initialize with 5 default frames (matching reference)
const initialFrames: Frame[] = Array.from({ length: 5 }, () => createDefaultFrame());

export const useFramesStore = create<FramesState>()(
  temporal(
    (set, get) => ({
      viewMode: 'phone',
  frames: initialFrames,
  activeFrameIndex: 1, // Second frame selected by default (matching reference)
  dimensions: { width: 1290, height: 2796 },
  zoom: 1,
  
  projectId: null,
  projectName: 'Untitled Project',
  lastSaved: null,

  setActiveFrame: (index) => set({ activeFrameIndex: index }),

  addFrame: (afterIndex) => {
    const { frames } = get();
    if (frames.length >= MAX_FRAMES) return;

    const newFrame = createDefaultFrame();
    const insertAt = afterIndex + 1;
    const newFrames = [
      ...frames.slice(0, insertAt),
      newFrame,
      ...frames.slice(insertAt),
    ];
    set({ 
      frames: newFrames,
      activeFrameIndex: insertAt, // Select the new frame
    });
  },

  duplicateFrame: (index) => {
    const { frames } = get();
    const frameToDuplicate = frames[index];
    const duplicatedFrame: Frame = {
      ...frameToDuplicate,
      id: uuid(),
    };
    const newFrames = [
      ...frames.slice(0, index + 1),
      duplicatedFrame,
      ...frames.slice(index + 1),
    ];
    set({
      frames: newFrames,
      activeFrameIndex: index + 1,
    });
  },

  removeFrame: (index) => {
    const { frames, activeFrameIndex } = get();
    if (frames.length <= 1) return; // Don't remove last frame
    
    const newFrames = frames.filter((_, i) => i !== index);
    const newActiveIndex = Math.min(activeFrameIndex, newFrames.length - 1);
    
    set({
      frames: newFrames,
      activeFrameIndex: activeFrameIndex >= index ? Math.max(0, newActiveIndex) : activeFrameIndex,
    });
  },

  moveFrame: (from, to) => {
    const { frames, activeFrameIndex } = get();
    if (to < 0 || to >= frames.length) return;
    
    const newFrames = [...frames];
    const [movedFrame] = newFrames.splice(from, 1);
    newFrames.splice(to, 0, movedFrame);
    
    // Update active index if the moved frame was selected
    let newActiveIndex = activeFrameIndex;
    if (activeFrameIndex === from) {
      newActiveIndex = to;
    } else if (from < activeFrameIndex && to >= activeFrameIndex) {
      newActiveIndex = activeFrameIndex - 1;
    } else if (from > activeFrameIndex && to <= activeFrameIndex) {
      newActiveIndex = activeFrameIndex + 1;
    }
    
    set({
      frames: newFrames,
      activeFrameIndex: newActiveIndex,
    });
  },

  updateFrameText: (index, text) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], text };
    set({ frames: newFrames });
  },

  updateFrameDevice: (index, deviceType) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], deviceType };
    set({ frames: newFrames });
  },

  updateFrameColor: (index, color) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], frameColor: color };
    set({ frames: newFrames });
  },

  updateFrameBackgroundColor: (index, color) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], backgroundColor: color };
    set({ frames: newFrames });
  },

  updateFrameScreenshot: (index, screenshot) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], screenshot };
    set({ frames: newFrames });
  },

  updateFrameTextStyle: (index, style) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = {
      ...newFrames[index],
      textStyle: { ...newFrames[index].textStyle, ...style },
    };
    set({ frames: newFrames });
  },

  updateFrameTextTransform: (index, transform) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = {
      ...newFrames[index],
      textRotation: transform.rotation !== undefined ? transform.rotation : newFrames[index].textRotation,
      textScale: transform.scale !== undefined ? transform.scale : newFrames[index].textScale,
    };
    set({ frames: newFrames });
  },

  updateFrameTransform: (index, transform) => {
    const { frames } = get();
    const newFrames = [...frames];
    newFrames[index] = { 
      ...newFrames[index], 
      ...transform 
    };
    set({ frames: newFrames });
  },

  setDimensions: (width, height) => set({ dimensions: { width, height } }),
  setZoom: (zoom) => set({ zoom }),
  setViewMode: (mode) => set({ viewMode: mode }),
  
  setFrames: (newFrames) => set({  
    frames: newFrames,
    activeFrameIndex: 0 
  }),

  syncStyles: (sourceIndex) => {
    const { frames } = get();
    const sourceFrame = frames[sourceIndex];
    if (!sourceFrame) return;

    const newFrames = frames.map((frame, index) => {
      if (index === sourceIndex) return frame;
      return {
        ...frame,
        textStyle: { ...sourceFrame.textStyle },
        backgroundColor: sourceFrame.backgroundColor,
        frameColor: sourceFrame.frameColor,
        deviceType: sourceFrame.deviceType,
        badge: sourceFrame.badge ? { ...sourceFrame.badge } : undefined,
        // Also sync text position for consistency
        textPosition: sourceFrame.textPosition,
      };
    });
    set({ frames: newFrames });
  },

  applyAutoLayout: (pattern) => {
    const { frames } = get();
    const newFrames = frames.map((frame, index) => {
      let textPosition = frame.textPosition;
      let devicePosition = frame.devicePosition;
      
      if (pattern === 'center') {
         textPosition = 'top';
         devicePosition = { x: 0.5, y: 0.6 }; // Slightly lower to clear text
      } else if (pattern === 'alternating') {
         // Even: Text Top, Device Bottom
         // Odd: Text Bottom, Device Top
         if (index % 2 === 0) {
            textPosition = 'top';
            devicePosition = { x: 0.5, y: 0.6 };
         } else {
            textPosition = 'bottom';
            devicePosition = { x: 0.5, y: 0.4 };
         }
      }

      return {
        ...frame,
        textPosition,
        devicePosition,
      };
    });
    set({ frames: newFrames });
  },

  updateAllFramesDevice: (deviceType) => {
    const { frames } = get();
    const newFrames = frames.map(frame => ({ ...frame, deviceType }));
    set({ frames: newFrames });
  },

  updateAllFramesBackgroundColor: (color) => {
    const { frames } = get();
    const newFrames = frames.map(frame => ({ ...frame, backgroundColor: color }));
    set({ frames: newFrames });
  },

  updateAllFramesFont: (fontFamily) => {
    const { frames } = get();
    const newFrames = frames.map(frame => ({
      ...frame,
      textStyle: { ...frame.textStyle, fontFamily }
    }));
    set({ frames: newFrames });
  },

  // Project Actions
  loadProject: (data) => {
    set({
      projectId: data.metadata.id,
      projectName: data.metadata.name,
      frames: data.frames,
      activeFrameIndex: 0,
    });
  },

  setProjectName: (name) => {
    set({ projectName: name });
    // Trigger auto-save if we have an ID
    const { saveProject } = get();
    saveProject();
  },

  createNewProject: () => {
    const newProject = StorageService.createNewProject('Untitled Project');
    // Add default frames
    const defaultFrames = Array.from({ length: 3 }, () => createDefaultFrame());
    set({
      projectId: newProject.metadata.id,
      projectName: newProject.metadata.name,
      frames: defaultFrames,
      activeFrameIndex: 0,
    });
    // Initial save
    get().saveProject();
  },

  saveProject: () => {
    const { frames, projectId, projectName } = get();
    if (!projectId) {
       // If no ID (first run?), create one
       const newId = uuid();
       set({ projectId: newId });
       StorageService.saveProject({
         metadata: { id: newId, name: projectName, lastModified: Date.now() },
         frames
       });
       return;
    }

    StorageService.saveProject({
      metadata: { id: projectId, name: projectName, lastModified: Date.now() },
      frames
    });
    set({ lastSaved: Date.now() });
  }
    }),
    {
      limit: 50, // History limit
      partialize: (state) => ({ frames: state.frames }), // Only undo/redo frame changes
      equality: (a, b) => JSON.stringify(a) === JSON.stringify(b), // Simple equality check
    }
  )
);
