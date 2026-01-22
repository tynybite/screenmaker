"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ContainerScroll } from './ui/container-scroll-animation';

const EditorSection: React.FC = () => {
  return (
    <section className="bg-[#000205] relative z-10">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center justify-center px-4 space-y-4 mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
              Precision at your <span className="text-indigo-500">fingertips.</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-center text-lg leading-relaxed">
              A familiar interface, supercharged for App Store asset generation.
            </p>
          </div>
        }
      >
        {/* FULL SOFTWARE UI MOCKUP */}
        <div className="w-full h-full bg-[#0F0F0F] flex flex-col text-slate-400 font-sans select-none">
          
          {/* Window Header */}
          <div className="h-12 border-b border-white/5 bg-[#141414] flex items-center justify-between px-4 shrink-0">
             <div className="flex items-center gap-2">
               <div className="flex gap-2 mr-4">
                   <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                   <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
               </div>
               <div className="flex gap-4 text-xs font-medium text-slate-500">
                  <span className="text-white">Project</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Edit</span>
                  <span className="hover:text-white cursor-pointer transition-colors">View</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Export</span>
               </div>
             </div>
             <div className="text-xs font-mono text-slate-600">ScreenMaker Pro — v1.0.4</div>
             <div className="flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs">JS</div>
             </div>
          </div>

          {/* Main Workspace */}
          <div className="flex-1 flex overflow-hidden">
              
              {/* Left Sidebar: Assets */}
              <div className="w-64 border-r border-white/5 bg-[#0F0F0F] flex flex-col shrink-0 hidden md:flex">
                  <div className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Explorer</div>
                  <div className="flex-1 px-2 space-y-1">
                      <div className="flex items-center gap-2 px-3 py-2 bg-indigo-500/10 text-indigo-300 rounded-md text-sm">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
                          App Store Assets
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 text-slate-400 hover:bg-white/5 rounded-md text-sm transition-colors">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
                          Play Store
                      </div>
                      <div className="mt-6 px-3 text-xs font-bold text-slate-600 uppercase">Screenshots</div>
                      {[1, 2, 3].map((i) => (
                           <div key={i} className="flex items-center gap-2 px-3 py-2 text-slate-400 hover:bg-white/5 rounded-md text-sm transition-colors group">
                              <div className="w-4 h-4 rounded bg-slate-800 flex items-center justify-center text-[8px] text-slate-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors">{i}</div>
                              <span>screen_0{i}.png</span>
                           </div>
                      ))}
                  </div>
              </div>

              {/* Center Canvas */}
              <div className="flex-1 bg-[#050505] relative overflow-hidden flex items-center justify-center">
                  {/* Background Grid */}
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                  
                  {/* Floating Phone Mockup */}
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="relative w-[280px] h-[580px] md:w-[320px] md:h-[640px] bg-black rounded-[40px] border-[8px] border-[#1a1a1a] shadow-2xl flex flex-col overflow-hidden group"
                  >
                       {/* Dynamic Island */}
                       <div className="absolute top-0 inset-x-0 h-8 z-20 flex justify-center items-end pb-1">
                           <div className="w-24 h-6 bg-black rounded-full" />
                       </div>

                       {/* Screen Content */}
                       <div className="flex-1 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 relative">
                           {/* Mock UI Elements */}
                           <div className="p-6 pt-12 space-y-6">
                               <div className="h-8 w-1/2 bg-white/10 rounded-lg animate-pulse" />
                               <div className="flex gap-4">
                                   <div className="h-32 w-1/2 bg-white/5 rounded-2xl border border-white/5" />
                                   <div className="h-32 w-1/2 bg-white/5 rounded-2xl border border-white/5" />
                               </div>
                               <div className="space-y-3">
                                   <div className="h-4 w-full bg-white/5 rounded animate-pulse delay-75" />
                                   <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse delay-100" />
                                   <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse delay-150" />
                               </div>
                               {/* Floating Card */}
                               <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 shadow-xl">
                                   <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 rounded-full bg-indigo-500" />
                                       <div className="space-y-1">
                                           <div className="h-2 w-20 bg-white/40 rounded" />
                                           <div className="h-2 w-12 bg-white/20 rounded" />
                                       </div>
                                   </div>
                               </div>
                           </div>
                       </div>
                  </motion.div>

                  {/* Canvas Controls */}
                  <div className="absolute bottom-8 flex gap-2 bg-[#1A1A1A] p-2 rounded-xl border border-white/5 shadow-2xl">
                       {['100%', 'Fit', 'Grid'].map(item => (
                           <button key={item} className="px-3 py-1 text-xs font-medium hover:bg-white/10 rounded transition-colors">{item}</button>
                       ))}
                  </div>
              </div>

              {/* Right Sidebar: Properties */}
              <div className="w-72 border-l border-white/5 bg-[#0F0F0F] flex flex-col shrink-0 hidden lg:flex">
                   <div className="p-4 border-b border-white/5">
                       <div className="flex items-center justify-between mb-4">
                           <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Properties</span>
                       </div>
                       <div className="space-y-4">
                           <div>
                               <div className="text-xs text-slate-500 mb-2">Device Model</div>
                               <div className="w-full p-2 bg-[#1A1A1A] rounded border border-white/5 text-xs flex justify-between items-center">
                                   <span>iPhone 15 Pro</span>
                                   <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                               </div>
                           </div>
                           <div>
                               <div className="text-xs text-slate-500 mb-2">Background</div>
                               <div className="grid grid-cols-4 gap-2">
                                   <div className="aspect-square rounded-full bg-indigo-500 cursor-pointer ring-2 ring-white/20 ring-offset-2 ring-offset-[#0F0F0F]" />
                                   <div className="aspect-square rounded-full bg-purple-500 cursor-pointer hover:ring-2 ring-white/20 ring-offset-2 ring-offset-[#0F0F0F]" />
                                   <div className="aspect-square rounded-full bg-pink-500 cursor-pointer hover:ring-2 ring-white/20 ring-offset-2 ring-offset-[#0F0F0F]" />
                                   <div className="aspect-square rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 cursor-pointer hover:ring-2 ring-white/20 ring-offset-2 ring-offset-[#0F0F0F]" />
                               </div>
                           </div>
                       </div>
                   </div>
                   <div className="p-4 flex-1">
                        <div className="text-xs text-slate-500 mb-2">Layout</div>
                        <div className="space-y-2">
                             <div className="flex justify-between items-center text-xs">
                                 <span>Padding</span>
                                 <span className="text-indigo-400">42px</span>
                             </div>
                             <div className="h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                                 <div className="h-full w-[40%] bg-indigo-500" />
                             </div>
                        </div>
                        
                        <div className="mt-6 text-xs text-slate-500 mb-2">Effects</div>
                        <div className="space-y-2">
                             {['Shadow', 'Reflection', 'Glare'].map(effect => (
                                 <div key={effect} className="flex items-center justify-between p-2 hover:bg-white/5 rounded transition-colors cursor-pointer group">
                                     <span className="text-xs">{effect}</span>
                                     <div className="w-8 h-4 bg-indigo-900/50 rounded-full relative">
                                          <div className="absolute right-1 top-1 w-2 h-2 bg-indigo-400 rounded-full shadow-lg" />
                                     </div>
                                 </div>
                             ))}
                        </div>
                   </div>
                   <div className="p-4 border-t border-white/5">
                       <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded shadow-lg shadow-indigo-500/20 transition-all">
                           Export Selected
                       </button>
                   </div>
              </div>

          </div>
        </div>
      </ContainerScroll>
    </section>
  );
};

export default EditorSection;
