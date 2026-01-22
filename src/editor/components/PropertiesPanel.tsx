'use client';

import React from 'react';
import type { SidebarItem } from './IconSidebar';
import { useEditorStore } from '../store';
import { LayoutType } from '../types';
import { CheckCircle } from 'lucide-react';

interface PropertiesPanelProps {
    activePanel: SidebarItem;
    onUploadClick?: () => void;
}

import { DEVICE_FRAMES } from '@/lib/devices/frames';

// Devices Panel
const DevicesContent = () => {
    const { device, setDevice } = useEditorStore();

    return (
        <div className="space-y-3">
            {DEVICE_FRAMES.map((d) => (
                <button
                    key={d.id}
                    onClick={() => setDevice(d.id)}
                    className={`w-full p-3 rounded-lg border text-left transition-all flex items-center justify-between ${
                        device.type === d.id
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-[#262626] hover:border-[#404040]'
                    }`}
                >
                    <div className="flex items-center gap-3">
                        {/* Color swatch */}
                        <div 
                            className="w-4 h-4 rounded-full border border-white/20"
                            style={{ backgroundColor: d.colorVariants[0]?.colorHex || '#333' }}
                        />
                        <div>
                            <span className={`text-sm font-medium ${device.type === d.id ? 'text-white' : 'text-[#a3a3a3]'}`}>
                                {d.name}
                            </span>
                            <span className="text-xs text-[#525252] block mt-0.5">
                                {d.dimensions.width}×{d.dimensions.height}
                            </span>
                        </div>
                    </div>
                    {device.type === d.id && <CheckCircle className="w-4 h-4 text-blue-500" />}
                </button>
            ))}
        </div>
    );
};

// Text Panel
const TextContent = () => {
    const { text, updateText } = useEditorStore();

    return (
        <div className="space-y-4">
            <div>
                <label className="text-xs font-medium text-[#737373] block mb-2">Headline</label>
                <input
                    type="text"
                    value={text.title}
                    onChange={(e) => updateText({ title: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[#262626] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter headline..."
                />
            </div>
            <div>
                <label className="text-xs font-medium text-[#737373] block mb-2">Subheadline</label>
                <textarea
                    value={text.subtitle}
                    onChange={(e) => updateText({ subtitle: e.target.value })}
                    rows={3}
                    className="w-full bg-[#1a1a1a] border border-[#262626] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Enter subheadline..."
                />
            </div>
            <div>
                <label className="text-xs font-medium text-[#737373] block mb-2">Font Size</label>
                <input
                    type="range"
                    min="16"
                    max="48"
                    defaultValue="28"
                    className="w-full accent-blue-500"
                />
            </div>
            <div>
                <label className="text-xs font-medium text-[#737373] block mb-2">Text Color</label>
                <div className="flex gap-2 flex-wrap">
                    {['#ffffff', '#000000', '#3b82f6', '#ef4444', '#22c55e', '#f59e0b'].map((color) => (
                        <button
                            key={color}
                            onClick={() => updateText({ color })}
                            className={`w-8 h-8 rounded-lg border-2 transition-all ${
                                text.color === color ? 'border-white scale-110' : 'border-transparent'
                            }`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Image Panel
const ImageContent = ({ onUploadClick }: { onUploadClick?: () => void }) => {
    return (
        <div className="space-y-4">
            <div 
                onClick={onUploadClick}
                className="border-2 border-dashed border-[#262626] rounded-xl p-8 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer"
            >
                <div className="w-14 h-14 rounded-full bg-[#1a1a1a] flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">📷</span>
                </div>
                <p className="text-sm text-white font-medium">Upload Screenshot</p>
                <p className="text-xs text-[#525252] mt-1">PNG, JPG up to 10MB</p>
            </div>
            <div className="text-xs text-[#525252] text-center">
                Tip: Use app screenshots at native resolution for best quality
            </div>
        </div>
    );
};

// Background Panel
const BackgroundContent = () => {
    const { background, setBackground } = useEditorStore();
    
    const solidColors = [
        '#ffffff', '#f8fafc', '#1e293b', '#0f172a', 
        '#fef2f2', '#fef3c7', '#dcfce7', '#dbeafe',
        '#f3e8ff', '#fce7f3', '#ecfeff', '#f1f5f9'
    ];
    
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    ];

    return (
        <div className="space-y-5">
            <div>
                <h4 className="text-xs font-medium text-[#737373] mb-3">Solid Colors</h4>
                <div className="grid grid-cols-4 gap-2">
                    {solidColors.map((color) => (
                        <button
                            key={color}
                            onClick={() => setBackground({ type: 'solid', value: color })}
                            className={`w-full aspect-square rounded-lg border-2 transition-all ${
                                background.value === color && background.type === 'solid' 
                                    ? 'border-blue-500 ring-2 ring-blue-500/30' 
                                    : 'border-[#262626] hover:border-[#404040]'
                            }`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>
            <div>
                <h4 className="text-xs font-medium text-[#737373] mb-3">Gradients</h4>
                <div className="grid grid-cols-2 gap-2">
                    {gradients.map((grad, i) => (
                        <button
                            key={i}
                            onClick={() => setBackground({ type: 'gradient', value: grad })}
                            className={`w-full h-16 rounded-lg border-2 transition-all ${
                                background.value === grad 
                                    ? 'border-blue-500 ring-2 ring-blue-500/30' 
                                    : 'border-[#262626] hover:border-[#404040]'
                            }`}
                            style={{ background: grad }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Resize Panel
const ResizeContent = () => {
    const { layout, setLayout, setDimensions } = useEditorStore();
    const presets = [
        { id: 'TOP_TEXT' as LayoutType, name: 'App Store', width: 1290, height: 2796, desc: 'iPhone 15 Pro Max' },
        { id: 'BOTTOM_TEXT' as LayoutType, name: 'Google Play', width: 1080, height: 1920, desc: 'Standard Phone' },
        { id: 'LEFT_TEXT' as LayoutType, name: 'Feature Graphic', width: 1024, height: 500, desc: 'Play Store Banner' },
        { id: 'NO_TEXT' as LayoutType, name: 'Social Media', width: 1080, height: 1080, desc: 'Instagram Square' },
    ];

    return (
        <div className="space-y-3">
            <p className="text-xs text-[#525252] mb-4">Choose export size preset</p>
            {presets.map((preset) => (
                <button
                    key={preset.id}
                    onClick={() => {
                        setLayout(preset.id);
                        setDimensions(preset.width, preset.height);
                    }}
                    className={`w-full p-3 rounded-lg border text-left transition-all ${
                        layout === preset.id
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-[#262626] hover:border-[#404040]'
                    }`}
                >
                    <div className="flex justify-between items-center">
                        <span className={`text-sm font-medium ${layout === preset.id ? 'text-white' : 'text-[#a3a3a3]'}`}>
                            {preset.name}
                        </span>
                        <span className="text-xs text-[#525252]">{preset.width}×{preset.height}</span>
                    </div>
                    <span className="text-xs text-[#525252]">{preset.desc}</span>
                </button>
            ))}
        </div>
    );
};

// Translate Panel
const TranslateContent = () => {
    const languages = [
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'es', name: 'Spanish', flag: '🇪🇸' },
        { code: 'fr', name: 'French', flag: '🇫🇷' },
        { code: 'de', name: 'German', flag: '🇩🇪' },
        { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
        { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    ];

    return (
        <div className="space-y-4">
            <p className="text-xs text-[#525252]">Translate your text to multiple languages</p>
            <div className="space-y-2">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        className="w-full p-3 rounded-lg border border-[#262626] hover:border-[#404040] text-left transition-all flex items-center gap-3"
                    >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="text-sm text-[#a3a3a3]">{lang.name}</span>
                    </button>
                ))}
            </div>
            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                Translate All
            </button>
        </div>
    );
};

const PANEL_CONTENT: Record<SidebarItem, { title: string; component: React.FC<{ onUploadClick?: () => void }> }> = {
    devices: { title: 'Devices', component: DevicesContent },
    text: { title: 'Text', component: TextContent },
    image: { title: 'Image', component: ImageContent },
    background: { title: 'Background', component: BackgroundContent },
    resize: { title: 'Resize', component: ResizeContent },
    translate: { title: 'Translate', component: TranslateContent },
};

export const PropertiesPanel = ({ activePanel, onUploadClick }: PropertiesPanelProps) => {
    const { title, component: Content } = PANEL_CONTENT[activePanel];

    return (
        <aside className="w-72 bg-[#0a0a0a] border-l border-[#262626] flex flex-col">
            {/* Panel Header */}
            <div className="h-12 border-b border-[#262626] flex items-center px-4">
                <span className="text-white font-medium text-sm">{title}</span>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-y-auto p-4">
                <Content onUploadClick={onUploadClick} />
            </div>
        </aside>
    );
};
