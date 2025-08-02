
import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'contact';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'audio' | 'location';
  media?: string;
}

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  // Function to determine if a message is the last in a group from the same sender
  const isLastInGroup = (index: number) => {
    return index === messages.length - 1 || 
      messages[index].sender !== messages[index + 1].sender;
  };
  
  return (
    <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1 bg-background/50">
      {messages.map((message, index) => (
        <MessageBubble 
          key={message.id} 
          {...message} 
          isLastInGroup={isLastInGroup(index)} 
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
