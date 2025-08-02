
import React from 'react';

interface ReplyPreviewProps {
  repliedToMessage: {
    id: string;
    content: string;
    sender: 'user' | 'contact';
    senderName?: string;
  };
  isOwnMessage: boolean;
}

const ReplyPreview: React.FC<ReplyPreviewProps> = ({ 
  repliedToMessage,
  isOwnMessage 
}) => {
  return (
    <div 
      className={`text-xs px-3 py-1 mb-1 rounded-t-lg ${
        isOwnMessage ? 'bg-primary/20 text-right' : 'bg-accent/50'
      } max-w-full overflow-hidden`}
    >
      <div className="text-muted-foreground">
        Replying to: {repliedToMessage.sender === 'user' ? 'You' : repliedToMessage.senderName || 'Contact'}
      </div>
      <div className="truncate">{repliedToMessage.content}</div>
    </div>
  );
};

export default ReplyPreview;
