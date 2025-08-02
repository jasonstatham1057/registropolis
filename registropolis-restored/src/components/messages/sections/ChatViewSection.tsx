
import React from 'react';
import ChatContent from '../ChatContent';
import { ChatItemProps } from '../ChatItem';
import { GroupChatProps } from '../../groups/GroupChat';
import { Message } from '@/types/messageTypes';

interface ChatViewSectionProps {
  selectedChat: string | null;
  messages: Message[];
  isContactTyping: boolean;
  selectedChatData?: ChatItemProps;
  selectedGroupData?: GroupChatProps;
  onBackClick: () => void;
  onSendMessage: (message: string) => void;
  onEditMessage: (id: string, content: string) => void;
  onDeleteMessage: (id: string) => void;
  onReplyToMessage: (id: string) => void;
  onReaction: (messageId: string, reaction: string) => void;
  showCreateGroup: () => void;
  showJoinGroup: () => void;
  isMobile?: boolean;
}

const ChatViewSection: React.FC<ChatViewSectionProps> = ({
  selectedChat,
  messages,
  isContactTyping,
  selectedChatData,
  selectedGroupData,
  onBackClick,
  onSendMessage,
  onEditMessage,
  onDeleteMessage,
  onReplyToMessage,
  onReaction,
  showCreateGroup,
  showJoinGroup,
  isMobile = false
}) => {
  return (
    <div className={`${isMobile && !selectedChat ? 'hidden' : 'flex-1'} h-full flex overflow-hidden`}>
      <ChatContent
        selectedChat={selectedChat}
        messages={messages}
        isContactTyping={isContactTyping}
        selectedChatData={selectedChatData}
        selectedGroupData={selectedGroupData}
        onBackClick={onBackClick}
        onSendMessage={onSendMessage}
        onEditMessage={onEditMessage}
        onDeleteMessage={onDeleteMessage}
        onReplyToMessage={onReplyToMessage}
        onReaction={onReaction}
        showCreateGroup={showCreateGroup}
        showJoinGroup={showJoinGroup}
        showBackButton={isMobile}
      />
    </div>
  );
};

export default ChatViewSection;
