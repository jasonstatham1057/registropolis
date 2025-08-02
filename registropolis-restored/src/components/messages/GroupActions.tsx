
import React from 'react';
import { Plus, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GroupActionsProps {
  showCreateGroup: () => void;
  showJoinGroup: () => void;
}

const GroupActions: React.FC<GroupActionsProps> = ({ showCreateGroup, showJoinGroup }) => {
  return (
    <div className="p-2 flex gap-2 border-b border-border flex-shrink-0">
      <Button 
        variant="outline" 
        size="sm" 
        className="flex-1" 
        onClick={showCreateGroup}
      >
        <Plus className="h-4 w-4 mr-1" />
        Create Group
      </Button>
      <Button 
        variant="outline" 
        size="sm" 
        className="flex-1" 
        onClick={showJoinGroup}
      >
        <UserPlus className="h-4 w-4 mr-1" />
        Join Group
      </Button>
    </div>
  );
};

export default GroupActions;
