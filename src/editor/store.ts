import { create } from 'zustand';
import { EditorState, LayoutType } from './types';

interface EditorStore extends EditorState {
  setLayout: (layout: LayoutType) => void;
  setBackground: (bg: EditorState['background']) => void;
  updateText: (text: Partial<EditorState['text']>) => void;
  setDevice: (type: string) => void;
  setDimensions: (width: number, height: number) => void;
  addScreenshot: (url: string) => void;
  updateScreenshot: (index: number, url: string) => void;
  removeScreenshot: (index: number) => void;
}

const INITIAL_STATE: EditorState = {
    layout: "TOP_TEXT",
    background: {
        type: "solid",
        value: "#ffffff"
    },
    text: {
        title: "Your App Title",
        subtitle: "A short description of your amazing app features.",
        color: "#000000",
        align: "center"
    },
    device: {
        type: "iphone-17-pro"
    },
    dimensions: {
        width: 1290,
        height: 2796
    },
    screenshots: []
};

export const useEditorStore = create<EditorStore>((set) => ({
    ...INITIAL_STATE,

    setLayout: (layout) => set({ layout }),
    setBackground: (background) => set({ background }),
    updateText: (textUpdates) => set((state) => ({ 
        text: { ...state.text, ...textUpdates } 
    })),
    setDevice: (type) => set((state) => ({ 
        device: { ...state.device, type } 
    })),
    setDimensions: (width, height) => set((state) => ({ 
        dimensions: { width, height } 
    })),
    addScreenshot: (url) => set((state) => ({ 
        screenshots: [...state.screenshots, url] 
    })),
    updateScreenshot: (index, url) => set((state) => {
        const newScreenshots = [...state.screenshots];
        if (index >= newScreenshots.length) {
            // Fill gaps if necessary? Or just append?
            // Prompt says: "Render multiple screenshots... This is where your current version completely fails."
            // If user clicks a placeholder, it might be index 0, 1, 2 but length is 0.
            // So we should strictly push if index >= length.
            return { screenshots: [...state.screenshots, url] };
        }
        newScreenshots[index] = url;
        return { screenshots: newScreenshots };
    }),
    removeScreenshot: (index) => set((state) => ({
        screenshots: state.screenshots.filter((_, i) => i !== index)
    }))
}));
