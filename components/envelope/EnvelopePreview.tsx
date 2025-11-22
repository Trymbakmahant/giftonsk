'use client';

import { forwardRef, useRef, useEffect, useState } from 'react';
import type { EnvelopeColor, Sticker, TextElement, DrawingPath, Tool } from '@/app/create/page';

interface EnvelopePreviewProps {
  color: EnvelopeColor;
  stickers: Sticker[];
  textElements: TextElement[];
  drawings: DrawingPath[];
  uploadedImage: string | null;
  onStickerPlace: (x: number, y: number) => void;
  onTextPlace: (text: string, x: number, y: number) => void;
  activeTool: Tool;
  selectedSticker: string | null;
  onDrawingStart?: (x: number, y: number) => void;
  onDrawingMove?: (x: number, y: number) => void;
  onDrawingEnd?: () => void;
  currentDrawingPath?: DrawingPath | null;
}

const colorMap: Record<EnvelopeColor, string> = {
  red: 'from-red-500 to-red-600',
  gold: 'from-yellow-400 to-yellow-500',
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
  pink: 'from-pink-500 to-pink-600',
  orange: 'from-orange-500 to-orange-600',
};

export const EnvelopePreview = forwardRef<HTMLDivElement, EnvelopePreviewProps>(
  ({ color, stickers, textElements, drawings, uploadedImage, onStickerPlace, onTextPlace, activeTool, selectedSticker, onDrawingStart, onDrawingMove, onDrawingEnd, currentDrawingPath }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw all saved paths
      drawings.forEach(path => {
        if (path.points.length < 2) return;
        ctx.beginPath();
        ctx.strokeStyle = path.color;
        ctx.lineWidth = path.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.moveTo(path.points[0].x, path.points[0].y);
        for (let i = 1; i < path.points.length; i++) {
          ctx.lineTo(path.points[i].x, path.points[i].y);
        }
        ctx.stroke();
      });

      // Draw current path if drawing
      if (currentDrawingPath && currentDrawingPath.points.length >= 2) {
        ctx.beginPath();
        ctx.strokeStyle = currentDrawingPath.color;
        ctx.lineWidth = currentDrawingPath.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.moveTo(currentDrawingPath.points[0].x, currentDrawingPath.points[0].y);
        for (let i = 1; i < currentDrawingPath.points.length; i++) {
          ctx.lineTo(currentDrawingPath.points[i].x, currentDrawingPath.points[i].y);
        }
        ctx.stroke();
      }
    };

    updateCanvas();
    window.addEventListener('resize', updateCanvas);
    return () => window.removeEventListener('resize', updateCanvas);
  }, [drawings, currentDrawingPath]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTool === 'draw') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setIsDrawing(true);
      onDrawingStart?.(x, y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTool === 'draw' && isDrawing) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      onDrawingMove?.(x, y);
    }
  };

  const handlePointerUp = () => {
    if (activeTool === 'draw' && isDrawing) {
      setIsDrawing(false);
      onDrawingEnd?.();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool === 'sticker' && selectedSticker) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      onStickerPlace(x, y);
    } else if (activeTool === 'text') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const text = prompt('Enter your message:');
      if (text) {
        onTextPlace(text, x, y);
      }
    }
  };

    return (
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/4] max-w-sm mx-auto"
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Envelope Base */}
        <div
          className={`relative w-full h-full rounded-3xl bg-gradient-to-br ${colorMap[color]} shadow-2xl transform transition-all duration-300 hover:scale-[1.02]`}
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)',
          }}
        >
          {/* Envelope Flap */}
          <div
            className={`absolute top-0 left-0 right-0 h-[30%] bg-gradient-to-br ${colorMap[color]} rounded-t-3xl`}
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%, 0% 0%)',
              transform: 'perspective(200px) rotateX(-5deg)',
              transformOrigin: 'top',
            }}
          />

          {/* Uploaded Image */}
          {uploadedImage && (
            <div className="absolute inset-4 rounded-2xl overflow-hidden">
              <img
                src={uploadedImage}
                alt="Uploaded"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          )}

          {/* Drawing Canvas Overlay */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            style={{ mixBlendMode: 'multiply' }}
          />

          {/* Text Elements */}
          {textElements.map((textEl) => (
            <div
              key={textEl.id}
              className="absolute z-20"
              style={{
                left: `${textEl.x}px`,
                top: `${textEl.y}px`,
                fontSize: `${textEl.fontSize}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <span className="text-white font-bold drop-shadow-lg whitespace-nowrap">
                {textEl.text}
              </span>
            </div>
          ))}

          {/* Stickers */}
          {stickers.map((sticker) => (
            <div
              key={sticker.id}
              className="absolute z-20 text-4xl cursor-move hover:scale-110 transition-transform"
              style={{
                left: `${sticker.x}px`,
                top: `${sticker.y}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {sticker.emoji}
            </div>
          ))}

          {/* Placement Indicator */}
          {activeTool === 'sticker' && selectedSticker && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="text-6xl opacity-50 animate-pulse">
                {selectedSticker}
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                Tap to place sticker
              </div>
            </div>
          )}

          {activeTool === 'text' && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                Tap to add text
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
);

EnvelopePreview.displayName = 'EnvelopePreview';

