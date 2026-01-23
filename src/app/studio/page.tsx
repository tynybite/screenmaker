'use client';

// ============================================================================
// STUDIO PAGE - Multi-Frame Canvas Editor
// ============================================================================

import React, { useRef, useCallback, useState } from 'react';
import { 
  Download, 
  Undo2, 
  Redo2, 
  Upload,
  LayoutTemplate,
  Image as ImageIcon,
  Settings2,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Minus,
  Plus,
} from 'lucide-react';

// Stores
import { useFramesStore } from '@/store';

// Config
import { DEVICES } from '@/studio/config/devices';
import { GOOGLE_FONTS } from '@/studio/config/fonts';

// Components
import { EditorCanvas, FrameTimeline, FontPicker } from '@/studio/components';
import { TemplatesPanel } from '@/studio/components/sidebar/TemplatesPanel';


// ============================================================================
// SIDEBAR ICONS
// ============================================================================

// ============================================================================
// SIDEBAR ICONS
// ============================================================================

const SIDEBAR_ITEMS = [
  { id: 'templates', icon: LayoutTemplate, label: 'Templates' },
  { id: 'elements', icon: Settings2, label: 'Elements' }, // Devices
  { id: 'text', icon: Settings2, label: 'Text' }, // TODO: Proper icon
  { id: 'background', icon: Settings2, label: 'Background' }, // TODO: Proper icon
  { id: 'uploads', icon: Upload, label: 'Uploads' },
] as const;

type SidebarItem = typeof SIDEBAR_ITEMS[number]['id'];
type UploadsTab = 'images' | 'style'; // Can remove style from here if no longer needed, keeping for migration

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function StudioPage() {
  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State
  const [activePanel, setActivePanel] = useState<SidebarItem>('templates');
  const [activeTab, setActiveTab] = useState<UploadsTab>('images');
  
  // Frames Store
  const {
    frames,
    activeFrameIndex,
    dimensions,
    setActiveFrame,
    addFrame,
    duplicateFrame,
    removeFrame,
    moveFrame,
    updateFrameScreenshot,
    zoom,
    setZoom,
    updateFrameTextStyle,
  } = useFramesStore();
  
  // ============================================================================
  // HANDLERS
  // ============================================================================
  
  const handleSelectFrame = useCallback((index: number, context: 'text' | 'device' | 'background' | 'uploads') => {
    setActiveFrame(index);
    
    // Context-sensitive panel switching
    if (context === 'text') {
      setActivePanel('text');
    } else if (context === 'device') {
      setActivePanel('elements');
    } else if (context === 'background') {
      setActivePanel('background');
    } else {
      setActivePanel('uploads');
    }
  }, [setActiveFrame]);

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);
  
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const url = URL.createObjectURL(file);
    updateFrameScreenshot(activeFrameIndex, url);
    e.target.value = '';
  }, [activeFrameIndex, updateFrameScreenshot]);

  const handleExport = useCallback(() => {
    // TODO: Implement multi-frame export
    console.log('Export all frames');
  }, []);
  
  // ============================================================================
  // RENDER
  // ============================================================================
  
  return (
    <div className="w-screen h-screen bg-[#0a0a0a] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-[#141414] border-b border-[#262626] flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <span className="text-white font-semibold">ScreenMaker</span>
          <span className="text-[#525252]">/</span>
          <span className="text-[#a3a3a3]">Untitled Project</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <button className="p-2 rounded hover:bg-[#262626] disabled:opacity-30">
            <Undo2 className="w-4 h-4 text-[#a3a3a3]" />
          </button>
          <button className="p-2 rounded hover:bg-[#262626] disabled:opacity-30">
            <Redo2 className="w-4 h-4 text-[#a3a3a3]" />
          </button>
          
          <div className="w-px h-6 bg-[#262626] mx-2" />
          
          {/* Export */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Icon Sidebar */}
        <aside className="w-16 bg-[#141414] border-r border-[#262626] flex flex-col items-center py-4 gap-2">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                activePanel === item.id
                  ? 'bg-blue-600/20 text-blue-500'
                  : 'text-[#737373] hover:text-white hover:bg-[#262626]'
              }`}
              title={item.label}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}
        </aside>
        
        {/* Properties Panel */}
        <aside className="w-80 bg-[#141414] border-r border-[#262626] flex flex-col overflow-hidden">
          {activePanel === 'templates' && (
            <TemplatesPanel />
          )}
          
          {activePanel === 'text' && (
            <div className="p-4 overflow-y-auto h-full">
              <h2 className="text-white font-medium mb-4">Text</h2>
              
              <div className="space-y-6">
                {/* Text Content */}
                <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Content</p>
                  <textarea
                    placeholder="Add text here"
                    className="w-full p-3 bg-[#262626] border border-[#333] rounded-lg text-white text-sm focus:border-blue-500 focus:outline-none min-h-[80px] resize-none"
                    value={frames[activeFrameIndex]?.text || ''}
                    onChange={(e) => {
                      useFramesStore.getState().updateFrameText(activeFrameIndex, e.target.value);
                    }}
                  />
                </div>

                {/* Font Picker */}
                <FontPicker
                  currentFont={frames[activeFrameIndex]?.textStyle?.fontFamily || 'Inter'}
                  onFontChange={(font) => updateFrameTextStyle(activeFrameIndex, { fontFamily: font })}
                />

                {/* Font Loader Logic - Background loader for active font on canvas */}
                <div className="hidden">
                  {frames[activeFrameIndex]?.textStyle?.fontFamily && GOOGLE_FONTS.includes(frames[activeFrameIndex]?.textStyle?.fontFamily) && (
                    <style>
                      {`@import url('https://fonts.googleapis.com/css2?family=${frames[activeFrameIndex]?.textStyle?.fontFamily.replace(/ /g, '+')}:wght@400;700&display=swap');`}
                    </style>
                  )}
                </div>

                {/* Font Size */}
                <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Font Size</p>
                  <div className="flex items-center bg-[#262626] rounded-lg border border-[#333]">
                    <button 
                      className="p-2 hover:bg-[#333] text-[#737373] hover:text-white transition-colors border-r border-[#333]"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { fontSize: Math.max(12, (frames[activeFrameIndex]?.textStyle?.fontSize || 20) - 4) })}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      className="flex-1 bg-transparent text-center text-white text-sm p-2 focus:outline-none appearance-none"
                      value={frames[activeFrameIndex]?.textStyle?.fontSize || 20}
                      onChange={(e) => updateFrameTextStyle(activeFrameIndex, { fontSize: parseInt(e.target.value) || 12 })}
                    />
                    <button 
                      className="p-2 hover:bg-[#333] text-[#737373] hover:text-white transition-colors border-l border-[#333]"
                       onClick={() => updateFrameTextStyle(activeFrameIndex, { fontSize: Math.min(200, (frames[activeFrameIndex]?.textStyle?.fontSize || 20) + 4) })}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Font Style */}
                <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Font Style</p>
                  <div className="flex bg-[#262626] rounded-lg border border-[#333] p-1 gap-1">
                    {[
                      { icon: Bold, key: 'fontWeight', activeVal: 'bold', defaultVal: 'normal' },
                      { icon: Italic, key: 'fontStyle', activeVal: 'italic', defaultVal: 'normal' },
                      { icon: Underline, key: 'textDecoration', activeVal: 'underline', defaultVal: 'none' },
                      { icon: Strikethrough, key: 'textDecoration', activeVal: 'line-through', defaultVal: 'none' },
                    ].map(({ icon: Icon, key, activeVal, defaultVal }, i) => {
                      const currentVal = frames[activeFrameIndex]?.textStyle?.[key as keyof typeof frames[0]['textStyle']];
                      const isActive = currentVal === activeVal;
                      
                      return (
                        <button
                          key={i} // simple key
                          className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${
                            isActive ? 'bg-[#404040] text-white shadow-sm' : 'text-[#737373] hover:text-white hover:bg-[#333]'
                          }`}
                          onClick={() => {
                             // Handle logic for toggle
                             updateFrameTextStyle(activeFrameIndex, { [key]: isActive ? defaultVal : activeVal });
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                </div>
                
                {/* Alignment */}
                <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Alignment</p>
                  <div className="flex bg-[#262626] rounded-lg border border-[#333] p-1 gap-1">
                    {[
                      { icon: AlignLeft, val: 'left' },
                      { icon: AlignCenter, val: 'center' },
                      { icon: AlignRight, val: 'right' },
                      { icon: AlignJustify, val: 'justify' },
                    ].map(({ icon: Icon, val }) => (
                      <button
                        key={val}
                        className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${
                          (frames[activeFrameIndex]?.textStyle?.textAlign || 'center') === val
                            ? 'bg-[#404040] text-white shadow-sm'
                            : 'text-[#737373] hover:text-white hover:bg-[#333]'
                        }`}
                        onClick={() => updateFrameTextStyle(activeFrameIndex, { textAlign: val as any })}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Line Height */}
                <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Line Height</p>
                  <div className="flex items-center bg-[#262626] rounded-lg border border-[#333]">
                    <button 
                      className="p-2 hover:bg-[#333] text-[#737373] hover:text-white transition-colors border-r border-[#333]"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { lineHeight: Math.max(0.8, (frames[activeFrameIndex]?.textStyle?.lineHeight || 1.2) - 0.1) })}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      step="0.1"
                      className="flex-1 bg-transparent text-center text-white text-sm p-2 focus:outline-none appearance-none"
                      value={(frames[activeFrameIndex]?.textStyle?.lineHeight || 1.2).toFixed(1)}
                      onChange={(e) => updateFrameTextStyle(activeFrameIndex, { lineHeight: parseFloat(e.target.value) || 1.2 })}
                    />
                    <button 
                      className="p-2 hover:bg-[#333] text-[#737373] hover:text-white transition-colors border-l border-[#333]"
                      onClick={() => updateFrameTextStyle(activeFrameIndex, { lineHeight: Math.min(3, (frames[activeFrameIndex]?.textStyle?.lineHeight || 1.2) + 0.1) })}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Text Color */}
                 <div className="space-y-3">
                  <p className="text-xs text-[#737373] uppercase font-bold tracking-wider">Text Color</p>
                  <div className="flex items-center gap-2">
                     <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#404040]">
                        <input 
                          type="color" 
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                          value={frames[activeFrameIndex]?.textStyle?.color || '#000000'}
                          onChange={(e) => updateFrameTextStyle(activeFrameIndex, { color: e.target.value })}
                        />
                      </div>
                      <input
                        type="text"
                        className="flex-1 p-2 bg-[#262626] border border-[#333] rounded-lg text-white text-sm uppercase font-mono"
                        value={frames[activeFrameIndex]?.textStyle?.color || '#000000'}
                        readOnly
                      />
                  </div>
                </div>

              </div>
            </div>
          )}

          {activePanel === 'elements' && (
            <div className="p-4">
              <h2 className="text-white font-medium mb-4">Device Elements</h2>
              
              <div className="space-y-6">
                {/* Device Selection */}
                <div className="space-y-3">
                  <p className="text-sm text-[#737373]">Device Type</p>
                  <select
                    className="w-full p-3 bg-[#262626] border border-[#333] rounded-lg text-white text-sm focus:border-blue-500 focus:outline-none appearance-none"
                    value={frames[activeFrameIndex]?.deviceType || 'iphone-17-pro'}
                    onChange={(e) => {
                      useFramesStore.getState().updateFrameDevice(activeFrameIndex, e.target.value);
                    }}
                  >
                    {Object.values(DEVICES).map((device) => (
                      <option key={device.id} value={device.id}>
                        {device.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Frame Color */}
                <div className="space-y-3">
                  <p className="text-sm text-[#737373]">Frame Color</p>
                  <div className="flex flex-wrap gap-2">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#404040]">
                      <input 
                        type="color" 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                        value={frames[activeFrameIndex]?.frameColor || '#32394F'}
                        onChange={(e) => useFramesStore.getState().updateFrameColor(activeFrameIndex, e.target.value)}
                      />
                    </div>
                    {[
                      '#32394F', '#000000', '#FFFFFF', '#FF3B30', '#FF9500', 
                      '#FFCC00', '#4CD964', '#5AC8FA', '#007AFF', '#5856D6', 
                      '#FF2D55', '#A2845E', '#8E8E93', '#1C1C1C'
                    ].map((color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded-full border border-[#404040] transition-colors relative ${
                          frames[activeFrameIndex]?.frameColor === color ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#141414]' : ''
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => useFramesStore.getState().updateFrameColor(activeFrameIndex, color)}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePanel === 'background' && (
            <div className="flex flex-col h-full">
              {/* Reference-style Tabs */}
              <div className="flex p-1 bg-[#262626] m-4 rounded-lg">
                {['Solid', 'Gradient', 'Image'].map((tab) => (
                  <button
                    key={tab}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                      tab === 'Solid' // Currently hardcoded to Solid for MVP
                        ? 'bg-[#404040] text-white shadow-sm'
                        : 'text-[#a3a3a3] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="px-4 flex-1 overflow-y-auto">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4 bg-white rounded-lg p-1">
                    <input 
                      type="text" 
                      value={frames[activeFrameIndex]?.backgroundColor || '#d4f5f5'}
                      readOnly
                      className="flex-1 bg-transparent text-black text-sm px-2 font-mono uppercase"
                    />
                  </div>

                  {/* Sub-tabs for Colors */}
                  <div className="flex gap-4 mb-4 border-b border-[#262626] pb-2">
                    <button className="text-white text-xs font-medium border-b-2 border-white pb-2 -mb-2.5">Solid Colors</button>
                    <button className="text-[#737373] text-xs font-medium hover:text-white transition-colors">Color Palettes</button>
                  </div>

                  {/* Color Grid */}
                  <div className="space-y-4">
                    {/* Custom Picker Circle */}
                    <div className="flex gap-2 mb-4">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white ring-2 ring-blue-500/50">
                        <input 
                          type="color" // Native color wheel
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-0 cursor-pointer"
                          value={frames[activeFrameIndex]?.backgroundColor || '#d4f5f5'}
                          onChange={(e) => useFramesStore.getState().updateFrameBackgroundColor(activeFrameIndex, e.target.value)}
                        />
                      </div>
                      {/* Few recent/common colors next to wheel */}
                      {['#FF3B30', '#34C759', '#007AFF'].map(c => (
                         <button
                           key={c}
                           className="w-10 h-10 rounded-full border border-[#262626]"
                           style={{ backgroundColor: c }}
                           onClick={() => useFramesStore.getState().updateFrameBackgroundColor(activeFrameIndex, c)}
                         />
                      ))}
                    </div>

                    {/* Presets Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      {[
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
                      ].map((color) => (
                        <button
                          key={color}
                          className="h-10 rounded-full w-full hover:scale-105 transition-transform border border-transparent hover:border-white/50"
                          style={{ backgroundColor: color }}
                          onClick={() => useFramesStore.getState().updateFrameBackgroundColor(activeFrameIndex, color)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activePanel === 'uploads' && (
            <div className="flex flex-col h-full p-4">
               <h2 className="text-white font-medium mb-4">Uploads</h2>
               <div className="space-y-4">
                  <p className="text-sm text-[#737373]">Upload Project Assets</p>
                  <button
                    onClick={handleUploadClick}
                    className="w-full h-32 flex flex-col items-center justify-center bg-[#262626] rounded-lg border-2 border-dashed border-[#404040] hover:border-blue-500 hover:bg-[#333] transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#404040] flex items-center justify-center group-hover:scale-110 transition-transform mb-2">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm text-white font-medium">Upload</span>
                  </button>
                  <p className="text-xs text-[#737373] text-center">
                    Upload a screenshot of dimension 1320px X 2868px
                  </p>
                </div>
            </div>
          )}
        </aside>
        
        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Editor Canvas with Frame Cards */}
          <EditorCanvas
            frames={frames}
            activeFrameIndex={activeFrameIndex}
            onSelectFrame={handleSelectFrame}
            onAddFrame={addFrame}
            onDuplicateFrame={duplicateFrame}
            onDeleteFrame={removeFrame}
            onMoveFrame={moveFrame}
            zoom={zoom}
            activePanel={activePanel}
          />
          
          {/* Bottom Timeline */}
          <FrameTimeline
            totalFrames={frames.length}
            activeFrameIndex={activeFrameIndex}
            dimensions={dimensions}
            zoom={zoom}
            onSelectFrame={setActiveFrame}
            onSetZoom={setZoom}
          />
        </div>
      </div>
      
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
}
