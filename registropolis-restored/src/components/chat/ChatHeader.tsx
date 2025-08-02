
import React from 'react';
import { 
  Phone, 
  Video, 
  MoreVertical,
  ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChatHeaderProps {
  contact: {
    id: string;
    name: string;
    imageUrl?: string;
    isOnline: boolean;
    lastSeen?: string;
  };
  onBackClick?: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ contact, onBackClick }) => {
  return (
    <div className="bg-card border-b border-border p-3 flex justify-between items-center">
      <div className="flex items-center gap-3">
        {onBackClick && (
          <Button variant="ghost" size="icon" className="md:hidden mr-1" onClick={onBackClick}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
        )}
        
        <div className="relative">
          {contact.imageUrl ? (
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src={contact.imageUrl} alt={contact.name} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-lg font-medium text-primary">
                {contact.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          {contact.isOnline && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
          )}
        </div>
        
        <div>
          <h3 className="font-medium truncate max-w-[120px] sm:max-w-none">{contact.name}</h3>
          <p className="text-xs text-muted-foreground truncate max-w-[120px] sm:max-w-none">
            {contact.isOnline ? 'Online' : `Last seen ${contact.lastSeen}`}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
          <Phone className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
          <Video className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreVertical className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatHeader;
