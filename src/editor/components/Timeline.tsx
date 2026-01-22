'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useEditorStore } from '../store';

interface TimelineProps {
    activeFrameIndex: number;
    onFrameSelect: (index: number) => void;
}

export const Timeline = ({ activeFrameIndex, onFrameSelect }: TimelineProps) => {
    const { screenshots, addScreenshot, removeScreenshot } = useEditorStore();
    
    // Ensure at least 1 frame exists
    const frames = screenshots.length > 0 ? screenshots : [undefined];

    return (
        <div className="h-24 bg-[#0a0a0a] border-t border-[#262626] flex items-center px-4 gap-3 overflow-x-auto">
            {/* Frames */}
            {frames.map((screenshot, index) => (
                <button
                    key={index}
                    onClick={() => onFrameSelect(index)}
                    className={`
                        relative flex-shrink-0 w-14 h-[60px] rounded-lg border-2 transition-all
                        group overflow-hidden
                        ${activeFrameIndex === index 
                            ? 'border-blue-500 ring-2 ring-blue-500/30' 
                            : 'border-[#262626] hover:border-[#404040]'
                        }
                    `}
                >
                    {/* Frame content */}
                    <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
                        {screenshot ? (
                            <img src={screenshot} alt="" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-[10px] text-[#525252]">Empty</div>
                        )}
                    </div>
                    
                    {/* Frame number */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[10px] text-white text-center py-0.5">
                        {index + 1}
                    </div>

                    {/* Delete on hover (only if more than 1 frame) */}
                    {frames.length > 1 && (
                        <div 
                            className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => {
                                e.stopPropagation();
                                removeScreenshot(index);
                            }}
                        >
                            <Trash2 className="w-3 h-3 text-white" />
                        </div>
                    )}
                </button>
            ))}

            {/* Add Frame Button */}
            <button
                onClick={() => addScreenshot('')}
                className="flex-shrink-0 w-14 h-[60px] rounded-lg border-2 border-dashed border-[#262626] hover:border-[#404040] flex items-center justify-center transition-colors"
            >
                <Plus className="w-5 h-5 text-[#525252]" />
            </button>
        </div>
    );
};
