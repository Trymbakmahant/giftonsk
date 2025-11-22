'use client';

import { useState } from 'react';

interface TextEditorProps {
  onTextAdd: (text: string) => void;
  isActive: boolean;
}

export function TextEditor({ onTextAdd, isActive }: TextEditorProps) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      onTextAdd(text.trim());
      setText('');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 transition-colors"
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAdd();
            }
          }}
        />
        <button
          onClick={handleAdd}
          disabled={!text.trim()}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
        >
          Add
        </button>
      </div>
      <p className="text-xs text-gray-500">
        {isActive ? 'Tap on the envelope to place your message' : 'Add text and tap the envelope to place it'}
      </p>
    </div>
  );
}

