'use client';

import React, { useState, useRef } from 'react';
import { useEditorStore } from '@/editor/store';
import { GeneratorCanvas } from '@/editor/components/GeneratorCanvas';
import { EditorHeader } from '@/editor/components/EditorHeader';
import { IconSidebar, SidebarItem } from '@/editor/components/IconSidebar';
import { PropertiesPanel } from '@/editor/components/PropertiesPanel';
import { Timeline } from '@/editor/components/Timeline';
import { Minus, Plus } from 'lucide-react';
import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';

export default function StudioPage() {
    const editorState = useEditorStore();
    const { updateScreenshot } = editorState;
    
    // UI State
    const [activePanel, setActivePanel] = useState<SidebarItem>('devices');
    const [activeFrameIndex, setActiveFrameIndex] = useState(0);
    const [zoom, setZoom] = useState(75);
    
    // Refs
    const canvasRefs = useRef<(HTMLDivElement | null)[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleExport = async () => {
        const ref = canvasRefs.current[activeFrameIndex];
        if (!ref) return;

        try {
            // Export at full resolution
            const dataUrl = await toPng(ref);
            saveAs(dataUrl, `screenshot-${activeFrameIndex + 1}.png`);
        } catch (err) {
            console.error('Export failed:', err);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const url = URL.createObjectURL(file);
            updateScreenshot(activeFrameIndex, url);
            e.target.value = '';
        }
    };

    // Ensure at least some frames exist
    const frameCount = Math.max(editorState.screenshots.length, 5);
    const frames = Array.from({ length: frameCount }, (_, i) => editorState.screenshots[i]);

    return (
        <div className="w-screen h-screen bg-[#141414] flex flex-col overflow-hidden">
            {/* Header */}
            <EditorHeader onExport={handleExport} />

            <div className="flex-1 flex overflow-hidden">
                {/* Icon Sidebar */}
                <IconSidebar 
                    activeItem={activePanel} 
                    onItemChange={setActivePanel} 
                />

                {/* Main Canvas Area - Horizontal Scroll */}
                <main className="flex-1 overflow-hidden relative bg-[#1a1a1a]">
                    {/* Horizontal Scroll Container */}
                    <div className="absolute inset-0 overflow-x-auto overflow-y-hidden flex items-center">
                        <div 
                            className="flex gap-8 px-12 py-8"
                        >
                            {frames.map((screenshot, index) => {
                                // Calculate scale to fit preview ~400px height
                                // Base dimensions are usually e.g. 1290x2796
                                const baseHeight = editorState.dimensions?.height || 2796;
                                const PREVIEW_HEIGHT = 500;
                                const baseScale = PREVIEW_HEIGHT / baseHeight;
                                const finalScale = baseScale * (zoom / 100);

                                // We need to render the canvas at FULL size, but scale it down visually
                                const w = editorState.dimensions?.width || 1290;
                                const h = editorState.dimensions?.height || 2796;

                                return (
                                    <div 
                                        key={index}
                                        onClick={() => setActiveFrameIndex(index)}
                                        className={`flex-shrink-0 cursor-pointer transition-all duration-200 origin-center ${
                                            activeFrameIndex === index 
                                                ? 'ring-2 ring-blue-500 ring-offset-4 ring-offset-[#1a1a1a]' 
                                                : 'opacity-80 hover:opacity-100'
                                        }`}
                                        style={{
                                            width: w * finalScale,
                                            height: h * finalScale,
                                            position: 'relative',
                                        }}
                                    >
                                        <div style={{ transform: `scale(${finalScale})`, transformOrigin: 'top left', width: w, height: h }}>
                                            {/* Wrapper to capture ref (only for export really, but we iterate later) */}
                                            {/* For export, we might need a separate hidden container if we want full res without scale transform issues 
                                                Actually html-to-image handles transform logic, but sometimes better to export unscaled.
                                                For now let's just make the preview look right.
                                            */}
                                            <div ref={el => { canvasRefs.current[index] = el }}>
                                                <GeneratorCanvas 
                                                    state={editorState} 
                                                    screenshot={screenshot}
                                                />
                                            </div>
                                        </div>
                                        
                                        {/* Overlay to block interaction on the scaled canvas (so clicks go to parent) */}
                                        <div className="absolute inset-0 z-20" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Bottom Zoom Controls */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-[#0a0a0a] rounded-full px-4 py-2 border border-[#262626]">
                        {/* Page Indicator */}
                        <div className="flex items-center gap-1.5 pr-3 border-r border-[#262626]">
                            {frames.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveFrameIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                        activeFrameIndex === i ? 'bg-blue-500 w-4' : 'bg-[#404040] hover:bg-[#525252]'
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Zoom Controls */}
                        <button 
                            onClick={() => setZoom(z => Math.max(25, z - 10))}
                            className="w-7 h-7 flex items-center justify-center text-[#737373] hover:text-white transition-colors"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        
                        <input
                            type="range"
                            min="25"
                            max="150"
                            value={zoom}
                            onChange={(e) => setZoom(Number(e.target.value))}
                            className="w-24 accent-blue-500"
                        />
                        
                        <span className="text-xs text-[#737373] w-10 text-center">{zoom}%</span>
                        
                        <button 
                            onClick={() => setZoom(z => Math.min(150, z + 10))}
                            className="w-7 h-7 flex items-center justify-center text-[#737373] hover:text-white transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </main>

                {/* Properties Panel */}
                <PropertiesPanel 
                    activePanel={activePanel} 
                    onUploadClick={handleUploadClick}
                />
            </div>

            {/* Timeline */}
            <Timeline 
                activeFrameIndex={activeFrameIndex}
                onFrameSelect={setActiveFrameIndex}
            />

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
