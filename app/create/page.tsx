'use client';

import { useState, useRef, useCallback } from 'react';
import { ColorPicker } from '@/components/envelope/ColorPicker';
import { StickerPicker } from '@/components/envelope/StickerPicker';
import { TextEditor } from '@/components/envelope/TextEditor';
import { DrawingCanvas } from '@/components/envelope/DrawingCanvas';
import { ImageUpload } from '@/components/envelope/ImageUpload';
import { EnvelopePreview } from '@/components/envelope/EnvelopePreview';

export type EnvelopeColor = 'red' | 'gold' | 'blue' | 'purple' | 'green' | 'pink' | 'orange';
export type Tool = 'color' | 'sticker' | 'text' | 'draw' | 'image' | null;

export interface Sticker {
  id: string;
  emoji: string;
  x: number;
  y: number;
}

export interface TextElement {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
}

export interface DrawingPath {
  points: Array<{ x: number; y: number }>;
  color: string;
  width: number;
}

export default function CreateEnvelopePage() {
  const [envelopeColor, setEnvelopeColor] = useState<EnvelopeColor>('red');
  const [activeTool, setActiveTool] = useState<Tool>(null);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [textElements, setTextElements] = useState<TextElement[]>([]);
  const [drawings, setDrawings] = useState<DrawingPath[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleColorChange = (color: EnvelopeColor) => {
    setEnvelopeColor(color);
    setActiveTool(null);
  };

  const handleStickerSelect = (emoji: string) => {
    setSelectedSticker(emoji);
    setActiveTool('sticker');
  };

  const handleStickerPlace = useCallback((x: number, y: number) => {
    if (selectedSticker) {
      setStickers(prev => [...prev, {
        id: `sticker-${Date.now()}`,
        emoji: selectedSticker,
        x,
        y,
      }]);
      setSelectedSticker(null);
      setActiveTool(null);
    }
  }, [selectedSticker]);

  const handleTextAdd = (text: string, x: number, y: number) => {
    setTextElements(prev => [...prev, {
      id: `text-${Date.now()}`,
      text,
      x,
      y,
      fontSize: 24,
    }]);
    setActiveTool(null);
  };

  const handleDrawingComplete = (path: DrawingPath) => {
    setDrawings(prev => [...prev, path]);
  };

  const [currentDrawingPath, setCurrentDrawingPath] = useState<DrawingPath | null>(null);
  const [drawingColor, setDrawingColor] = useState('#000000');
  const [drawingWidth, setDrawingWidth] = useState(3);

  const handleDrawingStart = (x: number, y: number) => {
    setCurrentDrawingPath({
      points: [{ x, y }],
      color: drawingColor,
      width: drawingWidth,
    });
  };

  const handleDrawingMove = (x: number, y: number) => {
    if (currentDrawingPath) {
      setCurrentDrawingPath(prev => prev ? {
        ...prev,
        points: [...prev.points, { x, y }],
      } : null);
    }
  };

  const handleDrawingEnd = () => {
    if (currentDrawingPath && currentDrawingPath.points.length > 1) {
      setDrawings(prev => [...prev, currentDrawingPath]);
    }
    setCurrentDrawingPath(null);
  };

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setActiveTool(null);
  };

  const handleSave = () => {
    // Save envelope design
    console.log('Saving envelope:', {
      color: envelopeColor,
      stickers,
      textElements,
      drawings,
      uploadedImage,
    });
    // TODO: Implement save logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Create Envelope</h1>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            Save Envelope
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto pb-24">
        {/* Envelope Preview Area */}
        <div className="px-4 pt-6">
          <EnvelopePreview
            ref={previewRef}
            color={envelopeColor}
            stickers={stickers}
            textElements={textElements}
            drawings={drawings}
            uploadedImage={uploadedImage}
            onStickerPlace={handleStickerPlace}
            onTextPlace={handleTextAdd}
            activeTool={activeTool}
            selectedSticker={selectedSticker}
            onDrawingStart={handleDrawingStart}
            onDrawingMove={handleDrawingMove}
            onDrawingEnd={handleDrawingEnd}
            currentDrawingPath={currentDrawingPath}
          />
        </div>

        {/* Tools Panel */}
        <div className="mt-6 px-4 space-y-4">
          {/* Color Picker */}
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-lg">🎨</span> Envelope Color
            </h3>
            <ColorPicker
              selectedColor={envelopeColor}
              onColorChange={handleColorChange}
            />
          </div>

          {/* Sticker Picker */}
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-lg">✨</span> Add Stickers
            </h3>
            <StickerPicker
              onStickerSelect={handleStickerSelect}
            />
          </div>

          {/* Text Editor */}
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-lg">💬</span> Add Message
            </h3>
            <TextEditor
              onTextAdd={(text) => setActiveTool('text')}
              isActive={activeTool === 'text'}
            />
          </div>

          {/* Drawing Tool */}
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-lg">🖌️</span> Draw & Doodle
            </h3>
            <DrawingCanvas
              isActive={activeTool === 'draw'}
              onToggle={() => setActiveTool(activeTool === 'draw' ? null : 'draw')}
              color={drawingColor}
              brushSize={drawingWidth}
              onColorChange={setDrawingColor}
              onBrushSizeChange={setDrawingWidth}
            />
          </div>

          {/* Image Upload */}
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="text-lg">📷</span> Add Photo
            </h3>
            <ImageUpload
              onImageUpload={handleImageUpload}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

