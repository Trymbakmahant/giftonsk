'use client';

import type { EnvelopeColor } from '@/app/create/page';

interface ColorPickerProps {
  selectedColor: EnvelopeColor;
  onColorChange: (color: EnvelopeColor) => void;
}

const colors: { value: EnvelopeColor; name: string; gradient: string }[] = [
  { value: 'red', name: 'Red', gradient: 'from-red-500 to-red-600' },
  { value: 'gold', name: 'Gold', gradient: 'from-yellow-400 to-yellow-500' },
  { value: 'blue', name: 'Blue', gradient: 'from-blue-500 to-blue-600' },
  { value: 'purple', name: 'Purple', gradient: 'from-purple-500 to-purple-600' },
  { value: 'green', name: 'Green', gradient: 'from-green-500 to-green-600' },
  { value: 'pink', name: 'Pink', gradient: 'from-pink-500 to-pink-600' },
  { value: 'orange', name: 'Orange', gradient: 'from-orange-500 to-orange-600' },
];

export function ColorPicker({ selectedColor, onColorChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {colors.map((color) => (
        <button
          key={color.value}
          onClick={() => onColorChange(color.value)}
          className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${color.gradient} shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg ${
            selectedColor === color.value
              ? 'ring-4 ring-offset-2 ring-purple-400 scale-110'
              : ''
          }`}
          aria-label={color.name}
        >
          {selectedColor === color.value && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-xl">✓</span>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

