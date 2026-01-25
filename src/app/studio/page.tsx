'use client';

// ============================================================================
// STUDIO PAGE - Multi-Frame Canvas Editor
// ============================================================================

import React, { useRef, useCallback, useState, useEffect } from 'react';
import { 
  Download, 
  Undo2, 
  Redo2, 
  Upload,
  LayoutTemplate,
  Keyboard,
  Smartphone,
  Palette,
  Image as ImageIcon,
  FolderOpen,
  Edit2,
  Tablet,
  Monitor
} from 'lucide-react';
import { ProjectManagerDialog } from '@/studio/components/ProjectManagerDialog';
import { StorageService } from '@/store/storage.store';
import { useStore } from 'zustand';

// Stores
import { useFramesStore } from '@/store';

// Components
import { EditorCanvas, FrameTimeline } from '@/studio/components';
import { 
  TemplatesPanel,
  TextPanel,
  ElementsPanel, 
  BackgroundPanel,
  UploadsPanel 
} from '@/studio/components/sidebar';


// ============================================================================
// SIDEBAR ICONS
// ============================================================================

const SIDEBAR_ITEMS = [
  { id: 'templates', icon: LayoutTemplate, label: 'Templates' },
  { id: 'text', icon: Keyboard, label: 'Text' },
  { id: 'elements', icon: Smartphone, label: 'Device' },
  { id: 'background', icon: Palette, label: 'Background' },
  { id: 'uploads', icon: ImageIcon, label: 'Uploads' },
] as const;

type SidebarItem = typeof SIDEBAR_ITEMS[number]['id'];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

import { ExportDialog } from '@/studio/components/ExportDialog';
import { generateExport } from '@/studio/utils/export-generator';

export default function StudioPage() {
  // Config
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State
  const [activePanel, setActivePanel] = useState<SidebarItem | null>('templates');
  const [textPanelMode, setTextPanelMode] = useState<'insert' | 'edit'>('insert');
  const [isStorePreview, setIsStorePreview] = useState(false);
  const [isTimelineCollapsed, setIsTimelineCollapsed] = useState(false);
  const [isProjectManagerOpen, setIsProjectManagerOpen] = useState(false);
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  
  // Frames Store
  const {
    frames,
    activeFrameIndex,
    dimensions,
    projectId,
    projectName,
    setProjectName,
    saveProject,
    loadProject,
    createNewProject,
    setActiveFrame,
    addFrame,
    duplicateFrame,
    removeFrame,
    moveFrame,
    zoom,
    setZoom,
    syncStyles,
    viewMode,
    setViewMode,

    applyAutoLayout,
  } = useFramesStore();

  // Temporal State (Undo/Redo)
  // @ts-ignore - zundo adds temporal to the store
  const { undo, redo, pastStates, futureStates } = useStore((useFramesStore as any).temporal, (state: any) => state);
  
  // ============================================================================
  // HANDLERS
  // ============================================================================
  
  const handleSelectFrame = useCallback((index: number, context: 'text' | 'device' | 'background' | 'uploads') => {
    setActiveFrame(index);
    
    // Context-sensitive panel switching
    if (context === 'text') {
      setActivePanel('text');
      setTextPanelMode('edit'); // Switch to edit mode when clicking text on canvas
    } else if (context === 'device') {
      setActivePanel('elements');
    } else if (context === 'background') {
      setActivePanel('background');
    } else {
      setActivePanel('uploads');
    }
  }, [setActiveFrame]);

  const handleExport = useCallback(() => {
    setIsExportDialogOpen(true);
  }, []);

  const handleRunExport = async (selectedSizes: any[]) => {
    try {
      setIsExporting(true);
      await generateExport(frames, selectedSizes, projectName);
      setIsExportDialogOpen(false);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to generate export. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };
  
  const handleSyncStyles = useCallback(() => {
    syncStyles(activeFrameIndex);
  }, [activeFrameIndex, syncStyles]);

  const [layoutPattern, setLayoutPattern] = useState<'center' | 'alternating'>('center');
  const handleAutoLayout = useCallback(() => {
    const nextPattern = layoutPattern === 'center' ? 'alternating' : 'center';
    setLayoutPattern(nextPattern);
    applyAutoLayout(nextPattern);
  }, [layoutPattern, applyAutoLayout]);

  // ============================================================================
  // EFFECTS
  // ============================================================================

  // Initial Load
  useEffect(() => {
    // Try to load most recent project
    const projects = StorageService.listProjects();
    if (projects.length > 0) {
      const lastProject = StorageService.loadProject(projects[0].id);
      if (lastProject) {
        loadProject(lastProject);
      }
    } else {
      // First time user? Create a project immediately so they don't lose work
      createNewProject();
    }
  }, []);

  // Auto-Save
  useEffect(() => {
    if (frames.length > 0) {
      const timer = setTimeout(() => {
        saveProject();
      }, 1000); // 1s debounce
      return () => clearTimeout(timer);
    }
  }, [frames, projectName, saveProject]);
  
  // ============================================================================
  // RENDER
  // ============================================================================
  
  return (
    <div className="w-screen h-screen bg-[#0a0a0a] flex flex-col overflow-hidden text-white font-sans antialiased selection:bg-indigo-500/30">
      {/* Header */}
      <header className="h-14 bg-[#141414] border-b border-[#262626] flex items-center justify-between px-4 z-50 relative">
        <div className="flex items-center gap-3">
          {/* Projects Button */}
          <button 
            onClick={() => setIsProjectManagerOpen(true)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#262626] text-gray-400 hover:text-white transition-colors"
            title="My Projects"
          >
             <FolderOpen className="w-5 h-5" />
          </button>

          <div className="w-px h-6 bg-[#262626]" />

          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-md flex items-center justify-center text-xs font-bold shadow-lg shadow-indigo-500/20">
              S
            </div>
            <span className="text-white font-semibold tracking-tight hidden sm:block">ScreenMaker</span>
            <span className="text-[#333] text-xl font-light hidden sm:block">/</span>
            
            {/* Editable Title */}
            <div className="relative group">
              {isEditingTitle ? (
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  onBlur={() => setIsEditingTitle(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                  autoFocus
                  className="bg-[#262626] text-white text-sm px-2 py-0.5 rounded outline-none border border-indigo-500 min-w-[150px]"
                />
              ) : (
                <button
                  onClick={() => setIsEditingTitle(true)}
                  className="text-[#e5e5e5] text-sm hover:bg-[#262626] px-2 py-0.5 rounded transition-colors flex items-center gap-2 group-hover:text-white"
                >
                  {projectName}
                  <Edit2 className="w-3 h-3 opacity-0 group-hover:opacity-50" />
                </button>
              )}
            </div>
            {/* View Mode Switcher */}
            <div className="h-6 w-px bg-[#262626] mx-2" />
            <div className="flex bg-[#0a0a0a] rounded-lg border border-[#262626] p-0.5">
              <button
                onClick={() => setViewMode('phone')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'phone' ? 'bg-[#262626] text-white' : 'text-[#737373] hover:text-white'
                }`}
                title="Phone View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('tablet-7')}
                className={`p-1.5 rounded-md transition-colors flex items-center gap-1 ${
                  viewMode === 'tablet-7' ? 'bg-[#262626] text-white' : 'text-[#737373] hover:text-white'
                }`}
                title="7-inch Tablet"
              >
                <Tablet className="w-4 h-4" />
                <span className="text-[10px] font-medium">7"</span>
              </button>
               <button
                onClick={() => setViewMode('tablet-10')}
                className={`p-1.5 rounded-md transition-colors flex items-center gap-1 ${
                  viewMode === 'tablet-10' ? 'bg-[#262626] text-white' : 'text-[#737373] hover:text-white'
                }`}
                title="10-inch Tablet"
              >
                <Tablet className="w-4 h-4" />
                <span className="text-[10px] font-medium">10"</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <div className="flex bg-[#0a0a0a] rounded-lg border border-[#262626] p-0.5">
            <button 
              onClick={() => undo()}
              disabled={pastStates.length === 0}
              className="p-1.5 rounded-md hover:bg-[#262626] disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-[#737373] hover:text-white"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => redo()}
              disabled={futureStates.length === 0}
              className="p-1.5 rounded-md hover:bg-[#262626] disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-[#737373] hover:text-white"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="w-px h-6 bg-[#262626] mx-2" />
          
          {/* Export */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-1.5 bg-white text-black hover:bg-gray-200 rounded-lg text-sm font-semibold transition-colors shadow-xl shadow-white/5"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Icon Sidebar */}
        <aside className="w-16 bg-[#141414] border-r border-[#262626] flex flex-col items-center py-4 gap-3 z-40">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                // Toggle logic
                if (activePanel === item.id) {
                    setActivePanel(null);
                } else {
                    setActivePanel(item.id);
                    if (item.id === 'text') {
                        setTextPanelMode('insert'); 
                    }
                }
              }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative ${
                activePanel === item.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 scale-105'
                  : 'text-[#737373] hover:text-white hover:bg-[#262626]'
              }`}
              title={item.label}
            >
              <item.icon className={`w-5 h-5 ${activePanel === item.id ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              
              {/* Tooltip */}
              <div className="absolute left-full ml-3 px-2 py-1 bg-black border border-[#333] rounded text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            </button>
          ))}
        </aside>
        
        {/* Properties Panel (Collapsible) */}
        <aside 
            className={`
                bg-[#0a0a0a] flex flex-col overflow-hidden z-30 shadow-2xl shadow-black/50 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]
                ${activePanel ? 'w-[340px] border-r border-[#262626]' : 'w-0 border-none'}
            `}
        >
          {/* We keep content mounted but hidden when collapsed to preserve state if needed, or unmount for performance. 
              Given the dynamic width, unmounting is cleaner for "empty" state, but keeping it helps with smooth closing animations 
              if the content width is fixed. Let's unmount activePanel content ONLY if width is 0 to avoid layout thrashing during anim? 
              Actually, simply rendering based on activePanel matches the current structure.
          */}
          <div className="w-[340px] h-full flex flex-col"> {/* Fixed width container to prevent content squishing during transition */}
            {activePanel === 'templates' && <TemplatesPanel />}
            {activePanel === 'text' && (
                <TextPanel 
                mode={textPanelMode} 
                onAddText={() => {
                    setTextPanelMode('edit');
                    if (!frames[activeFrameIndex]?.text) {
                        useFramesStore.getState().updateFrameText(activeFrameIndex, 'Double click to edit');
                    }
                }}
                />
            )}
            {activePanel === 'elements' && <ElementsPanel />}
            {activePanel === 'background' && <BackgroundPanel />}
            {activePanel === 'uploads' && <UploadsPanel />}
          </div>
        </aside>
        
        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#050505] relative">
           {/* Dot Background with Blur */}
           <div className="absolute inset-0 opacity-30 pointer-events-none blur-[0.5px]" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle, #404040 1px, transparent 1px)', 
                 backgroundSize: '20px 20px' 
               }} 
           />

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
            activePanel={
              textPanelMode === 'insert' && activePanel === 'text' 
                ? 'none' 
                : (activePanel || 'none')
            }
            isStorePreview={isStorePreview}
            viewMode={viewMode}
          />
          
          {/* Bottom Timeline */}
          <FrameTimeline
            totalFrames={frames.length}
            activeFrameIndex={activeFrameIndex}
            dimensions={dimensions}
            zoom={zoom}
            isStorePreview={isStorePreview}
            isCollapsed={isTimelineCollapsed}
            onSelectFrame={setActiveFrame}
            onSetZoom={setZoom}
            onToggleStorePreview={() => setIsStorePreview(!isStorePreview)}
            onToggleCollapse={() => setIsTimelineCollapsed(!isTimelineCollapsed)}
            onSyncStyles={handleSyncStyles}
            onAutoLayout={handleAutoLayout}
          />
        </div>
      </div>

      <ProjectManagerDialog 
        isOpen={isProjectManagerOpen} 
        onClose={() => setIsProjectManagerOpen(false)} 
      />

      <ExportDialog 
        isOpen={isExportDialogOpen} 
        onClose={() => setIsExportDialogOpen(false)} 
        onExport={handleRunExport}
        isExporting={isExporting}
      />
    </div>
  );
}
