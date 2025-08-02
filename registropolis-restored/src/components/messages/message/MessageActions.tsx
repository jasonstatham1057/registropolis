
import React from 'react';
import { MoreHorizontal, Reply, Trash2, Edit2, Star, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface MessageActionsProps {
  id: string;
  isOwnMessage: boolean;
  onEdit: () => void;
  onDelete: (id: string) => void;
  onReply: (id: string) => void;
  onReaction: (emoji: string) => void;
  onStar?: (id: string, star: boolean) => void;
  onShare?: (id: string) => void;
  isStarred?: boolean;
  emojis: string[];
}

const MessageActions: React.FC<MessageActionsProps> = ({
  id,
  isOwnMessage,
  onEdit,
  onDelete,
  onReply,
  onReaction,
  onStar,
  onShare,
  isStarred,
  emojis
}) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          size="sm" 
          variant="ghost" 
          className="h-6 w-6 p-0 rounded-full opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100"
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">More options</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-56 p-2" 
        side="bottom" 
        align={isOwnMessage ? "end" : "start"}
      >
        <div className="grid gap-1">
          <Button 
            size="sm"
            variant="ghost" 
            className="flex justify-start"
            onClick={() => onReply(id)}
          >
            <Reply className="mr-2 h-4 w-4" />
            Reply
          </Button>
          
          {onStar && (
            <Button 
              size="sm"
              variant="ghost" 
              className="flex justify-start"
              onClick={() => onStar(id, !isStarred)}
            >
              <Star className={`mr-2 h-4 w-4 ${isStarred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
              {isStarred ? 'Unstar' : 'Star'}
            </Button>
          )}
          
          {onShare && (
            <Button 
              size="sm"
              variant="ghost" 
              className="flex justify-start"
              onClick={() => onShare(id)}
            >
              <Share className="mr-2 h-4 w-4" />
              Share
            </Button>
          )}
          
          {isOwnMessage && (
            <>
              <Button 
                size="sm"
                variant="ghost" 
                className="flex justify-start"
                onClick={onEdit}
              >
                <Edit2 className="mr-2 h-4 w-4" />
                Edit
              </Button>
              
              <Button 
                size="sm"
                variant="ghost" 
                className="flex justify-start text-destructive"
                onClick={() => onDelete(id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </>
          )}
          
          <div className="flex flex-wrap gap-1 mt-1 pt-1 border-t">
            {emojis.map(emoji => (
              <Button 
                key={emoji} 
                size="sm" 
                variant="ghost" 
                className="h-8 w-8 p-0"
                onClick={() => onReaction(emoji)}
              >
                {emoji}
              </Button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default MessageActions;
