import React from 'react';
import { useFramesStore } from '@/store/frames.store';
import { DEVICES } from '@/studio/config/devices';
import { Smartphone, Palette, Check } from 'lucide-react';

export const ElementsPanel = () => {
  const { 
    frames, 
    activeFrameIndex, 
    updateFrameDevice,
    updateFrameColor
  } = useFramesStore();

  const activeFrame = frames[activeFrameIndex];
  if (!activeFrame) return null;

  const FRAME_COLORS = [
    '#32394F', '#000000', '#FFFFFF', '#1C1C1C', // Neutrals
    '#FF3B30', '#FF9500', '#FFCC00', // Warm
    '#4CD964', '#5AC8FA', '#007AFF', '#5856D6', // Cool
    '#FF2D55', '#A2845E', '#8E8E93' // Others
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#262626]">
      {/* Header */}
      <div className="p-5 border-b border-[#262626] bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-indigo-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a3a3a3]">Device</h2>
        </div>
      </div>

      <div className="p-5 space-y-8 overflow-y-auto custom-scrollbar">
        {/* Device Selection */}
        <div className="space-y-3">
          <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Model</label>
          <div className="relative group">
            <select
              className="w-full p-4 pl-4 pr-10 bg-[#141414] border border-[#262626] rounded-xl text-white text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none appearance-none transition-all cursor-pointer hover:border-[#404040]"
              value={activeFrame.deviceType || 'iphone-17-pro'}
              onChange={(e) => updateFrameDevice(activeFrameIndex, e.target.value)}
            >
              {Object.values(DEVICES).map((device) => (
                <option key={device.id} value={device.id}>
                  {device.name}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#525252]">
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 1L5 5L9 1" />
              </svg>
            </div>
          </div>
          
           {/* Detailed Info Card */}
           <div className="p-4 bg-[#141414] rounded-xl border border-[#262626] flex items-center gap-4 mt-2">
               <div className="w-10 h-10 bg-[#262626] rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-[#737373]" />
               </div>
               <div>
                  <p className="text-sm font-medium text-white">{DEVICES[activeFrame.deviceType || 'iphone-17-pro']?.name}</p>
                  <p className="text-xs text-[#525252]">Aspect Ratio: {(1 / DEVICES[activeFrame.deviceType || 'iphone-17-pro']?.aspectRatio).toFixed(2)}:1</p>
               </div>
           </div>
        </div>

        {/* Frame Color */}
        <div className="space-y-3">
          <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Bezel Color</label>
          
          <div className="p-4 bg-[#141414] rounded-xl border border-[#262626] space-y-4">
             {/* Custom Picker */}
             <div className="flex items-center gap-3">
                 <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#404040] shadow-sm ring-1 ring-white/5">
                    <input 
                      type="color" 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                      value={activeFrame.frameColor || '#32394F'}
                      onChange={(e) => updateFrameColor(activeFrameIndex, e.target.value)}
                    />
                 </div>
                 <div className="flex-1">
                    <p className="text-xs text-[#737373] mb-1">Custom Hex</p>
                    <div className="flex items-center bg-[#0a0a0a] rounded-lg border border-[#262626] px-2 py-1.5">
                       <span className="text-[#525252] text-xs mr-1">#</span>
                       <input 
                          type="text"
                          className="flex-1 bg-transparent text-xs text-white focus:outline-none font-mono uppercase"
                          value={activeFrame.frameColor?.replace('#', '') || '32394F'}
                          onChange={(e) => updateFrameColor(activeFrameIndex, `#${e.target.value}`)}
                       />
                    </div>
                 </div>
             </div>

             <div className="h-px bg-[#262626]" />

             {/* Presets */}
             <div>
                <p className="text-xs text-[#525252] mb-3 font-medium">Presets</p>
                <div className="flex flex-wrap gap-2">
                  {FRAME_COLORS.map((color) => (
                    <button
                      key={color}
                      className={`w-8 h-8 rounded-full border border-[#404040] transition-all relative group ${
                        activeFrame.frameColor === color ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-[#141414]' : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => updateFrameColor(activeFrameIndex, color)}
                      title={color}
                    >
                       {activeFrame.frameColor === color && (
                         <div className="absolute inset-0 flex items-center justify-center">
                            <Check className={`w-3.5 h-3.5 ${['#FFFFFF', '#4CD964', '#5AC8FA', '#FFCC00'].includes(color) ? 'text-black' : 'text-white'}`} />
                         </div>
                       )}
                    </button>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
