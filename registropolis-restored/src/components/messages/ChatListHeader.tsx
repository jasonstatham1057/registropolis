
import React from 'react';
import { Search, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChatListHeaderProps {
  viewMode: 'list' | 'grid';
  setViewMode: (mode: 'list' | 'grid') => void;
}

const ChatListHeader: React.FC<ChatListHeaderProps> = ({ viewMode, setViewMode }) => {
  return (
    <div className="p-4 border-b border-border flex justify-between items-center sticky top-0 z-10 bg-background flex-shrink-0">
      <h1 className="text-xl font-bold">Chats</h1>
      <div className="flex gap-2">
        <Button variant="ghost" size="icon" onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}>
          {viewMode === 'list' ? (
            <Grid className="w-5 h-5" />
          ) : (
            <List className="w-5 h-5" />
          )}
        </Button>
        <Button variant="ghost" size="icon">
          <Search className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatListHeader;
