
import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { v4 as uuidv4 } from 'uuid';

interface MessageModalsProps {
  showCreateGroup: boolean;
  showJoinGroup: boolean;
  onCreateGroup: (groupId: string, name: string) => void;
  onJoinGroup: (groupId: string, name: string) => void;
  onCancelCreate: () => void;
  onCancelJoin: () => void;
}

const MessageModals: React.FC<MessageModalsProps> = ({
  showCreateGroup,
  showJoinGroup,
  onCreateGroup,
  onJoinGroup,
  onCancelCreate,
  onCancelJoin
}) => {
  const [newGroupName, setNewGroupName] = useState('');
  const [joinGroupCode, setJoinGroupCode] = useState('');
  const [joinGroupName, setJoinGroupName] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGroupName.trim()) {
      const groupId = uuidv4();
      onCreateGroup(groupId, newGroupName.trim());
      setNewGroupName('');
    }
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinGroupCode.trim()) {
      onJoinGroup(joinGroupCode.trim(), joinGroupName.trim() || "Joined Group");
      setJoinGroupCode('');
      setJoinGroupName('');
    }
  };

  return (
    <>
      {/* Create Group Dialog */}
      <Dialog open={showCreateGroup} onOpenChange={onCancelCreate}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create a New Group</DialogTitle>
            <DialogDescription>
              Start a conversation with multiple people by creating a group.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Group Name</Label>
                <Input
                  id="name"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  placeholder="Enter group name"
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onCancelCreate}>
                Cancel
              </Button>
              <Button type="submit" disabled={!newGroupName.trim()}>Create Group</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Join Group Dialog */}
      <Dialog open={showJoinGroup} onOpenChange={onCancelJoin}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Join a Group</DialogTitle>
            <DialogDescription>
              Enter the group code to join an existing conversation.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleJoinSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="code">Group Code</Label>
                <Input
                  id="code"
                  value={joinGroupCode}
                  onChange={(e) => setJoinGroupCode(e.target.value)}
                  placeholder="Enter group code"
                  className="col-span-3"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="joinName">Group Name (Optional)</Label>
                <Input
                  id="joinName"
                  value={joinGroupName}
                  onChange={(e) => setJoinGroupName(e.target.value)}
                  placeholder="Enter group name if known"
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onCancelJoin}>
                Cancel
              </Button>
              <Button type="submit" disabled={!joinGroupCode.trim()}>Join Group</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MessageModals;
