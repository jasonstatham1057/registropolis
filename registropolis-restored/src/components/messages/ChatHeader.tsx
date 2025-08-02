
import React from 'react';
import { ChevronLeft, Search, User, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ChatHeaderProps {
  name: string;
  chatId: string;
  imageUrl?: string;
  isOnline?: boolean;
  isGroup?: boolean;
  memberCount?: number;
  onBackClick?: () => void; // Make this optional
  onSearchToggle: () => void;
  onViewProfile: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  name,
  chatId,
  imageUrl,
  isOnline,
  isGroup = false,
  memberCount,
  onBackClick,
  onSearchToggle,
  onViewProfile
}) => {
  const getStatusText = () => {
    if (isGroup) {
      return `${memberCount || 0} members`;
    }
    return isOnline ? 'Online' : 'Offline';
  };

  return (
    <div className="flex items-center justify-between p-3 border-b border-border bg-card">
      <div className="flex items-center space-x-3">
        {onBackClick && (
          <Button 
            variant="ghost" 
            size="icon"
            className="md:hidden" 
            onClick={onBackClick}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        )}
        
        <div className="flex items-center space-x-3" onClick={onViewProfile}>
          <Avatar className="h-10 w-10 cursor-pointer">
            <AvatarImage src={imageUrl} />
            <AvatarFallback className="bg-primary/10 text-primary">
              {name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div>
            <h3 className="font-medium text-sm leading-none mb-1">{name}</h3>
            <span className="text-xs text-muted-foreground">
              {getStatusText()}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-1">
        <Button variant="ghost" size="icon" onClick={onSearchToggle}>
          <Search className="h-4 w-4" />
        </Button>
        
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ChatHeader;
