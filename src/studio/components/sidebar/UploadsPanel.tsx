import React, { useRef } from 'react';
import { useFramesStore } from '@/store/frames.store';
import { Upload, Image as ImageIcon, FileUp, Info } from 'lucide-react';

export const UploadsPanel = () => {
  const { activeFrameIndex, updateFrameScreenshot } = useFramesStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const url = URL.createObjectURL(file);
    updateFrameScreenshot(activeFrameIndex, url);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white border-r border-[#262626]">
       {/* Header */}
      <div className="p-5 border-b border-[#262626] bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a3a3a3]">Uploads</h2>
        </div>
      </div>

      <div className="p-5 space-y-8 overflow-y-auto custom-scrollbar">
         {/* Upload Zone */}
         <div className="space-y-3">
             <div className="flex items-center justify-between">
                <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Device Screen</label>
                <div className="flex items-center gap-1 text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                    <Info className="w-3 h-3" />
                    <span>Recommend 1320 x 2868</span>
                </div>
             </div>

             <button
                onClick={handleUploadClick}
                className="w-full aspect-[4/3] flex flex-col items-center justify-center bg-[#141414] rounded-xl border-2 border-dashed border-[#262626] hover:border-indigo-500/50 hover:bg-[#1a1a1a] transition-all group relative overflow-hidden"
              >
                <div className="w-16 h-16 rounded-full bg-[#1c1c1c] flex items-center justify-center group-hover:scale-110 transition-transform mb-4 border border-[#262626] z-10">
                  <FileUp className="w-7 h-7 text-[#737373] group-hover:text-indigo-400" />
                </div>
                <span className="text-sm text-white font-medium z-10">Select Image</span>
                <span className="text-xs text-[#525252] mt-1 z-10">PNG, JPG up to 10MB</span>
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle at center, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
                />
              </button>
         </div>

         {/* Hidden File Input */}
        <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
        />

         {/* Recent Uploads (Mock) */}
         <div className="space-y-3">
            <label className="text-xs text-[#737373] uppercase font-bold tracking-wider">Library</label>
            <div className="grid grid-cols-2 gap-3">
               {[1, 2, 3, 4].map(i => (
                   <div key={i} className="aspect-[9/16] bg-[#141414] rounded-lg border border-[#262626] hover:border-[#404040] transition-colors relative group cursor-pointer">
                      <div className="absolute inset-0 flex items-center justify-center text-[#262626]">
                         <ImageIcon className="w-8 h-8" />
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <button className="px-3 py-1.5 bg-white text-black text-xs font-bold rounded shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                             Use
                          </button>
                      </div>
                   </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};
