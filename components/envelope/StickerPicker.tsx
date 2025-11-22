'use client';

interface StickerPickerProps {
  onStickerSelect: (emoji: string) => void;
}

const stickerCategories = [
  {
    name: 'Hearts',
    stickers: ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'],
  },
  {
    name: 'Stars',
    stickers: ['⭐', '🌟', '✨', '💫', '⭐️', '🌟', '✨', '💫'],
  },
  {
    name: 'Celebration',
    stickers: ['🎉', '🎊', '🎈', '🎁', '🎀', '🎂', '🍰', '🥳'],
  },
  {
    name: 'Holiday',
    stickers: ['🎄', '🎅', '🎁', '❄️', '☃️', '🦌', '🔔', '🕯️'],
  },
  {
    name: 'Nature',
    stickers: ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🌿', '🍀'],
  },
  {
    name: 'Fun',
    stickers: ['😊', '😍', '🥰', '😘', '🤗', '🎭', '🎪', '🎨'],
  },
];

export function StickerPicker({ onStickerSelect }: StickerPickerProps) {
  return (
    <div className="space-y-4">
      {stickerCategories.map((category) => (
        <div key={category.name}>
          <h4 className="text-xs font-medium text-gray-500 mb-2">{category.name}</h4>
          <div className="flex flex-wrap gap-2">
            {category.stickers.map((emoji, index) => (
              <button
                key={`${category.name}-${index}`}
                onClick={() => onStickerSelect(emoji)}
                className="w-12 h-12 text-2xl bg-gray-50 rounded-xl flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                aria-label={`Select ${emoji} sticker`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

