
import { useEffect, useRef, useState } from 'react';
import { Message } from '@/types/messageTypes';
import { ScrollArea } from '@/components/ui/scroll-area';
import MessageBubble from '../MessageBubble';
import TypingIndicator from '../TypingIndicator';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MessagesAreaProps {
  messages: Message[];
  isContactTyping: boolean;
  onEditMessage: (id: string, content: string) => void;
  onDeleteMessage: (id: string) => void;
  onReplyToMessage: (id: string) => void;
  onReaction: (messageId: string, reaction: string) => void;
}

const MessagesArea = ({
  messages,
  isContactTyping,
  onEditMessage,
  onDeleteMessage,
  onReplyToMessage,
  onReaction
}: MessagesAreaProps) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const wasAtBottom = useRef(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior });
    }
  };

  const isNearBottom = () => {
    if (!scrollAreaRef.current) return true;
    const { scrollHeight, scrollTop, clientHeight } = scrollAreaRef.current;
    return scrollHeight - (scrollTop + clientHeight) < 100;
  };

  useEffect(() => {
    if (messages.length > 0) {
      if (wasAtBottom.current) {
        scrollToBottom('auto');
      } else {
        setShowScrollButton(true);
      }
    }
  }, [messages]);

  const handleScroll = () => {
    const atBottom = isNearBottom();
    wasAtBottom.current = atBottom;
    setShowScrollButton(!atBottom && messages.length > 0);
  };

  return (
    <div className="absolute inset-0 flex flex-col">
      <ScrollArea 
        ref={scrollAreaRef} 
        className="flex-1 px-4"
        onScrollCapture={handleScroll}
      >
        <div className="min-h-full flex flex-col justify-end py-4">
          <div className="space-y-2">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                {...message}
                isOwnMessage={message.sender === 'user'}
                onEdit={onEditMessage}
                onDelete={onDeleteMessage}
                onReply={onReplyToMessage}
                onReaction={onReaction}
              />
            ))}
          </div>
          <div ref={lastMessageRef} className="h-1" />
        </div>
      </ScrollArea>
      
      {isContactTyping && (
        <div className="absolute bottom-1 left-0 right-0 px-4 py-2 bg-gradient-to-t from-background to-transparent">
          <TypingIndicator />
        </div>
      )}

      {showScrollButton && (
        <Button
          onClick={() => scrollToBottom()}
          className="absolute bottom-4 right-4 p-2 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all"
          size="icon"
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
};

export default MessagesArea;
