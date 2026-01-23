'use client';

import React, { useRef, useEffect, useState } from 'react';
import { RotateCw, Maximize2, Move } from 'lucide-react';

interface TransformControlsProps {
  scale: number;
  rotation: number;
  x?: number; // New prop
  y?: number; // New prop
  canvasScale: number; 
  onTransformChange: (transform: { scale?: number; rotation?: number; x?: number; y?: number }) => void;
  onDelete?: () => void;
  children: React.ReactNode;
}

export const TransformControls = ({
  scale,
  rotation,
  x = 0,
  y = 0,
  canvasScale = 1,
  onTransformChange,
  onDelete,
  children,
}: TransformControlsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    startScale: number;
    startRotation: number;
    startXPos: number;
    startYPos: number;
    mode: 'resize' | 'rotate' | 'move' | null;
  }>({ startX: 0, startY: 0, startScale: 1, startRotation: 0, startXPos: 0, startYPos: 0, mode: null });

  // Handle Resize Drag
  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startScale: scale,
      startRotation: rotation,
      startXPos: x,
      startYPos: y,
      mode: 'resize',
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Handle Rotate Drag
  const handleRotateStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startScale: scale,
      startRotation: rotation,
      startXPos: x,
      startYPos: y,
      mode: 'rotate',
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Handle Move Drag
  const handleMoveStart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent parent clicks
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startScale: scale,
      startRotation: rotation,
      startXPos: x,
      startYPos: y,
      mode: 'move',
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragRef.current.mode || !containerRef.current) return;

    const { startX, startY, startScale, startRotation, startXPos, startYPos, mode } = dragRef.current;
    
    if (mode === 'move') {
      const deltaX = (e.clientX - startX) / canvasScale;
      const deltaY = (e.clientY - startY) / canvasScale;
      onTransformChange({ x: startXPos + deltaX, y: startYPos + deltaY });
    } else if (mode === 'resize') {
      // Simple distance-based scaling from center
      const centerX = containerRef.current.getBoundingClientRect().left + containerRef.current.offsetWidth / 2;
      const centerY = containerRef.current.getBoundingClientRect().top + containerRef.current.offsetHeight / 2;
      
      const startDist = Math.hypot(startX - centerX, startY - centerY);
      const currentDist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      
      const scaleFactor = currentDist / startDist;
      const newScale = Math.max(0.2, Math.min(3, startScale * scaleFactor));
      
      onTransformChange({ scale: newScale });
    } else if (mode === 'rotate') {
      // Rotation based on angle from center
      const centerX = containerRef.current.getBoundingClientRect().left + containerRef.current.offsetWidth / 2;
      const centerY = containerRef.current.getBoundingClientRect().top + containerRef.current.offsetHeight / 2;
      
      // Simpler approach: Delta x maps to rotation for standard feel
      const deltaX = e.clientX - startX;
      const newRotation = startRotation - deltaX;
      
      onTransformChange({ rotation: newRotation });
    }
  };

  const handleMouseUp = () => {
    dragRef.current.mode = null;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleStyle = "absolute w-6 h-6 bg-white border border-gray-200 rounded-full shadow-md flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-gray-50 text-blue-600 z-50";

  return (
    <div 
      className="relative flex items-center justify-center group"
      ref={containerRef}
      style={{
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotation}deg)`,
        transformOrigin: 'center center',
        transition: dragRef.current.mode ? 'none' : 'transform 0.1s ease-out',
        cursor: 'move'
      }}
      onMouseDown={handleMoveStart}
    >
      {/* Content (Device) */}
      <div className="relative z-10 select-none pointer-events-none">
        {children}
      </div>

      {/* Selection Border (Around Content) */}
      <div className="absolute inset-0 border-2 border-blue-500 rounded-3xl pointer-events-none z-20" />

      {/* Resize Handle (Bottom Right) */}
      <div 
        className={`${handleStyle}`}
        style={{ 
          bottom: -15, 
          right: -15,
          transform: `scale(${1/scale})`, 
        }}
        onMouseDown={handleResizeStart}
        title="Resize"
      >
        <Maximize2 className="w-3 h-3 rotate-90" />
      </div>

      {/* Rotate Handle (Bottom Center) */}
      <div 
        className={`${handleStyle}`}
        style={{ 
          bottom: -40, 
          left: '50%',
          marginLeft: -12,
          transform: `scale(${1/scale})`,
        }}
        onMouseDown={handleRotateStart}
        title="Rotate"
      >
        <RotateCw className="w-3 h-3" />
      </div>

      {/* Delete Button (Top Right) */}
      {onDelete && (
        <div
          className="absolute w-6 h-6 bg-red-500 border border-red-600 rounded-full shadow-md flex items-center justify-center cursor-pointer hover:bg-red-600 text-white z-50"
          style={{
            top: -12,
            right: -12,
            transform: `scale(${1/scale})`,
          }}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
      )}
    </div>
  );
};
