
import React from 'react';
import { ChatItemProps } from './ChatItem';
import { GroupChatProps } from '../groups/GroupChat';
import { Message } from '@/types/messageTypes';
import ChatHeader from './ChatHeader';
import EmptyStateMessage from './chat/EmptyStateMessage';
import MessagesArea from './chat/MessagesArea';
import InputArea from './chat/InputArea';

interface ChatContentProps {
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
  showBackButton?: boolean;
}

const ChatContent: React.FC<ChatContentProps> = ({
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
  showBackButton = false
}) => {
  if (!selectedChat) {
    return <EmptyStateMessage />;
  }

  return (
    <div className="h-full w-full flex flex-col">
      <ChatHeader
        name={selectedGroupData?.name || selectedChatData?.name || 'Unknown'}
        chatId={selectedChat}
        imageUrl={selectedChatData?.imageUrl}
        isOnline={selectedChatData?.isOnline}
        onBackClick={showBackButton ? onBackClick : undefined}
        isGroup={!!selectedGroupData}
        memberCount={selectedGroupData?.memberCount}
        onSearchToggle={() => {}}
        onViewProfile={() => {}}
      />
      
      <div className="flex-1 overflow-hidden relative">
        <MessagesArea
          messages={messages}
          isContactTyping={isContactTyping}
          onEditMessage={onEditMessage}
          onDeleteMessage={onDeleteMessage}
          onReplyToMessage={onReplyToMessage}
          onReaction={onReaction}
        />
      </div>
      
      <InputArea onSendMessage={onSendMessage} />
    </div>
  );
};

export default ChatContent;
