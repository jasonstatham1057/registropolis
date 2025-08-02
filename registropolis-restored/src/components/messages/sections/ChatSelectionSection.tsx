
import React from 'react';
import { ChatItemProps } from '../ChatItem';
import { GroupChatProps } from '../../groups/GroupChat';
import ChatList from '../ChatList';

interface ChatSelectionSectionProps {
  chats: ChatItemProps[];
  groups: GroupChatProps[];
  selectedChat: string | null;
  viewMode: 'list' | 'grid';
  setViewMode: (mode: 'list' | 'grid') => void;
  activeTab: 'personal' | 'groups';
  setActiveTab: (tab: 'personal' | 'groups') => void;
  onChatSelect: (chatId: string, isGroup?: boolean) => void;
  showCreateGroup: () => void;
  showJoinGroup: () => void;
  isMobile?: boolean;
}

const ChatSelectionSection: React.FC<ChatSelectionSectionProps> = ({
  chats,
  groups,
  selectedChat,
  viewMode,
  setViewMode,
  activeTab,
  setActiveTab,
  onChatSelect,
  showCreateGroup,
  showJoinGroup,
  isMobile = false
}) => {
  return (
    <div className={`${isMobile ? 'w-full' : 'w-[280px] sm:w-[320px] lg:w-[380px]'} h-full flex-shrink-0 border-r border-border bg-card/95`}>
      <ChatList
        chats={chats}
        groups={groups}
        selectedChat={selectedChat}
        selectChat={onChatSelect}
        viewMode={viewMode}
        setViewMode={setViewMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showCreateGroup={showCreateGroup}
        showJoinGroup={showJoinGroup}
        sidebarCollapsed={false}
      />
    </div>
  );
};

export default ChatSelectionSection;
