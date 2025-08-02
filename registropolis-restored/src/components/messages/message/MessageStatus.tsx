
import React from 'react';

interface MessageStatusProps {
  status: 'sent' | 'delivered' | 'read' | 'error';
}

const MessageStatus: React.FC<MessageStatusProps> = ({ status }) => {
  switch (status) {
    case 'read':
      return <span className="text-blue-400">✓✓</span>;
    case 'delivered':
      return <span>✓✓</span>;
    case 'sent':
      return <span>✓</span>;
    case 'error':
      return <span className="text-red-400">!</span>;
    default:
      return null;
  }
};

export default MessageStatus;
