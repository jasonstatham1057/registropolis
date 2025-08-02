
import React from 'react';

interface MessageReactionDisplayProps {
  reactions: { emoji: string; count: number; users?: {id: string, name: string, avatar?: string}[] }[];
}

const MessageReactionDisplay: React.FC<MessageReactionDisplayProps> = ({ reactions }) => {
  return (
    <div className="flex flex-wrap gap-1 mt-1 justify-end">
      {reactions.map((reaction, index) => (
        <div 
          key={`${reaction.emoji}-${index}`}
          className="bg-background text-foreground text-xs rounded-full px-2 py-0.5 flex items-center gap-1 shadow-sm hover:shadow-md transition-shadow duration-200"
          title={reaction.users?.map(user => user.name).join(', ')}
        >
          <span>{reaction.emoji}</span>
          <span>{reaction.count}</span>
        </div>
      ))}
    </div>
  );
};

export default MessageReactionDisplay;
