import { Frame, TextStyle } from '@/store/frames.store';

export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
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

// ============================================================================
// CATEGORY 1: MINIMAL & CLEAN (5 Templates)
// ============================================================================

const snowWhite: Template = {
  id: 'tpl_snow_white',
  name: 'Snow White',
  description: 'Ultra-clean layout with pure whites and subtle grays',
  thumbnail: '#FFFFFF',
  frames: [
    {
      text: 'Clean.\nSimple.\nPowerful.',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#FFFFFF',
      frameColor: '#E5E5E5',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 48, fontWeight: '300', color: '#111111' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'The app that just works.'
    },
    {
      text: 'Designed for Focus',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#FAFAFA',
      frameColor: '#E5E5E5',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 40, fontWeight: '500', color: '#333333' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.55 },
      subtitle: 'No distractions. Just results.'
    },
    {
      text: 'Start Today',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#FFFFFF',
      frameColor: '#E5E5E5',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 44, fontWeight: '600', color: '#000000' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: 'FREE', position: 'top-right', backgroundColor: '#111111', textColor: '#FFFFFF' }
    }
  ]
};

const softGray: Template = {
  id: 'tpl_soft_gray',
  name: 'Soft Gray',
  description: 'Neutral professional tones with Work Sans typography',
  thumbnail: '#F5F5F5',
  frames: [
    {
      text: 'Productivity\nRedefined',
      deviceType: 'pixel-pro',
      backgroundColor: '#F5F5F5',
      frameColor: '#9CA3AF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Work Sans', fontSize: 46, fontWeight: '600', color: '#374151' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Work smarter, not harder'
    },
    {
      text: 'Organize\nEverything',
      deviceType: 'pixel-pro',
      backgroundColor: '#EBEBEB',
      frameColor: '#9CA3AF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Work Sans', fontSize: 44, fontWeight: '500', color: '#4B5563' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Your Time.\nYour Way.',
      deviceType: 'pixel-pro',
      backgroundColor: '#F5F5F5',
      frameColor: '#9CA3AF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Work Sans', fontSize: 42, fontWeight: '700', color: '#1F2937' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.42 }
    }
  ]
};

const paper: Template = {
  id: 'tpl_paper',
  name: 'Paper',
  description: 'Warm minimalism with earthy undertones',
  thumbnail: '#FAFAF9',
  frames: [
    {
      text: 'Notes Made\nBeautiful',
      deviceType: 'samsung-s25',
      backgroundColor: '#FAFAF9',
      frameColor: '#A1A1AA',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 44, fontWeight: '400', color: '#44403C' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Write. Think. Create.'
    },
    {
      text: 'Capture Ideas\nInstantly',
      deviceType: 'samsung-s25',
      backgroundColor: '#F5F5F4',
      frameColor: '#A1A1AA',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 42, fontWeight: '300', color: '#57534E' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Simple by Design',
      deviceType: 'samsung-s25',
      backgroundColor: '#FAFAF9',
      frameColor: '#78716C',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 40, fontWeight: '700', color: '#292524' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const whisper: Template = {
  id: 'tpl_whisper',
  name: 'Whisper',
  description: 'Airy layout with subtle shadows and soft typography',
  thumbnail: '#F8FAFC',
  frames: [
    {
      text: 'Gentle\nReminders',
      deviceType: 'iphone-17',
      backgroundColor: '#F8FAFC',
      frameColor: '#CBD5E1',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Nunito', fontSize: 48, fontWeight: '600', color: '#334155' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.55 },
      subtitle: 'Stay on track, gently'
    },
    {
      text: 'Mindful\nTracking',
      deviceType: 'iphone-17',
      backgroundColor: '#F1F5F9',
      frameColor: '#94A3B8',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Nunito', fontSize: 44, fontWeight: '700', color: '#475569' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Peace of Mind',
      deviceType: 'iphone-17',
      backgroundColor: '#F8FAFC',
      frameColor: '#64748B',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Nunito', fontSize: 46, fontWeight: '800', color: '#1E293B' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.38 }
    }
  ]
};

const stone: Template = {
  id: 'tpl_stone',
  name: 'Stone',
  description: 'Earthy minimal with natural warm tones',
  thumbnail: '#F5F5F4',
  frames: [
    {
      text: 'Grounded\nDesign',
      deviceType: 'oneplus-15',
      backgroundColor: '#F5F5F4',
      frameColor: '#A8A29E',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 46, fontWeight: '500', color: '#44403C' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Naturally intuitive'
    },
    {
      text: 'Built to Last',
      deviceType: 'oneplus-15',
      backgroundColor: '#E7E5E4',
      frameColor: '#78716C',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 44, fontWeight: '600', color: '#292524' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Timeless',
      deviceType: 'oneplus-15',
      backgroundColor: '#F5F5F4',
      frameColor: '#57534E',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 52, fontWeight: '700', color: '#1C1917' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

// ============================================================================
// CATEGORY 2: BOLD & VIBRANT (5 Templates)
// ============================================================================

const electricRed: Template = {
  id: 'tpl_electric_red',
  name: 'Electric Red',
  description: 'High energy layout for sports and fitness apps',
  thumbnail: '#EF4444',
  frames: [
    {
      text: 'PUSH\nYOUR\nLIMITS',
      deviceType: 'samsung-s25',
      backgroundColor: '#EF4444',
      frameColor: '#000000',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Bebas Neue', fontSize: 64, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.65 },
      scale: 1.05,
      rotation: -3
    },
    {
      text: 'TRACK\nPROGRESS',
      deviceType: 'samsung-s25',
      backgroundColor: '#DC2626',
      frameColor: '#000000',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Bebas Neue', fontSize: 58, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      scale: 1,
      rotation: 0
    },
    {
      text: 'CRUSH\nGOALS',
      deviceType: 'samsung-s25',
      backgroundColor: '#B91C1C',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Bebas Neue', fontSize: 60, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.38 },
      badge: { text: 'PRO', position: 'top-right', backgroundColor: '#000000', textColor: '#EF4444' }
    }
  ]
};

const neonPop: Template = {
  id: 'tpl_neon_pop',
  name: 'Neon Pop',
  description: 'Attention-grabbing yellow for maximum visibility',
  thumbnail: '#F59E0B',
  frames: [
    {
      text: 'STAND\nOUT',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#F59E0B',
      frameColor: '#1F2937',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Anton', fontSize: 72, fontWeight: '400', color: '#1F2937' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.62 },
      scale: 1.1,
      rotation: -5
    },
    {
      text: 'BE SEEN',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#FBBF24',
      frameColor: '#1F2937',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Anton', fontSize: 68, fontWeight: '400', color: '#111827' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      scale: 1,
      rotation: 3
    },
    {
      text: 'GET\nNOTICED',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#F59E0B',
      frameColor: '#000000',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Anton', fontSize: 66, fontWeight: '400', color: '#000000' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const oceanBurst: Template = {
  id: 'tpl_ocean_burst',
  name: 'Ocean Burst',
  description: 'Fresh, dynamic blue for tech and productivity',
  thumbnail: '#0EA5E9',
  frames: [
    {
      text: 'DIVE IN',
      deviceType: 'vivo-x200',
      backgroundColor: '#0EA5E9',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Oswald', fontSize: 60, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Explore endless possibilities'
    },
    {
      text: 'FLOW STATE',
      deviceType: 'vivo-x200',
      backgroundColor: '#06B6D4',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Oswald', fontSize: 56, fontWeight: '500', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'MAKE\nWAVES',
      deviceType: 'vivo-x200',
      backgroundColor: '#0891B2',
      frameColor: '#E0F2FE',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Oswald', fontSize: 58, fontWeight: '700', color: '#F0F9FF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.42 },
      badge: { text: 'NEW', position: 'top-left', backgroundColor: '#FFFFFF', textColor: '#0891B2' }
    }
  ]
};

const forestPower: Template = {
  id: 'tpl_forest_power',
  name: 'Forest Power',
  description: 'Bold green for nature-tech fusion',
  thumbnail: '#22C55E',
  frames: [
    {
      text: 'GROW\nSTRONGER',
      deviceType: 'pixel-pro',
      backgroundColor: '#22C55E',
      frameColor: '#052E16',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Kanit', fontSize: 54, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'SUSTAINABLE\nSUCCESS',
      deviceType: 'pixel-pro',
      backgroundColor: '#16A34A',
      frameColor: '#052E16',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Kanit', fontSize: 48, fontWeight: '600', color: '#F0FDF4' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Built for the long run'
    },
    {
      text: 'THRIVE',
      deviceType: 'pixel-pro',
      backgroundColor: '#15803D',
      frameColor: '#DCFCE7',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Kanit', fontSize: 72, fontWeight: '800', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const magentaShock: Template = {
  id: 'tpl_magenta_shock',
  name: 'Magenta Shock',
  description: 'Creative Gen-Z energy with bold pinks',
  thumbnail: '#D946EF',
  frames: [
    {
      text: 'CREATE\nFEARLESSLY',
      deviceType: 'oneplus-15',
      backgroundColor: '#D946EF',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 48, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      scale: 1.05
    },
    {
      text: 'EXPRESS\nYOURSELF',
      deviceType: 'oneplus-15',
      backgroundColor: '#C026D3',
      frameColor: '#FAE8FF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 46, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'BE BOLD',
      deviceType: 'oneplus-15',
      backgroundColor: '#A21CAF',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 56, fontWeight: '800', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.38 },
      badge: { text: '✨', position: 'top-right', backgroundColor: '#FFFFFF', textColor: '#D946EF' }
    }
  ]
};

// ============================================================================
// CATEGORY 3: DARK MODE / SAAS (5 Templates)
// ============================================================================

const midnight: Template = {
  id: 'tpl_midnight',
  name: 'Midnight',
  description: 'Premium dark SaaS with neon green accents',
  thumbnail: '#0F172A',
  frames: [
    {
      text: 'Powerful\nAnalytics',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#0F172A',
      frameColor: '#334155',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 44, fontWeight: '600', color: '#4ADE80' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'Data-driven decisions'
    },
    {
      text: 'Real-time\nInsights',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#1E293B',
      frameColor: '#475569',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 42, fontWeight: '500', color: '#22D3EE' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'Scale\nFaster',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#0F172A',
      frameColor: '#64748B',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Inter', fontSize: 46, fontWeight: '700', color: '#A78BFA' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: 'BETA', position: 'top-left', backgroundColor: '#4ADE80', textColor: '#0F172A' }
    }
  ]
};

const carbon: Template = {
  id: 'tpl_carbon',
  name: 'Carbon',
  description: 'Developer-focused dark theme with code aesthetics',
  thumbnail: '#18181B',
  frames: [
    {
      text: 'Code\nSmarter',
      deviceType: 'samsung-s25',
      backgroundColor: '#18181B',
      frameColor: '#3F3F46',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Fira Sans', fontSize: 48, fontWeight: '600', color: '#F4F4F5' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'AI-powered development'
    },
    {
      text: 'Debug\nFaster',
      deviceType: 'samsung-s25',
      backgroundColor: '#27272A',
      frameColor: '#52525B',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Fira Sans', fontSize: 46, fontWeight: '500', color: '#FDE047' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Ship\nToday',
      deviceType: 'samsung-s25',
      backgroundColor: '#18181B',
      frameColor: '#71717A',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Fira Sans', fontSize: 50, fontWeight: '700', color: '#10B981' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const obsidian: Template = {
  id: 'tpl_obsidian',
  name: 'Obsidian',
  description: 'Deep warm black for tablet apps',
  thumbnail: '#1C1917',
  frames: [
    {
      text: 'Immersive\nExperience',
      deviceType: 'tablet-7',
      backgroundColor: '#1C1917',
      frameColor: '#44403C',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Roboto', fontSize: 52, fontWeight: '400', color: '#FAFAF9' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Focus\nMode',
      deviceType: 'tablet-7',
      backgroundColor: '#292524',
      frameColor: '#57534E',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Roboto', fontSize: 56, fontWeight: '500', color: '#FEF3C7' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const cyber: Template = {
  id: 'tpl_cyber',
  name: 'Cyber',
  description: 'Tech/Gaming dark with glowing accents',
  thumbnail: '#020617',
  frames: [
    {
      text: 'LEVEL UP',
      deviceType: 'oneplus-15',
      backgroundColor: '#020617',
      frameColor: '#1E3A5F',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Titillium Web', fontSize: 56, fontWeight: '700', color: '#00FFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Next-gen gaming'
    },
    {
      text: 'DOMINATE',
      deviceType: 'oneplus-15',
      backgroundColor: '#0F172A',
      frameColor: '#312E81',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Titillium Web', fontSize: 52, fontWeight: '600', color: '#FF00FF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'VICTORY\nAWAITS',
      deviceType: 'oneplus-15',
      backgroundColor: '#020617',
      frameColor: '#4338CA',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Titillium Web', fontSize: 50, fontWeight: '700', color: '#FACC15' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: 'RANKED', position: 'top-right', backgroundColor: '#FACC15', textColor: '#020617' }
    }
  ]
};

const graphite: Template = {
  id: 'tpl_graphite',
  name: 'Graphite',
  description: 'Cool dark gray for professional tools',
  thumbnail: '#111827',
  frames: [
    {
      text: 'Enterprise\nReady',
      deviceType: 'pixel-pro',
      backgroundColor: '#111827',
      frameColor: '#374151',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Barlow', fontSize: 48, fontWeight: '600', color: '#F9FAFB' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Built for teams'
    },
    {
      text: 'Secure\nby Design',
      deviceType: 'pixel-pro',
      backgroundColor: '#1F2937',
      frameColor: '#4B5563',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Barlow', fontSize: 46, fontWeight: '500', color: '#60A5FA' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Scale with\nConfidence',
      deviceType: 'pixel-pro',
      backgroundColor: '#111827',
      frameColor: '#6B7280',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Barlow', fontSize: 44, fontWeight: '700', color: '#34D399' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

// ============================================================================
// CATEGORY 4: GRADIENT & COLORFUL (5 Templates)
// ============================================================================

const sunsetGlow: Template = {
  id: 'tpl_sunset_glow',
  name: 'Sunset Glow',
  description: 'Warm organic gradient from coral to peach',
  thumbnail: 'linear-gradient(135deg, #FF6B6B, #FEC89A)',
  frames: [
    {
      text: 'Warmth\nAwaits',
      deviceType: 'iphone-17',
      backgroundColor: '#FF6B6B',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Montserrat', fontSize: 50, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'Embrace the glow'
    },
    {
      text: 'Golden\nMoments',
      deviceType: 'iphone-17',
      backgroundColor: '#F97316',
      frameColor: '#FFF7ED',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Montserrat', fontSize: 48, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'Live\nBeautifully',
      deviceType: 'iphone-17',
      backgroundColor: '#FEC89A',
      frameColor: '#EA580C',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Montserrat', fontSize: 46, fontWeight: '800', color: '#7C2D12' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const aurora: Template = {
  id: 'tpl_aurora',
  name: 'Aurora',
  description: 'Dreamy purple-blue gradient for creative apps',
  thumbnail: 'linear-gradient(135deg, #667EEA, #764BA2)',
  frames: [
    {
      text: 'Dream\nBigger',
      deviceType: 'vivo-x200',
      backgroundColor: '#667EEA',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Quicksand', fontSize: 52, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Create\nMagic',
      deviceType: 'vivo-x200',
      backgroundColor: '#8B5CF6',
      frameColor: '#EDE9FE',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Quicksand', fontSize: 50, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Unleash your creativity'
    },
    {
      text: 'Inspire\nOthers',
      deviceType: 'vivo-x200',
      backgroundColor: '#764BA2',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Quicksand', fontSize: 48, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const citrus: Template = {
  id: 'tpl_citrus',
  name: 'Citrus',
  description: 'Fresh orange energy for food and lifestyle',
  thumbnail: 'linear-gradient(135deg, #FFA500, #FF6F00)',
  frames: [
    {
      text: 'Fresh\nIdeas',
      deviceType: 'samsung-s25',
      backgroundColor: '#FFA500',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Mulish', fontSize: 52, fontWeight: '800', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'Squeeze\nthe Day',
      deviceType: 'samsung-s25',
      backgroundColor: '#FB923C',
      frameColor: '#FFF7ED',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Mulish', fontSize: 48, fontWeight: '700', color: '#431407' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'Make every moment count'
    },
    {
      text: 'Stay\nZesty',
      deviceType: 'samsung-s25',
      backgroundColor: '#FF6F00',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Mulish', fontSize: 50, fontWeight: '900', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const lagoon: Template = {
  id: 'tpl_lagoon',
  name: 'Lagoon',
  description: 'Tropical cool gradient for travel and wellness',
  thumbnail: 'linear-gradient(135deg, #00C9FF, #92FE9D)',
  frames: [
    {
      text: 'Escape\nDaily',
      deviceType: 'tablet-10',
      backgroundColor: '#00C9FF',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Rubik', fontSize: 56, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Your paradise awaits'
    },
    {
      text: 'Breathe\nDeep',
      deviceType: 'tablet-10',
      backgroundColor: '#22D3EE',
      frameColor: '#ECFEFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Rubik', fontSize: 54, fontWeight: '500', color: '#083344' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.42 }
    }
  ]
};

const berryMix: Template = {
  id: 'tpl_berry_mix',
  name: 'Berry Mix',
  description: 'Bold pink-purple for social and dating apps',
  thumbnail: 'linear-gradient(135deg, #F72585, #7209B7)',
  frames: [
    {
      text: 'Find Your\nMatch',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#F72585',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 48, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Connect\nDeeper',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#D946EF',
      frameColor: '#FAE8FF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 46, fontWeight: '600', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Meaningful connections'
    },
    {
      text: 'Love\nAwaits',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#7209B7',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Poppins', fontSize: 52, fontWeight: '800', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: '❤️', position: 'top-right', backgroundColor: '#FFFFFF', textColor: '#F72585' }
    }
  ]
};

// ============================================================================
// CATEGORY 5: PREMIUM & LUXURY (5 Templates)
// ============================================================================

const goldStandard: Template = {
  id: 'tpl_gold_standard',
  name: 'Gold Standard',
  description: 'Luxury black with gold accents',
  thumbnail: '#1A1A1A',
  frames: [
    {
      text: 'Excellence\nRedefined',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#1A1A1A',
      frameColor: '#D4AF37',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Playfair Display', fontSize: 46, fontWeight: '700', color: '#D4AF37' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'For the discerning few'
    },
    {
      text: 'Crafted\nPerfection',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#0D0D0D',
      frameColor: '#B8860B',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Playfair Display', fontSize: 44, fontWeight: '600', color: '#FFD700' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Timeless\nLuxury',
      deviceType: 'iphone-17-pro',
      backgroundColor: '#1A1A1A',
      frameColor: '#DAA520',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Playfair Display', fontSize: 48, fontWeight: '700', color: '#D4AF37' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: 'VIP', position: 'top-left', backgroundColor: '#D4AF37', textColor: '#1A1A1A' }
    }
  ]
};

const champagne: Template = {
  id: 'tpl_champagne',
  name: 'Champagne',
  description: 'Elegant warm tones for premium brands',
  thumbnail: '#FAF7F2',
  frames: [
    {
      text: 'Refined\nElegance',
      deviceType: 'tablet-7',
      backgroundColor: '#FAF7F2',
      frameColor: '#C4A35A',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Merriweather', fontSize: 48, fontWeight: '400', color: '#3D3929' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Curated for you'
    },
    {
      text: 'Sophistication\nMeets Style',
      deviceType: 'tablet-7',
      backgroundColor: '#F5F0E6',
      frameColor: '#A08A4E',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Merriweather', fontSize: 44, fontWeight: '700', color: '#5C4F36' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.42 }
    }
  ]
};

const noirElegance: Template = {
  id: 'tpl_noir_elegance',
  name: 'Noir Elegance',
  description: 'High contrast black and white luxury',
  thumbnail: '#0D0D0D',
  frames: [
    {
      text: 'BOLD.\nBEAUTIFUL.',
      deviceType: 'samsung-s25',
      backgroundColor: '#0D0D0D',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Abril Fatface', fontSize: 50, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'STRIKING.',
      deviceType: 'samsung-s25',
      backgroundColor: '#FFFFFF',
      frameColor: '#0D0D0D',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Abril Fatface', fontSize: 56, fontWeight: '400', color: '#0D0D0D' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'ICONIC.',
      deviceType: 'samsung-s25',
      backgroundColor: '#0D0D0D',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Abril Fatface', fontSize: 64, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.38 }
    }
  ]
};

const roseGold: Template = {
  id: 'tpl_rose_gold',
  name: 'Rose Gold',
  description: 'Feminine premium with blush tones',
  thumbnail: '#1F1F1F',
  frames: [
    {
      text: 'Graceful\nBeauty',
      deviceType: 'iphone-17',
      backgroundColor: '#1F1F1F',
      frameColor: '#E8C4B8',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 48, fontWeight: '300', color: '#E8C4B8' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Effortlessly elegant'
    },
    {
      text: 'Radiant\nConfidence',
      deviceType: 'iphone-17',
      backgroundColor: '#2D2D2D',
      frameColor: '#DDB8A9',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 46, fontWeight: '500', color: '#F5DED5' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Shine\nBright',
      deviceType: 'iphone-17',
      backgroundColor: '#1F1F1F',
      frameColor: '#E8C4B8',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Raleway', fontSize: 50, fontWeight: '600', color: '#E8C4B8' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const platinum: Template = {
  id: 'tpl_platinum',
  name: 'Platinum',
  description: 'Tech luxury with cool metallic tones',
  thumbnail: '#2C2C2C',
  frames: [
    {
      text: 'Premium\nEngineering',
      deviceType: 'pixel-pro',
      backgroundColor: '#2C2C2C',
      frameColor: '#B0B0B0',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 46, fontWeight: '300', color: '#E5E5E5' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Precision crafted'
    },
    {
      text: 'Built for\nthe Best',
      deviceType: 'pixel-pro',
      backgroundColor: '#3A3A3A',
      frameColor: '#C0C0C0',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 44, fontWeight: '400', color: '#F0F0F0' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Excellence\nDelivered',
      deviceType: 'pixel-pro',
      backgroundColor: '#2C2C2C',
      frameColor: '#D0D0D0',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lato', fontSize: 42, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

// ============================================================================
// CATEGORY 6: PLAYFUL & CREATIVE (5 Templates)
// ============================================================================

const candyPop: Template = {
  id: 'tpl_candy_pop',
  name: 'Candy Pop',
  description: 'Sweet youthful vibes with pastel colors',
  thumbnail: '#FFB6C1',
  frames: [
    {
      text: 'Sweet\nSurprises',
      deviceType: 'iphone-17',
      backgroundColor: '#FFB6C1',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lobster', fontSize: 52, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'Delightful moments'
    },
    {
      text: 'Cotton\nCandy\nVibes',
      deviceType: 'iphone-17',
      backgroundColor: '#87CEEB',
      frameColor: '#FFB6C1',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lobster', fontSize: 46, fontWeight: '400', color: '#FF69B4' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.62 }
    },
    {
      text: 'Joy in\nEvery Tap',
      deviceType: 'iphone-17',
      backgroundColor: '#DDA0DD',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Lobster', fontSize: 48, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const retroWave: Template = {
  id: 'tpl_retro_wave',
  name: 'Retro Wave',
  description: '80s nostalgia with neon gradients',
  thumbnail: 'linear-gradient(135deg, #E040FB, #40C4FF)',
  frames: [
    {
      text: 'Radical',
      deviceType: 'vivo-x200',
      backgroundColor: '#E040FB',
      frameColor: '#40C4FF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Pacifico', fontSize: 60, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      scale: 1.05,
      rotation: -3
    },
    {
      text: 'Totally\nAwesome',
      deviceType: 'vivo-x200',
      backgroundColor: '#7C4DFF',
      frameColor: '#FF4081',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Pacifico', fontSize: 48, fontWeight: '400', color: '#FFE500' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 }
    },
    {
      text: 'Ride the\nWave',
      deviceType: 'vivo-x200',
      backgroundColor: '#40C4FF',
      frameColor: '#E040FB',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Pacifico', fontSize: 50, fontWeight: '400', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      scale: 1,
      rotation: 3
    }
  ]
};

const doodle: Template = {
  id: 'tpl_doodle',
  name: 'Doodle',
  description: 'Hand-drawn feel for creative apps',
  thumbnail: '#FFFDE7',
  frames: [
    {
      text: 'Let Your\nIdeas Flow',
      deviceType: 'oneplus-15',
      backgroundColor: '#FFFDE7',
      frameColor: '#4CAF50',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Patrick Hand', fontSize: 48, fontWeight: '400', color: '#2E7D32' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 }
    },
    {
      text: 'Sketch\nYour Dreams',
      deviceType: 'oneplus-15',
      backgroundColor: '#E8F5E9',
      frameColor: '#81C784',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Patrick Hand', fontSize: 46, fontWeight: '400', color: '#1B5E20' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      subtitle: 'Create without limits'
    },
    {
      text: 'Draw\nYour Story',
      deviceType: 'oneplus-15',
      backgroundColor: '#FFFDE7',
      frameColor: '#66BB6A',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Patrick Hand', fontSize: 50, fontWeight: '400', color: '#388E3C' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 }
    }
  ]
};

const bubblegum: Template = {
  id: 'tpl_bubblegum',
  name: 'Bubblegum',
  description: 'Fun Gen-Z friendly for social apps',
  thumbnail: '#FF69B4',
  frames: [
    {
      text: 'Pop off!',
      deviceType: 'tablet-10',
      backgroundColor: '#FF69B4',
      frameColor: '#FFFFFF',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Caveat', fontSize: 64, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      subtitle: 'Be yourself, loudly'
    },
    {
      text: 'Slay\nEvery Day',
      deviceType: 'tablet-10',
      backgroundColor: '#BA68C8',
      frameColor: '#FF69B4',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Caveat', fontSize: 56, fontWeight: '700', color: '#FFFFFF' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.42 }
    }
  ]
};

const sketch: Template = {
  id: 'tpl_sketch',
  name: 'Sketch',
  description: 'Bold handwritten for artist apps',
  thumbnail: '#F5F5DC',
  frames: [
    {
      text: 'RAW\nCREATIVITY',
      deviceType: 'samsung-s25',
      backgroundColor: '#F5F5DC',
      frameColor: '#333333',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Permanent Marker', fontSize: 52, fontWeight: '400', color: '#1A1A1A' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.6 },
      rotation: -2
    },
    {
      text: 'MAKE\nYOUR MARK',
      deviceType: 'samsung-s25',
      backgroundColor: '#FFFAF0',
      frameColor: '#555555',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Permanent Marker', fontSize: 48, fontWeight: '400', color: '#2D2D2D' },
      textPosition: 'top',
      devicePosition: { x: 0.5, y: 0.58 },
      rotation: 2
    },
    {
      text: 'BE ORIGINAL',
      deviceType: 'samsung-s25',
      backgroundColor: '#F5F5DC',
      frameColor: '#222222',
      textStyle: { ...DEFAULT_TEXT_STYLE, fontFamily: 'Permanent Marker', fontSize: 56, fontWeight: '400', color: '#000000' },
      textPosition: 'bottom',
      devicePosition: { x: 0.5, y: 0.4 },
      badge: { text: 'ART', position: 'top-left', backgroundColor: '#333333', textColor: '#F5F5DC' }
    }
  ]
};

// ============================================================================
// EXPORT ALL 30 TEMPLATES
// ============================================================================

export const TEMPLATES: Template[] = [
  // Category 1: Minimal & Clean
  snowWhite,
  softGray,
  paper,
  whisper,
  stone,
  // Category 2: Bold & Vibrant
  electricRed,
  neonPop,
  oceanBurst,
  forestPower,
  magentaShock,
  // Category 3: Dark Mode / SaaS
  midnight,
  carbon,
  obsidian,
  cyber,
  graphite,
  // Category 4: Gradient & Colorful
  sunsetGlow,
  aurora,
  citrus,
  lagoon,
  berryMix,
  // Category 5: Premium & Luxury
  goldStandard,
  champagne,
  noirElegance,
  roseGold,
  platinum,
  // Category 6: Playful & Creative
  candyPop,
  retroWave,
  doodle,
  bubblegum,
  sketch,
];
