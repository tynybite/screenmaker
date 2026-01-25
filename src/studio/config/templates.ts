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
    thumbnail: 'linear-gradient(135deg, #f9fafb 0%, #e5e7eb 100%)',
    frames: [
      {
        text: 'Simplify Your\nWorkflow',
        deviceType: 'pixel-pro',
        backgroundColor: '#FFFFFF',
        frameColor: '#e5e7eb',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#111827', fontSize: 48, fontWeight: '800' },
        scale: 1,
        rotation: 0,
        subtitle: 'Experience clarity like never before.'
      },
      {
        text: 'Focus on\nWhat Matters',
        deviceType: 'pixel-pro',
        backgroundColor: '#f9fafb',
        frameColor: '#e5e7eb',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#111827', fontSize: 48, fontWeight: '800' },
        scale: 1.05,
        rotation: 0,
        subtitle: 'Distraction-free environment.'
      },
      {
        text: 'Achieve\nMore',
        deviceType: 'pixel-pro',
        backgroundColor: '#FFFFFF',
        frameColor: '#e5e7eb',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#111827', fontSize: 48, fontWeight: '800' },
        scale: 1,
        rotation: 0,
        subtitle: 'Boost productivity instantly.'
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
        text: 'STAND\nOUT',
        deviceType: 'samsung-s25',
        backgroundColor: '#ff7e5f', 
        frameColor: '#000000',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '900', fontSize: 72 },
        scale: 1.1,
        rotation: -5,
      },
      {
        text: 'MAKE\nNOISE',
        deviceType: 'samsung-s25',
        backgroundColor: '#feb47b',
        frameColor: '#000000',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '900', fontSize: 72 },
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
        text: 'Powerful\nAnalytics',
        deviceType: 'oneplus-15',
        backgroundColor: '#0f0f0f',
        frameColor: '#333333',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#4ade80' }, // Neon Green
        scale: 1,
        rotation: 0,
        devicePosition: { x: 0.5, y: 0.6 }
      },
      {
        text: 'Real-time\nInsights',
        deviceType: 'oneplus-15',
        backgroundColor: '#1a1a1a',
        frameColor: '#333333',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#4ade80' },
        scale: 1,
        rotation: 0,
        devicePosition: { x: 0.5, y: 0.6 }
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
        deviceType: 'iphone-17',
        backgroundColor: '#007AFF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
        subtitle: 'The best feature ever.'
      },
      {
        text: 'Feature Two',
        deviceType: 'iphone-17',
        backgroundColor: '#0A84FF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
        subtitle: 'Even better than the first.'
      },
      {
        text: 'Feature Three',
        deviceType: 'iphone-17',
        backgroundColor: '#007AFF',
        frameColor: '#FFFFFF',
        textStyle: { ...DEFAULT_TEXT_STYLE, color: '#FFFFFF', fontWeight: '600' },
        scale: 0.9,
        rotation: 0,
        subtitle: 'You will love this.'
      }
    ]
  }
];
