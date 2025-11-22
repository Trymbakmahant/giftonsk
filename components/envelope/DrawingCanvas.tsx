'use client';

import { useState } from 'react';

interface DrawingCanvasProps {
  isActive: boolean;
  onToggle: () => void;
  color: string;
  brushSize: number;
  onColorChange: (color: string) => void;
  onBrushSizeChange: (size: number) => void;
}

export function DrawingCanvas({ isActive, onToggle, color, brushSize, onColorChange, onBrushSizeChange }: DrawingCanvasProps) {

  // Drawing is handled on the envelope preview itself
  // This component just provides controls

  const colors = ['#000000', '#FF0000', '#0000FF', '#00FF00', '#FFFF00', '#FF00FF', '#FFA500'];

  return (
    <div className="space-y-3">
      <button
        onClick={onToggle}
        className={`w-full px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
          isActive
            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {isActive ? 'Drawing Active - Tap to Stop' : 'Start Drawing'}
      </button>

      {isActive && (
        <div className="bg-gray-50 rounded-xl p-3 space-y-3">
          {/* Color Picker */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-2 block">Brush Color</label>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => onColorChange(c)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    color === c ? 'border-gray-800 scale-110' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>

          {/* Brush Size */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-2 block">
              Brush Size: {brushSize}px
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={brushSize}
              onChange={(e) => onBrushSizeChange(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <p className="text-xs text-gray-500">
            Draw directly on the envelope preview above
          </p>
        </div>
      )}
    </div>
  );
}

