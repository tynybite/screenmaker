import React, { useState } from 'react';
import { useFramesStore } from '@/store/frames.store';
import { Palette, Layers, Image as ImageIcon, Check } from 'lucide-react';

export const BackgroundPanel = () => {
  const { 
    frames, 
    activeFrameIndex, 
    updateFrameBackgroundColor 
  } = useFramesStore();

  const activeFrame = frames[activeFrameIndex];
  const [activeTab, setActiveTab] = useState<'Solid' | 'Gradient' | 'Image'>('Solid');

  if (!activeFrame) return null;

  const SOLID_PRESETS = [
    '#000000', '#FFFFFF', 
    '#8B0000', '#E05228', // Dark Reds/Oranges
    '#FF9F9F', '#FF0000', // Pinks/Reds
    '#FF6B4A', '#8B2E2E', // Corals/Browns
    '#800020', '#C63D3D', // Maroons
    '#E9805D', '#40E0D0', // Peach/Teal
    '#00C853', '#1B5E20', // Greens
    '#2E4c38', '#98FB98', // Dark/Light Green
    '#456358', '#1a3c34', // Forest
    '#7CB342', '#32CD32', // More Greens
    '#556B2F', '#7B68EE', // Olive/Purple
    '#1F2937', '#111827', // Slates
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#262626]">
       {/* Header */}
      <div className="p-5 border-b border-[#262626] bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-indigo-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a3a3a3]">Background</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-5 pb-0">
          <div className="flex p-1 bg-[#141414] rounded-xl border border-[#262626]">
            {['Solid', 'Gradient', 'Image'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                  activeTab === tab 
                    ? 'bg-[#262626] text-white shadow-sm ring-1 ring-white/5'
                    : 'text-[#737373] hover:text-white hover:bg-[#1a1a1a]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
      </div>

      <div className="p-5 space-y-8 overflow-y-auto custom-scrollbar flex-1">
         {activeTab === 'Solid' && (
            <div className="space-y-6">
                
                {/* Custom Picker */}
                <div className="space-y-3">
                    <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Custom Color</label>
                    <div className="flex items-center gap-3 p-3 bg-[#141414] rounded-xl border border-[#262626]">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#404040] shadow-sm">
                            <input 
                            type="color" 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                            value={activeFrame.backgroundColor || '#d4f5f5'}
                            onChange={(e) => updateFrameBackgroundColor(activeFrameIndex, e.target.value)}
                            />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center bg-[#0a0a0a] rounded-lg border border-[#262626] px-3 py-2">
                                <span className="text-[#525252] text-xs mr-2 select-none">#</span>
                                <input 
                                    type="text"
                                    className="flex-1 bg-transparent text-sm text-white focus:outline-none font-mono uppercase"
                                    value={activeFrame.backgroundColor?.replace('#', '') || 'D4F5F5'}
                                    onChange={(e) => updateFrameBackgroundColor(activeFrameIndex, `#${e.target.value}`)}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Presets */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                         <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Presets</label>
                         <button className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-3">
                        {SOLID_PRESETS.map((color) => (
                           <button
                             key={color}
                             className="aspect-square rounded-xl border border-transparent transition-all relative group overflow-hidden"
                             style={{ backgroundColor: color }}
                             onClick={() => updateFrameBackgroundColor(activeFrameIndex, color)}
                           >
                              <div className={`absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity`} />
                              
                              {activeFrame.backgroundColor === color && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                   <Check className={`w-4 h-4 ${['#FFFFFF', '#98FB98', '#40E0D0', '#FFCC00'].includes(color) ? 'text-black' : 'text-white'}`} strokeWidth={3} />
                                </div>
                              )}
                           </button>
                        ))}
                    </div>
                </div>
            </div>
         )}
         
         {activeTab !== 'Solid' && (
             <div className="h-40 flex flex-col items-center justify-center text-center p-4 border border-dashed border-[#262626] rounded-xl bg-[#141414]/50">
                <Layers className="w-8 h-8 text-[#262626] mb-3" />
                <p className="text-sm text-[#525252] font-medium">Coming Soon</p>
                <p className="text-xs text-[#404040]">Gradient and Image backgrounds are in development.</p>
             </div>
         )}
      </div>
    </div>
  );
};
