
import React from 'react';
import { Archive, Bell, Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import StoryBubbles from '@/components/social/StoryBubbles';
import ChatItem from './ChatItem';

interface Chat {
  id: string;
  name: string;
  message: string;
  time: string;
  unread?: number;
  imageUrl?: string;
  isOnline?: boolean;
  lastSeen?: string;
}

interface MessageListProps {
  chats: Chat[];
  selectedChat: string | null;
  onSelectChat: (chatId: string) => void;
  isMobileView: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ 
  chats, 
  selectedChat, 
  onSelectChat,
  isMobileView
}) => {
  return (
    <div className={`w-full md:w-80 lg:w-96 border-r border-border flex flex-col ${isMobileView && selectedChat ? 'hidden' : 'flex'}`}>
      {/* Header */}
      <div className="p-3 border-b border-border flex justify-between items-center bg-card">
        <h1 className="text-xl font-bold">Messages</h1>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
            <Archive className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Search */}
      <div className="px-3 py-2 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input 
            placeholder="Search chats" 
            className="pl-9 h-9"
          />
        </div>
      </div>
      
      {/* Stories */}
      <div className="px-2 pt-2 pb-1 border-b border-border">
        <StoryBubbles />
      </div>
      
      {/* Chats */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1 p-2">
          {chats.map(chat => (
            <ChatItem 
              key={chat.id}
              {...chat}
              isSelected={selectedChat === chat.id}
              onClick={() => onSelectChat(chat.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessageList;
