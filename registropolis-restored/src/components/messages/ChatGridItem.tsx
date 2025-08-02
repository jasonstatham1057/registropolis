
import React from 'react';
import { Users } from 'lucide-react';

interface ChatGridItemProps {
  id: string;
  name: string;
  time: string;
  unread?: number;
  imageUrl?: string;
  isOnline?: boolean;
  memberCount?: number;
  isGroup?: boolean;
  isSelected: boolean;
  onClick: () => void;
}

const ChatGridItem: React.FC<ChatGridItemProps> = ({
  name,
  time,
  unread = 0,
  imageUrl,
  isOnline,
  memberCount,
  isGroup = false,
  isSelected,
  onClick
}) => {
  return (
    <div 
      className={`p-3 rounded-lg cursor-pointer flex flex-col items-center text-center hover:bg-accent transition-colors ${isSelected ? 'bg-accent' : ''}`}
      onClick={onClick}
    >
      <div className="relative mb-2">
        {imageUrl ? (
          <div className="w-14 h-14 rounded-full overflow-hidden">
            <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            {isGroup ? (
              <Users className="h-6 w-6 text-primary" />
            ) : (
              <span className="text-xl font-medium text-primary">
                {name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        )}
        {isOnline && !isGroup && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
        )}
        {unread > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xs text-primary-foreground">{unread}</span>
          </div>
        )}
      </div>
      <h3 className="font-medium text-sm truncate w-full">{name}</h3>
      {isGroup ? (
        <p className="text-xs text-muted-foreground truncate w-full">{memberCount} members</p>
      ) : (
        <p className="text-xs text-muted-foreground truncate w-full">{time}</p>
      )}
    </div>
  );
};

export default ChatGridItem;
