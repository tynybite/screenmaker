export type LayoutType = 
  | "TOP_TEXT"
  | "BOTTOM_TEXT"
  | "LEFT_TEXT" // Landscape aspect? Or just side-by-side?
  | "NO_TEXT";

export interface EditorState {
  layout: LayoutType;
  background: {
    type: "solid" | "gradient";
    value: string; // hex or gradient id
  };
  text: {
    title: string;
    subtitle: string;
    color: string;
    align: 'left' | 'center' | 'right';
  };
  device: {
    type: string; // e.g. 'iphone-17-pro'
    // scaling/positioning handled by layout engine
  };
  screenshots: string[]; // List of object URLs for the screenshots
  dimensions: {
    width: number;
    height: number;
  };
}
