import React, { useState } from 'react';
import { useFramesStore, createDefaultFrame, Frame } from '@/store/frames.store';
import { TEMPLATES, Template } from '@/studio/config/templates';
import { LayoutTemplate, Search, Sparkles } from 'lucide-react';
import { v4 as uuid } from 'uuid';

// Generative Thumbnail Component
const TemplateThumbnail = ({ template }: { template: Template }) => {
  // colors derived from template or default
  const baseColor = template.frames[0]?.backgroundColor || '#333';
  const accentColor = template.frames[0]?.frameColor || '#000';
  
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a1a1a] group-hover:bg-[#222] transition-colors">
      {/* Abstract Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ 
          background: `
            radial-gradient(circle at 0% 0%, ${baseColor} 0%, transparent 50%),
            radial-gradient(circle at 100% 100%, ${baseColor} 0%, transparent 50%)
          `
        }} 
      />

      {/* 3 Floating Phones Composition */}
      <div className="absolute inset-0 flex items-center justify-center translate-y-4 group-hover:translate-y-2 transition-transform duration-500 ease-out">
        {/* Left Phone (Back) */}
        <div 
          className="absolute w-16 h-28 rounded-[10px] shadow-2xl -translate-x-12 translate-y-2 -rotate-12 opacity-60 scale-90 border-[1px] border-white/10"
          style={{ background: baseColor }}
        >
           <div className="absolute top-2 left-2 right-2 h-2 bg-white/20 rounded-full" />
           <div className="absolute top-6 left-2 right-6 h-12 bg-white/10 rounded-md" />
        </div>

        {/* Right Phone (Back) */}
        <div 
          className="absolute w-16 h-28 rounded-[10px] shadow-2xl translate-x-12 translate-y-2 rotate-12 opacity-60 scale-90 border-[1px] border-white/10"
          style={{ background: baseColor }}
        >
           <div className="absolute top-2 left-2 right-2 h-2 bg-black/10 rounded-full" />
           <div className="absolute bottom-4 left-2 right-2 h-8 bg-black/5 rounded-md" />
        </div>

        {/* Center Phone (Front) */}
        <div 
          className="absolute w-20 h-36 rounded-[14px] shadow-2xl z-10 border-[3px] border-[#333] bg-white overflow-hidden group-hover:scale-105 transition-transform duration-300"
          style={{ borderColor: accentColor }}
        >
          {/* Mock UI */}
          <div className="absolute inset-0 flex flex-col" style={{ background: baseColor }}>
             {/* Header */}
             <div className="h-8 w-full bg-black/5 flex items-center justify-center">
                <div className="w-8 h-1 bg-black/20 rounded-full" />
             </div>
             {/* Content */}
             <div className="flex-1 p-2 space-y-2">
                <div className="w-12 h-12 rounded-full bg-white/20 mx-auto" />
                <div className="w-full h-2 bg-white/30 rounded-full" />
                <div className="w-2/3 h-2 bg-white/20 rounded-full mx-auto" />
             </div>
             {/* Bottom Button */}
             <div className="m-2 h-6 bg-black/20 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const TemplatesPanel = () => {
  const { setFrames } = useFramesStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleApplyTemplate = (template: Template) => {
    const newFrames = template.frames.map((paramFrame) => {
        const defaultFrame = createDefaultFrame();
        return {
            ...defaultFrame,
            ...paramFrame,
            id: uuid(),
            textStyle: {
                ...defaultFrame.textStyle,
                ...(paramFrame.textStyle || {}),
            }
        } as Frame;
    });

    setFrames(newFrames);
  };

  const filteredTemplates = TEMPLATES.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#262626]">
      {/* Header */}
      <div className="p-5 border-b border-[#262626] bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-2 mb-4">
            <LayoutTemplate className="w-5 h-5 text-indigo-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a3a3a3]">Templates</h2>
        </div>
        
        {/* Search */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252] group-focus-within:text-white transition-colors" />
          <input 
            type="text"
            placeholder="Search styles..."
            className="w-full bg-[#1c1c1c] border border-[#333] rounded-lg py-2.5 pl-9 pr-4 text-sm text-white placeholder-[#525252] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="grid grid-cols-1 gap-6">
          {filteredTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => handleApplyTemplate(template)}
              className="group relative flex flex-col text-left bg-[#141414] rounded-2xl overflow-hidden border border-[#262626] hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] transition-all duration-300"
            >
              {/* Thumbnail Area */}
              <div className="h-44 w-full relative bg-[#111]">
                  <TemplateThumbnail template={template} />
                  
                  {/* Badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/5 flex items-center gap-1.5 shadow-xl">
                      <LayoutTemplate className="w-3 h-3 text-white/70" />
                      <span className="text-[10px] font-bold text-white/90 font-mono">
                          {template.frames.length}
                      </span>
                  </div>
              </div>

              {/* Info Area */}
              <div className="p-4 bg-[#141414] relative z-20 border-t border-[#262626]">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                      {template.name}
                  </h3>
                   {/* Pro Badge (Mock) */}
                   {Math.random() > 0.5 && (
                      <div className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">
                        <Sparkles className="w-2.5 h-2.5" /> PRO
                      </div>
                   )}
                </div>
                <p className="text-xs text-[#737373] line-clamp-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {template.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Banner */}
      <div className="p-4 border-t border-[#262626]">
          <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                  <p className="text-xs font-medium text-indigo-200">Unlock 50+ Templates</p>
                  <p className="text-[10px] text-indigo-400/70 mt-0.5">Get access to our premium collection.</p>
              </div>
          </div>
      </div>
    </div>
  );
};
