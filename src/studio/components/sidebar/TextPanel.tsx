import React from 'react';
import { useFramesStore } from '@/store/frames.store';
import { FontPicker } from '@/studio/components/FontPicker';
import { 
  Type, 
  Minus, 
  Plus, 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify,
  Languages,
  Upload,
  ChevronDown
} from 'lucide-react';
import { GOOGLE_FONTS } from '@/studio/config/fonts';

interface TextPanelProps {
  mode: 'insert' | 'edit';
  onAddText: () => void;
}

export const TextPanel = ({ mode, onAddText }: TextPanelProps) => {
  const { 
    frames, 
    activeFrameIndex, 
    updateFrameText, 
    updateFrameTextStyle 
  } = useFramesStore();

  const activeFrame = frames[activeFrameIndex];
  if (!activeFrame) return null;

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#262626]">
      {/* Header */}
      <div className="p-5 border-b border-[#262626] bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-2">
            <Type className="w-5 h-5 text-indigo-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a3a3a3]">Text</h2>
        </div>
      </div>

      <div className="p-5 space-y-8 overflow-y-auto custom-scrollbar flex-1">
        
        {/* =========================================================================================
            INSERT MODE
           ========================================================================================= */}
        {mode === 'insert' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
            {/* Add Text Section */}
            <div className="space-y-3">
              <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Text</label>
              <button 
                onClick={onAddText}
                className="w-full py-3 px-4 bg-[#262626] hover:bg-[#333] border border-[#333] hover:border-[#404040] rounded-xl flex items-center justify-center gap-3 transition-all group"
              >
                 <div className="w-8 h-8 rounded-lg bg-[#404040] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Type className="w-4 h-4" />
                 </div>
                 <span className="text-sm font-medium text-white">Add Text</span>
              </button>
            </div>

            <div className="h-px bg-[#262626]" />

            {/* Translate Section */}
            <div className="space-y-3">
               <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Translate</label>
               <div className="flex gap-2">
                  <button className="flex-1 py-2.5 px-3 bg-[#141414] border border-[#262626] rounded-xl text-sm text-[#a3a3a3] flex items-center justify-between hover:border-[#404040] hover:text-white transition-colors text-left">
                     <span>Select a language</span>
                     <ChevronDown className="w-4 h-4 opacity-50" />
                  </button>
                  <button className="px-4 py-2.5 bg-[#262626] hover:bg-[#333] border border-[#333] rounded-xl text-sm font-medium flex items-center gap-2 transition-colors">
                     <Languages className="w-4 h-4" />
                     Translate
                  </button>
               </div>
            </div>

            <div className="h-px bg-[#262626]" />

             {/* Custom Font Section */}
             <div className="space-y-3">
               <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Custom Font</label>
               <button className="w-full py-3 px-4 bg-[#262626] hover:bg-[#333] border border-[#333] hover:border-[#404040] rounded-xl flex items-center justify-center gap-2 transition-all">
                  <Upload className="w-4 h-4 text-[#737373]" />
                  <span className="text-sm font-medium text-[#a3a3a3]">Upload</span>
               </button>
            </div>
          </div>
        )}

        {/* =========================================================================================
            EDIT MODE
           ========================================================================================= */}
        {mode === 'edit' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
             {/* Text Content */}
            <div className="space-y-3">
              <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Content</label>
              <textarea
                placeholder="Type your headline..."
                className="w-full p-4 bg-[#141414] border border-[#262626] rounded-xl text-white text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none min-h-[100px] resize-none transition-all placeholder-[#404040]"
                value={activeFrame.text || ''}
                onChange={(e) => updateFrameText(activeFrameIndex, e.target.value)}
              />
            </div>

            {/* Typography */}
            <div className="space-y-3">
              <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Typography</label>
              <FontPicker
                currentFont={activeFrame.textStyle?.fontFamily || 'Inter'}
                onFontChange={(font) => updateFrameTextStyle(activeFrameIndex, { fontFamily: font })}
              />
            </div>

            {/* Font Loader Logic */}
            <div className="hidden">
              {activeFrame.textStyle?.fontFamily && GOOGLE_FONTS.includes(activeFrame.textStyle?.fontFamily) && (
                <style>
                  {`@import url('https://fonts.googleapis.com/css2?family=${activeFrame.textStyle?.fontFamily.replace(/ /g, '+')}:wght@400;700&display=swap');`}
                </style>
              )}
            </div>

            {/* Size & Leading */}
            <div className="grid grid-cols-2 gap-4">
              {/* Size */}
              <div className="space-y-3">
                  <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Size</label>
                  <div className="flex items-center bg-[#141414] rounded-xl border border-[#262626] group focus-within:border-indigo-500/50 transition-colors">
                    <button 
                      className="p-2.5 text-[#525252] hover:text-white transition-colors"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { fontSize: Math.max(12, (activeFrame.textStyle?.fontSize || 20) - 4) })}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      className="flex-1 bg-transparent text-center text-white text-sm focus:outline-none appearance-none font-mono"
                      value={activeFrame.textStyle?.fontSize || 20}
                      onChange={(e) => updateFrameTextStyle(activeFrameIndex, { fontSize: parseInt(e.target.value) || 12 })}
                    />
                    <button 
                      className="p-2.5 text-[#525252] hover:text-white transition-colors"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { fontSize: Math.min(200, (activeFrame.textStyle?.fontSize || 20) + 4) })}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
              </div>

              {/* Line Height */}
              <div className="space-y-3">
                  <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Line Height</label>
                  <div className="flex items-center bg-[#141414] rounded-xl border border-[#262626] group focus-within:border-indigo-500/50 transition-colors">
                    <button 
                      className="p-2.5 text-[#525252] hover:text-white transition-colors"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { lineHeight: Math.max(0.8, (activeFrame.textStyle?.lineHeight || 1.2) - 0.1) })}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      step="0.1"
                      className="flex-1 bg-transparent text-center text-white text-sm focus:outline-none appearance-none font-mono"
                      value={(activeFrame.textStyle?.lineHeight || 1.2).toFixed(1)}
                      onChange={(e) => updateFrameTextStyle(activeFrameIndex, { lineHeight: parseFloat(e.target.value) || 1.2 })}
                    />
                    <button 
                      className="p-2.5 text-[#525252] hover:text-white transition-colors"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { lineHeight: Math.min(3, (activeFrame.textStyle?.lineHeight || 1.2) + 0.1) })}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
              </div>
            </div>

            {/* Color */}
            <div className="space-y-3">
              <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Color</label>
              <div className="flex items-center gap-3 p-3 bg-[#141414] rounded-xl border border-[#262626]">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#404040] shadow-sm">
                    <input 
                      type="color" 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                      value={activeFrame.textStyle?.color || '#000000'}
                      onChange={(e) => updateFrameTextStyle(activeFrameIndex, { color: e.target.value })}
                    />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <span className="text-xs text-[#737373]">Hex Code</span>
                    <span className="text-sm font-mono uppercase">{activeFrame.textStyle?.color || '#000000'}</span>
                  </div>
              </div>
            </div>

            {/* Style & Alignment Group */}
            <div className="p-4 bg-[#141414] rounded-xl border border-[#262626] space-y-6">
              {/* Font Style */}
              <div className="space-y-3">
                  <label className="text-xs text-[#525252] font-semibold">Style</label>
                  <div className="flex bg-[#0a0a0a] rounded-lg p-1 gap-1">
                    {[
                      { icon: Bold, key: 'fontWeight', activeVal: 'bold', defaultVal: 'normal' },
                      { icon: Italic, key: 'fontStyle', activeVal: 'italic', defaultVal: 'normal' },
                      { icon: Underline, key: 'textDecoration', activeVal: 'underline', defaultVal: 'none' },
                      { icon: Strikethrough, key: 'textDecoration', activeVal: 'line-through', defaultVal: 'none' },
                    ].map(({ icon: Icon, key, activeVal, defaultVal }, i) => {
                      const currentVal = activeFrame.textStyle?.[key as keyof typeof activeFrame['textStyle']];
                      const isActive = currentVal === activeVal;
                      
                      return (
                        <button
                          key={i}
                          className={`flex-1 py-2 flex items-center justify-center rounded-md transition-all ${
                            isActive ? 'bg-[#262626] text-white shadow-sm' : 'text-[#525252] hover:text-white hover:bg-[#1a1a1a]'
                          }`}
                          onClick={() => {
                            updateFrameTextStyle(activeFrameIndex, { [key]: isActive ? defaultVal : activeVal });
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                <div className="h-px bg-[#262626]" />

                {/* Alignment */}
                <div className="space-y-3">
                  <label className="text-xs text-[#525252] font-semibold">Alignment</label>
                  <div className="flex bg-[#0a0a0a] rounded-lg p-1 gap-1">
                    {[
                      { icon: AlignLeft, val: 'left' },
                      { icon: AlignCenter, val: 'center' },
                      { icon: AlignRight, val: 'right' },
                      { icon: AlignJustify, val: 'justify' },
                    ].map(({ icon: Icon, val }) => (
                      <button
                        key={val}
                        className={`flex-1 py-2 flex items-center justify-center rounded-md transition-all ${
                          (activeFrame.textStyle?.textAlign || 'center') === val
                            ? 'bg-[#262626] text-white shadow-sm'
                            : 'text-[#525252] hover:text-white hover:bg-[#1a1a1a]'
                        }`}
                        onClick={() => updateFrameTextStyle(activeFrameIndex, { textAlign: val as any })}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
