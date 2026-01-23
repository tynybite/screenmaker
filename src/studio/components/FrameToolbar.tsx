'use client';

import React from 'react';
import { Plus, Copy, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

interface FrameToolbarProps {
  onAddFrame: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  canDelete: boolean;
  canAddFrame?: boolean;
}

export const FrameToolbar = ({
  onAddFrame,
  onDuplicate,
  onDelete,
  onMoveLeft,
  onMoveRight,
  canMoveLeft,
  canMoveRight,
  canDelete,
  canAddFrame = true,
}: FrameToolbarProps) => {
  const buttonBase = `
    w-7 h-7 flex items-center justify-center rounded
    transition-colors duration-150
  `;

  const activeButton = `${buttonBase} text-gray-500 hover:text-gray-900 hover:bg-gray-100 cursor-pointer`;
  const disabledButton = `${buttonBase} text-gray-300 cursor-not-allowed`;

  return (
    <div className="flex items-center gap-0.5 bg-white rounded-lg shadow-sm border border-gray-200 px-1 py-0.5">
      {/* Add */}
      <button
        onClick={(e) => { e.stopPropagation(); onAddFrame(); }}
        className={canAddFrame ? activeButton : disabledButton}
        title={canAddFrame ? "Add frame after" : "Max frames reached"}
        disabled={!canAddFrame}
      >
        <Plus className="w-4 h-4" />
      </button>

      {/* Duplicate */}
      <button
        onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
        className={activeButton}
        title="Duplicate frame"
      >
        <Copy className="w-4 h-4" />
      </button>

      {/* Delete */}
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(); }}
        className={canDelete ? activeButton : disabledButton}
        disabled={!canDelete}
        title="Delete frame"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {/* Move Left */}
      <button
        onClick={(e) => { e.stopPropagation(); onMoveLeft(); }}
        className={canMoveLeft ? activeButton : disabledButton}
        disabled={!canMoveLeft}
        title="Move left"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Move Right */}
      <button
        onClick={(e) => { e.stopPropagation(); onMoveRight(); }}
        className={canMoveRight ? activeButton : disabledButton}
        disabled={!canMoveRight}
        title="Move right"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
