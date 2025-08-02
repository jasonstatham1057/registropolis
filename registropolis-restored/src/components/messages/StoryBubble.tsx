
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export interface StoryBubbleProps {
  imageUrl: string;
  name: string;
  isYou?: boolean;
  hasUnviewed?: boolean;
  onClick: () => void;
}

const StoryBubble: React.FC<StoryBubbleProps> = ({
  imageUrl,
  name,
  isYou = false,
  hasUnviewed = false,
  onClick
}) => {
  return (
    <div 
      className="flex flex-col items-center gap-1 cursor-pointer" 
      onClick={onClick}
      data-testid="story-bubble"
    >
      <div className={cn(
        "relative",
        hasUnviewed ? "before:absolute before:inset-0 before:rounded-full before:border-2 before:border-primary" : ""
      )}>
        <Avatar className="w-16 h-16 border-2 border-background">
          <AvatarImage src={imageUrl} alt={name} className="object-cover" />
          <AvatarFallback>{name.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        {isYou && (
          <div className="absolute bottom-0 right-0 rounded-full bg-primary text-xs text-primary-foreground px-1">
            You
          </div>
        )}
      </div>
      <span className="text-xs font-medium truncate max-w-16">{name}</span>
    </div>
  );
};

export default StoryBubble;
