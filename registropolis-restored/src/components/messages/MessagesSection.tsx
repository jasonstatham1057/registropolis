
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useMessages } from '@/hooks/useMessages';
import { useChatsAndGroups } from '@/hooks/useChatsAndGroups';
import { useChatSelection } from '@/hooks/useChatSelection';
import { useMessageReactions } from '@/components/messages/MessageReactions';
import ChatSelectionSection from './sections/ChatSelectionSection';
import ChatViewSection from './sections/ChatViewSection';
import MessageModals from './MessageModals';
import { useIsMobile } from '@/hooks/use-mobile';

const MessagesSection: React.FC = () => {
  const { chatId } = useParams<{ chatId: string }>();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  
  // Custom hooks for managing state and functionality
  const {
    selectedChat,
    setSelectedChat,
    viewMode,
    setViewMode,
    activeTab,
    setActiveTab,
    showCreateGroup,
    setShowCreateGroup,
    showJoinGroup,
    setShowJoinGroup,
    selectChat
  } = useChatSelection();

  const {
    messages,
    isContactTyping,
    handleSendMessage,
    handleEditMessage,
    handleDeleteMessage,
    handleReplyToMessage,
    loadInitialMessages,
    handleScheduleMessage
  } = useMessages();

  const { handleReaction } = useMessageReactions();

  // Effect to load initial messages when chat ID is present in URL
  useEffect(() => {
    if (chatId) {
      console.log("URL chatId detected in MessagesSection:", chatId);
      setSelectedChat(chatId);
      loadInitialMessages(chatId);
    }
  }, [chatId, setSelectedChat, loadInitialMessages]);

  // Callback used when selecting a chat within the message section
  const onChatSelect = (chatId: string, isGroup = false) => {
    console.log("Chat selected in MessagesSection:", chatId);
    if (isGroup) {
      setActiveTab('groups');
    } else {
      setActiveTab('personal');
    }
    setSelectedChat(chatId);
    loadInitialMessages(chatId);
  };

  const {
    chats,
    groups,
    handleCreateGroup,
    handleJoinGroup
  } = useChatsAndGroups(onChatSelect);

  // Find selected chat data
  const selectedChatData = chats.find(chat => chat.id === selectedChat);
  const selectedGroupData = groups.find(group => group.id === selectedChat);

  // Group creation and joining handlers
  const onCreateGroup = (groupId: string, name: string) => {
    const newGroupId = handleCreateGroup(groupId, name);
    setShowCreateGroup(false);
    selectChat(newGroupId, true);
    loadInitialMessages(newGroupId);
    
    toast({
      title: "Group Created",
      description: `You've successfully created "${name}"`,
    });
    
    return newGroupId;
  };

  const onJoinGroup = (groupId: string, name: string) => {
    const newGroupId = handleJoinGroup(groupId, name);
    setShowJoinGroup(false);
    selectChat(newGroupId, true);
    loadInitialMessages(newGroupId);
    
    toast({
      title: "Group Joined",
      description: `You've successfully joined "${name}"`,
    });
    
    return newGroupId;
  };

  // Message sending handler
  const onSendMessage = (messageContent: string) => {
    if (selectedChat) {
      handleSendMessage(selectedChat, messageContent);
    }
  };

  // Message editing handler
  const onEditMessage = (id: string, newContent: string) => {
    if (selectedChat) {
      handleEditMessage(selectedChat, id, newContent);
    }
  };

  // Message deletion handler
  const onDeleteMessage = (id: string) => {
    if (selectedChat) {
      handleDeleteMessage(selectedChat, id);
    }
  };

  // Message reply handler
  const onReplyToMessage = (id: string) => {
    if (selectedChat) {
      handleReplyToMessage(selectedChat, id);
    }
  };

  // Type assertion to make TypeScript happy with our messages structure
  const currentMessages = selectedChat && messages[selectedChat] ? messages[selectedChat] : [];

  return (
    <div className="h-full flex overflow-hidden">
      {/* Only show the ChatSelectionSection if no chat is selected or we're not on mobile */}
      {(!selectedChat || !isMobile) && (
        <ChatSelectionSection 
          chats={chats}
          groups={groups}
          selectedChat={selectedChat}
          viewMode={viewMode}
          setViewMode={setViewMode}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onChatSelect={onChatSelect}
          showCreateGroup={() => setShowCreateGroup(true)}
          showJoinGroup={() => setShowJoinGroup(true)}
          isMobile={isMobile}
        />
      )}
      
      {/* Conditionally show the ChatViewSection based on selection */}
      <ChatViewSection 
        selectedChat={selectedChat}
        messages={currentMessages}
        isContactTyping={isContactTyping}
        selectedChatData={selectedChatData}
        selectedGroupData={selectedGroupData}
        onBackClick={() => setSelectedChat(null)}
        onSendMessage={onSendMessage}
        onEditMessage={onEditMessage}
        onDeleteMessage={onDeleteMessage}
        onReplyToMessage={onReplyToMessage}
        onReaction={handleReaction}
        showCreateGroup={() => setShowCreateGroup(true)}
        showJoinGroup={() => setShowJoinGroup(true)}
        isMobile={isMobile}
      />
      
      <MessageModals
        showCreateGroup={showCreateGroup}
        showJoinGroup={showJoinGroup}
        onCreateGroup={onCreateGroup}
        onJoinGroup={onJoinGroup}
        onCancelCreate={() => setShowCreateGroup(false)}
        onCancelJoin={() => setShowJoinGroup(false)}
      />
    </div>
  );
};

export default MessagesSection;
