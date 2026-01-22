'use client';

import React from 'react';
import { Download, Share2, ChevronDown } from 'lucide-react';

export const EditorHeader = ({ onExport }: { onExport?: () => void }) => {
    return (
        <header className="h-14 bg-[#0a0a0a] border-b border-[#262626] flex items-center justify-between px-4">
            {/* Left: Logo */}
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-white font-semibold text-sm">ScreenMaker</span>
            </div>

            {/* Center: Project Name */}
            <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-[#1a1a1a] transition-colors">
                    <span className="text-white text-sm font-medium">Untitled Project</span>
                    <ChevronDown className="w-4 h-4 text-[#737373]" />
                </button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-[#a3a3a3] hover:text-white hover:bg-[#1a1a1a] transition-colors text-sm">
                    <Share2 className="w-4 h-4" />
                    Share
                </button>
                <button 
                    onClick={onExport}
                    className="flex items-center gap-2 px-4 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export
                </button>
            </div>
        </header>
    );
};
