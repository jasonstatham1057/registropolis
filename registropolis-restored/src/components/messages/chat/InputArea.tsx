
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Mic, Send, Smile, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InputAreaProps {
  onSendMessage: (message: string) => void;
}

const InputArea = ({ onSendMessage }: InputAreaProps) => {
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="border-t border-border bg-card shadow-sm z-10 py-2 px-3 flex-shrink-0">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Plus className="h-5 w-5" />
        </Button>
        
        <div className="relative flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            className="w-full border rounded-md p-2 min-h-[40px] max-h-[120px] resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Type a message..."
            rows={1}
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-2 top-1/2 -translate-y-1/2"
          >
            <Smile className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full"
          onClick={handleSendMessage}
        >
          {message.trim() === '' ? (
            <Mic className="h-5 w-5" />
          ) : (
            <Send className="h-5 w-5 text-primary" />
          )}
        </Button>
      </div>
    </Card>
  );
};

export default InputArea;
