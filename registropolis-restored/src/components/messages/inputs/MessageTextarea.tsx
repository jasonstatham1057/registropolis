
import React, { KeyboardEvent, ChangeEvent } from 'react';

interface MessageTextareaProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  placeholder?: string;
}

const MessageTextarea: React.FC<MessageTextareaProps> = ({ 
  value, 
  onChange, 
  onKeyDown,
  disabled = false,
  placeholder = "Type a message..."
}) => {
  return (
    <textarea
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className="flex-1 border rounded-md p-2 min-h-[40px] max-h-[120px] resize-none focus:outline-none focus:ring-1 focus:ring-primary"
      placeholder={placeholder}
      rows={1}
      disabled={disabled}
    />
  );
};

export default MessageTextarea;
