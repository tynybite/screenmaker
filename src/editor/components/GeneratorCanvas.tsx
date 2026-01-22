'use client';

import React from 'react';

import { EditorState } from '../types'; 
import { DEVICE_FRAMES, getDeviceById } from '@/lib/devices/frames';

// Sub-components
const TextBlock = ({ text, style, width }: { text: EditorState['text'], style: React.CSSProperties, width: number, scale: number }) => {
    if (style.width === '0') return null;
    
    // Scale text sizes relative to canvas width
    // Base size 24px for 320px width -> ratio 0.075
    const titleSize = Math.round(width * 0.06); 
    const subtitleSize = Math.round(width * 0.035);
    const marginBottom = Math.round(width * 0.02);
    const padding = Math.round(width * 0.05);

    return (
        <div 
            style={{ 
                width: '100%',
                textAlign: style.textAlign || 'center',
                padding: `0 ${padding}px`,
                flexShrink: 0,
            }}
        >
            <h1 
                className="font-bold leading-tight" 
                style={{ 
                    color: text.color, 
                    fontSize: `${titleSize}px`,
                    marginBottom: `${marginBottom}px`,
                }}
            >
                {text.title}
            </h1>
            <p 
                className="leading-relaxed" 
                style={{ 
                    color: text.color, 
                    fontSize: `${subtitleSize}px`,
                    opacity: 0.75,
                }}
            >
                {text.subtitle}
            </p>
        </div>
    );
};

const DeviceFrame = ({ 
    deviceType, 
    screenshot, 
    canvasWidth 
}: { 
    deviceType: string;
    screenshot?: string;
    canvasWidth: number;
}) => {
    // Get device config - default to iphone-17-pro
    const device = getDeviceById(deviceType) || getDeviceById('iphone-17-pro') || DEVICE_FRAMES[0];
    
    // Calculate scale to fit device within available space
    // Target: device should be about 60-70% of canvas width
    const targetWidth = canvasWidth * 0.65;
    const scale = targetWidth / device.dimensions.width;
    
    const frameWidth = device.dimensions.width * scale;
    const frameHeight = device.dimensions.height * scale;
    
    return (
        <div 
            style={{ 
                position: 'relative',
                width: frameWidth,
                height: frameHeight,
                flexShrink: 0,
            }}
        >
            {/* Screenshot (behind frame) */}
            <div
                style={{
                    position: 'absolute',
                    left: device.screenArea.x * scale,
                    top: device.screenArea.y * scale,
                    width: device.screenArea.width * scale,
                    height: device.screenArea.height * scale,
                    borderRadius: (device.screenArea.borderRadius || 40) * scale,
                    overflow: 'hidden',
                    backgroundColor: '#111',
                }}
            >
                {screenshot ? (
                    <img 
                        src={screenshot} 
                        alt="App Screenshot"
                        className="w-full h-full object-cover"
                        draggable={false}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                        <span className="text-gray-400" style={{ fontSize: `${canvasWidth * 0.03}px`}}>Screenshot</span>
                    </div>
                )}
            </div>

            {/* Device Frame SVG (on top) */}
            <img
                src={device.defaultSvgPath}
                alt={device.name}
                className="w-full h-full pointer-events-none select-none"
                draggable={false}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    zIndex: 10,
                }}
            />
        </div>
    );
};

// Main Component
export const GeneratorCanvas = ({ state, screenshot }: { state: EditorState, screenshot?: string }) => {
    // Use dimensions from state, or default to standard preview size
    const width = state.dimensions?.width || 320;
    const height = state.dimensions?.height || 580;

    // Determine background
    const bgStyle: React.CSSProperties = state.background.type === 'solid' 
        ? { backgroundColor: state.background.value }
        : { background: state.background.value };

    // Layout based on state.layout
    const isTopText = state.layout === 'TOP_TEXT';
    const isBottomText = state.layout === 'BOTTOM_TEXT';
    const isLeftText = state.layout === 'LEFT_TEXT';
    const isNoText = state.layout === 'NO_TEXT';
    
    // Calculate dynamic padding/gap based on canvas size
    const vPadding = isNoText ? 0 : Math.round(height * 0.08); // 8% vertical padding
    const rowGap = isNoText ? 0 : Math.round(height * 0.04); // 4% gap

    return (
        <div 
            className="relative overflow-hidden shadow-2xl flex"
            style={{
                width: `${width}px`,
                height: `${height}px`,
                // Note: we don't set borderRadius here for export usually, but for preview we transform: scale() so it's fine.
                // We'll trust the parent to handle preview styling (shadows/corners) if needed, 
                // but for now keeping it self-contained is safer.
                // Actually, for massive exports, shadow might be too large if pixel-based.
                // Let's keep it simple.
                ...bgStyle,
                flexDirection: isLeftText ? 'row' : 'column',
                alignItems: 'center',
                justifyContent: isNoText ? 'center' : 'flex-start',
                padding: isNoText ? '0' : `${vPadding}px 0`,
                gap: isNoText ? '0' : `${rowGap}px`,
            }}
        >
            {/* Text (Top or Left) */}
            {(isTopText || isLeftText) && !isNoText && (
                <TextBlock 
                    text={state.text} 
                    style={{ textAlign: 'center' }} 
                    width={width}
                    scale={1}
                />
            )}
            
            {/* Device Frame */}
            <DeviceFrame 
                deviceType={state.device.type}
                screenshot={screenshot} 
                canvasWidth={width}
            />

            {/* Text (Bottom) */}
            {isBottomText && (
                <TextBlock 
                    text={state.text} 
                    style={{ textAlign: 'center' }} 
                    width={width}
                    scale={1}
                />
            )}
        </div>
    );
};
