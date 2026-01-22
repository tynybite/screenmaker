'use client';

import React from 'react';
import { 
    Smartphone, 
    Type, 
    Image,
    Palette, 
    Maximize2,
    Languages
} from 'lucide-react';

type SidebarItem = 'devices' | 'text' | 'image' | 'background' | 'resize' | 'translate';

interface IconSidebarProps {
    activeItem: SidebarItem;
    onItemChange: (item: SidebarItem) => void;
}

const SIDEBAR_ITEMS: { id: SidebarItem; icon: React.ElementType; label: string }[] = [
    { id: 'devices', icon: Smartphone, label: 'Devices' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'image', icon: Image, label: 'Image' },
    { id: 'background', icon: Palette, label: 'Background' },
    { id: 'resize', icon: Maximize2, label: 'Resize' },
    { id: 'translate', icon: Languages, label: 'Translate' },
];

export const IconSidebar = ({ activeItem, onItemChange }: IconSidebarProps) => {
    return (
        <aside className="w-16 bg-[#0a0a0a] border-r border-[#262626] flex flex-col items-center py-4 gap-1">
            {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem === item.id;
                
                return (
                    <button
                        key={item.id}
                        onClick={() => onItemChange(item.id)}
                        className={`
                            w-12 h-12 rounded-xl flex items-center justify-center transition-all
                            group relative
                            ${isActive 
                                ? 'bg-[#1a1a1a] text-white' 
                                : 'text-[#737373] hover:text-white hover:bg-[#141414]'
                            }
                        `}
                        title={item.label}
                    >
                        <Icon className="w-5 h-5" />
                        
                        {/* Tooltip */}
                        <div className="absolute left-full ml-2 px-2 py-1 bg-[#262626] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                            {item.label}
                        </div>
                        
                        {/* Active indicator */}
                        {isActive && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-blue-500 rounded-r" />
                        )}
                    </button>
                );
            })}
        </aside>
    );
};

export type { SidebarItem };
