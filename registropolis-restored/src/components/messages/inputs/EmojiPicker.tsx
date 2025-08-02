
import React from 'react';
import { Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  disabled?: boolean;
}

const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect, disabled = false }) => {
  // Simplified emoji picker for demo
  const emojis = ['😊', '👍', '❤️', '🎉', '😂', '🔥', '👋', '🙏', '🤔', '👀'];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full" disabled={disabled}>
          <Smile className="h-5 w-5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-2">
        <div className="grid grid-cols-5 gap-2">
          {emojis.map(emoji => (
            <Button
              key={emoji}
              variant="ghost"
              className="h-10 w-10 p-0 text-xl"
              onClick={() => onEmojiSelect(emoji)}
              disabled={disabled}
            >
              {emoji}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default EmojiPicker;
