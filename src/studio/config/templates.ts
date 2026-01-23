import { Frame, TextStyle } from '@/store/frames.store';


export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail: string; // CSS color string or gradient for now
  frames: Partial<Frame>[];
}

const DEFAULT_TEXT_STYLE: TextStyle = {
  fontFamily: 'Inter',
  fontSize: 42,
  fontWeight: '700',
  fontStyle: 'normal',
  textDecoration: 'none',
  textAlign: 'center',
  lineHeight: 1.2,
  color: '#000000',
};

export const TEMPLATES: Template[] = [
  {
    "id": "tpl_julr4wec9",
    "name": "Clean Green Grid",
    "description": "Professional 6-frame layout with alternating headlines and feature badges.",
    "thumbnail": "#f2f8f2",
    "frames": [
      {
        "text": "A super catchy app headline\ngoes here",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 42,
          "fontWeight": "400",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 0,
        "textPosition": "top",
        "devicePosition": {
          "x": 0.5,
          "y": 0.5
        },
        "subtitle": "Change content here and the iPhone screen automatically updates too.",
        "badge": {
          "text": "LOGO",
          "position": "top-left",
          "backgroundColor": "#f2f8f2",
          "textColor": "#19bb77" 
        }
      },
      {
        "text": "Change content here and the iPhone screen automatically updates too.",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 32,
          "fontWeight": "700",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 0,
        "textPosition": "top", 
        "devicePosition": {
          "x": 0.5,
          "y": 0.6
        },
        "subtitle": "A super catchy app headline",
        "badge": {
          "text": "FEATURED",
          "position": "bottom-center",
          "backgroundColor": "#047857",
          "textColor": "#ffffff"
        }
      },
      {
        "text": "Change content here",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 32,
          "fontWeight": "700",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 0,
        "textPosition": "top",
        "devicePosition": {
          "x": 0.5,
          "y": 0.6
        },
        "subtitle": "A super helpful feature",
        "badge": {
          "text": "FEATURED",
          "position": "bottom-center",
          "backgroundColor": "#047857",
          "textColor": "#ffffff"
        }
      },
      {
        "text": "Change content here",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 32,
          "fontWeight": "700",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 0,
        "textPosition": "top",
        "devicePosition": {
          "x": 0.5,
          "y": 0.6
        },
        "subtitle": "A super helpful feature",
        "badge": {
          "text": "FEATURED",
          "position": "bottom-center",
          "backgroundColor": "#047857",
          "textColor": "#ffffff"
        }
      },
      {
        "text": "Change content here",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 32,
          "fontWeight": "700",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 0,
        "textPosition": "top",
        "devicePosition": {
          "x": 0.5,
          "y": 0.6
        },
        "subtitle": "A super helpful feature",
        "badge": {
          "text": "FEATURED",
          "position": "bottom-center",
          "backgroundColor": "#047857",
          "textColor": "#ffffff"
        }
      },
      {
        "text": "Change content here",
        "deviceType": "iphone-17-pro",
        "backgroundColor": "#f2f8f2",
        "frameColor": "#32394F",
        "textStyle": {
          "fontFamily": "Inter",
          "fontSize": 32,
          "fontWeight": "700",
          "fontStyle": "normal",
          "textDecoration": "none",
          "textAlign": "center",
          "lineHeight": 1.2,
          "color": "#19bb77"
        },
        "scale": 1,
        "rotation": 15,
        "textPosition": "top",
        "devicePosition": {
          "x": 0.5,
          "y": 0.7
        },
        "subtitle": "A super helpful feature",
        "badge": {
          "text": "FEATURED",
          "position": "bottom-center",
          "backgroundColor": "#047857",
          "textColor": "#ffffff"
        }
      }
    ]
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    description: 'Clean, airy layout with soft shadows and minimal distractions.',
    thumbnail: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    frames: [
      {
        text: 'Simplify Your Workflow',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#FFFFFF',
        frameColor: '#32394F',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#1a1a1a', fontSize: 48 },
        scale: 1,
        rotation: 0,
      },
      {
        text: 'Focus on What Matters',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#F5F5F5',
        frameColor: '#32394F',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#1a1a1a', fontSize: 48 },
        scale: 1,
        rotation: 0,
      },
      {
        text: 'Achieve More',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#FFFFFF',
        frameColor: '#32394F',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#1a1a1a', fontSize: 48 },
        scale: 1,
        rotation: 0,
      }
    ]
  },
  
  {
    id: 'bold-gradient',
    name: 'Bold Gradient',
    description: 'Vibrant gradients that grab attention immediately.',
    thumbnail: 'linear-gradient(to right, #ff7e5f, #feb47b)',
    frames: [
      {
        text: 'STAND OUT',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#FF7E5F', // Fallback
        // In a real app we might want gradient support in Frame, handling simple bg color for now
        frameColor: '#000000',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '800', fontSize: 60 },
        scale: 1.1,
        rotation: -5,
      },
      {
        text: 'MAKE NOISE',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#FEB47B',
        frameColor: '#000000',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '800', fontSize: 60 },
        scale: 1.1,
        rotation: 5,
      }
    ]
  },
  {
    id: 'dark-mode-saas',
    name: 'Dark Mode SaaS',
    description: 'Professional, high-contrast dark theme for software products.',
    thumbnail: '#121212',
    frames: [
      {
        text: 'Powerful Analytics',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#121212',
        frameColor: '#2A2A2A',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#E0E0E0' },
        scale: 1,
        rotation: 0,
      },
      {
        text: 'Real-time Insights',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#1E1E1E',
        frameColor: '#2A2A2A',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#E0E0E0' },
        scale: 1,
        rotation: 0,
      }
    ]
  },
  {
    id: 'app-store-classic',
    name: 'App Store Classic',
    description: 'Traditional split layout optimized for conversion.',
    thumbnail: '#007AFF',
    frames: [
      {
        text: 'Feature One',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#007AFF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
      },
      {
        text: 'Feature Two',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#007AFF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
      },
      {
        text: 'Feature Three',
        deviceType: 'iphone-17-pro',
        backgroundColor: '#007AFF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
      }
    ]
  }
];
