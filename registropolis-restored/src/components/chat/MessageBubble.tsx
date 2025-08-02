
import React from 'react';
import { format } from 'date-fns';
import { MapPin, Mic } from 'lucide-react';

interface MessageProps {
  id: string;
  content: string;
  sender: 'user' | 'contact';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'audio' | 'location';
  media?: string;
  isLastInGroup: boolean;
}

const MessageBubble: React.FC<MessageProps> = ({ 
  content, 
  sender, 
  timestamp, 
  status, 
  type, 
  media,
  isLastInGroup
}) => {
  const isUserMessage = sender === 'user';
  
  const renderContent = () => {
    switch (type) {
      case 'image':
        return (
          <div className="rounded-lg overflow-hidden mb-1">
            <img src={media} alt="Image message" className="max-w-xs" />
          </div>
        );
      case 'location':
        return (
          <div className="bg-muted rounded-lg p-3 mb-1 flex items-center gap-2">
            <MapPin className="text-primary" />
            <span>Location shared</span>
          </div>
        );
      case 'audio':
        return (
          <div className="bg-muted rounded-lg p-3 mb-1 flex items-center gap-2">
            <Mic className="text-primary" />
            <span>Voice message</span>
            <span className="text-xs text-muted-foreground">0:12</span>
          </div>
        );
      default:
        return <p>{content}</p>;
    }
  };
  
  return (
    <div className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'} mb-1`}>
      <div 
        className={`max-w-xs md:max-w-md rounded-lg px-3 py-2 ${
          isUserMessage ? 'bg-primary text-primary-foreground' : 'bg-accent'
        }`}
      >
        {renderContent()}
        <div className="flex justify-end items-center gap-1 -mt-1">
          <span className="text-xs opacity-70">
            {format(timestamp, 'h:mm a')}
          </span>
          
          {isUserMessage && isLastInGroup && (
            <span className="text-xs">
              {status === 'read' ? (
                <span className="text-blue-400">✓✓</span>
              ) : status === 'delivered' ? (
                <span>✓✓</span>
              ) : (
                <span>✓</span>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
