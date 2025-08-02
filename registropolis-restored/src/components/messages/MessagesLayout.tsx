
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import ChatInterface from '@/components/chat/ChatInterface';
import MessageList from '@/components/messages/MessageList';
import WelcomeScreen from '@/components/messages/WelcomeScreen';
import { useMessagesLayout } from '@/hooks/messages/useMessagesLayout';

interface MessagesLayoutProps {
  selectedChat: string | null;
  setSelectedChat: (chatId: string | null) => void;
  chats: any[];
}

const MessagesLayout: React.FC<MessagesLayoutProps> = ({
  selectedChat,
  setSelectedChat,
  chats
}) => {
  const { isMobileView } = useMessagesLayout();
  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  const handleBackToList = () => {
    setSelectedChat(null);
  };

  return (
    <div className="flex h-full overflow-hidden">
      <div className={`${selectedChat && isMobileView ? 'hidden' : 'flex'} w-full md:w-80 lg:w-96 flex-col border-r border-border bg-card/95 backdrop-blur-sm`}>
        <MessageList 
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          isMobileView={isMobileView}
        />
      </div>
      
      <div className={`${!selectedChat && isMobileView ? 'hidden' : 'flex'} flex-1 flex flex-col h-full bg-card/95 backdrop-blur-sm`}>
        {selectedChat ? (
          <ChatInterface 
            contact={{
              id: selectedChatData?.id || '',
              name: selectedChatData?.name || '',
              imageUrl: selectedChatData?.imageUrl,
              isOnline: selectedChatData?.isOnline || false,
              lastSeen: selectedChatData?.lastSeen,
            }}
            onBackClick={isMobileView ? handleBackToList : undefined}
          />
        ) : (
          <WelcomeScreen />
        )}
      </div>
    </div>
  );
};

export default MessagesLayout;
