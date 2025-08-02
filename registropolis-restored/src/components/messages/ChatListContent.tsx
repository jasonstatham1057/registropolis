
import React from 'react';
import { MessageSquare, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ChatItem, { ChatItemProps } from './ChatItem';
import GroupChat, { GroupChatProps } from '../groups/GroupChat';
import ChatGridItem from './ChatGridItem';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ChatListContentProps {
  chats: ChatItemProps[];
  groups: GroupChatProps[];
  selectedChat: string | null;
  selectChat: (chatId: string, isGroup?: boolean) => void;
  viewMode: 'list' | 'grid';
  activeTab: 'personal' | 'groups';
  setActiveTab: (tab: 'personal' | 'groups') => void;
}

const ChatListContent: React.FC<ChatListContentProps> = ({
  chats,
  groups,
  selectedChat,
  selectChat,
  viewMode,
  activeTab,
  setActiveTab
}) => {
  return (
    <Tabs 
      value={activeTab} 
      onValueChange={(value) => setActiveTab(value as 'personal' | 'groups')}
      className="flex-1 flex flex-col min-h-0 overflow-hidden"
    >
      <TabsList className="grid grid-cols-2 mx-2 mt-2 flex-shrink-0">
        <TabsTrigger value="personal" className="flex gap-1 items-center">
          <MessageSquare className="h-4 w-4" />
          Chats
        </TabsTrigger>
        <TabsTrigger value="groups" className="flex gap-1 items-center">
          <Users className="h-4 w-4" />
          Groups
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="personal" className="flex-1 overflow-hidden mt-0 p-0 data-[state=active]:flex data-[state=active]:flex-col">
        <ScrollArea className="flex-1">
          <div className={`${viewMode === 'list' ? 'flex flex-col' : 'grid grid-cols-2 gap-2 p-2'}`}>
            {viewMode === 'list' ? (
              <>
                {chats.map(chat => (
                  <ChatItem 
                    key={chat.id}
                    {...chat}
                    isSelected={selectedChat === chat.id}
                    onClick={() => selectChat(chat.id)}
                  />
                ))}
              </>
            ) : (
              <>
                {chats.map(chat => (
                  <ChatGridItem 
                    key={chat.id}
                    id={chat.id}
                    name={chat.name}
                    time={chat.time}
                    unread={chat.unread}
                    imageUrl={chat.imageUrl}
                    isOnline={chat.isOnline}
                    isSelected={selectedChat === chat.id}
                    onClick={() => selectChat(chat.id)}
                  />
                ))}
              </>
            )}
          </div>
        </ScrollArea>
      </TabsContent>
      
      <TabsContent value="groups" className="flex-1 overflow-hidden mt-0 p-0 data-[state=active]:flex data-[state=active]:flex-col">
        <ScrollArea className="flex-1">
          <div className={`${viewMode === 'list' ? 'flex flex-col' : 'grid grid-cols-2 gap-2 p-2'}`}>
            {viewMode === 'list' ? (
              <>
                {groups.map(group => (
                  <GroupChat 
                    key={group.id}
                    {...group}
                    isSelected={selectedChat === group.id}
                    onClick={() => selectChat(group.id, true)}
                  />
                ))}
              </>
            ) : (
              <>
                {groups.map(group => (
                  <ChatGridItem
                    key={group.id}
                    id={group.id}
                    name={group.name}
                    time={group.time}
                    unread={group.unread}
                    imageUrl={group.imageUrl}
                    memberCount={group.memberCount}
                    isGroup={true}
                    isSelected={selectedChat === group.id}
                    onClick={() => selectChat(group.id, true)}
                  />
                ))}
              </>
            )}
          </div>
        </ScrollArea>
      </TabsContent>
    </Tabs>
  );
};

export default ChatListContent;
