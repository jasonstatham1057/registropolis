
import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useSidebar } from '@/context/SidebarContext';

const SearchBar: React.FC = () => {
  const { sidebarTransitionClass } = useSidebar();
  
  return (
    <div className={`p-3 border-b border-border flex-shrink-0 ${sidebarTransitionClass}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input 
          placeholder="Search chats" 
          className="pl-9"
        />
      </div>
    </div>
  );
};

export default SearchBar;
