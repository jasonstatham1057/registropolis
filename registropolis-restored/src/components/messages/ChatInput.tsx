
import React, { useState, KeyboardEvent, ChangeEvent } from 'react';
import { Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

// Import our new components
import EmojiPicker from './inputs/EmojiPicker';
import AttachmentMenu from './inputs/AttachmentMenu';
import MessageScheduler from './inputs/MessageScheduler';
import AttachmentsList from './inputs/AttachmentsList';
import MessageTextarea from './inputs/MessageTextarea';
import SendButton from './inputs/SendButton';

export interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onStartTyping: () => void;
  onStopTyping: () => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ 
  onSendMessage,
  onStartTyping,
  onStopTyping,
  disabled = false
}) => {
  const [message, setMessage] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && !isSubmitting) {
        sendMessage();
      }
    }
  };

  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    // Notify when user starts typing
    if (e.target.value.length === 1) {
      onStartTyping();
    }
    // Notify when user stops typing
    if (e.target.value.length === 0) {
      onStopTyping();
    }
  };

  const sendMessage = () => {
    if ((message.trim() || attachments.length > 0) && !disabled) {
      setIsSubmitting(true);
      
      try {
        // In a real app, you would handle file uploads here
        // For now, just mention the attachments in the message
        let finalMessage = message.trim();
        
        if (attachments.length > 0) {
          const attachmentText = attachments.map(file => file.name).join(', ');
          finalMessage += finalMessage ? `\n[Attachments: ${attachmentText}]` : `[Attachments: ${attachmentText}]`;
          
          // Show toast for attachment (simulating upload)
          toast({
            title: "Attachments included",
            description: `${attachments.length} file(s) would be uploaded in a real app`,
          });
        }
        
        onSendMessage(finalMessage);
        setMessage('');
        setAttachments([]);
        onStopTyping();
      } catch (error) {
        console.error("Error sending message:", error);
        toast({
          variant: "destructive",
          title: "Failed to send message",
          description: "Please try again later"
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleFileSelection = (files: File[]) => {
    if (disabled) return;
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    if (disabled) return;
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleScheduleSend = () => {
    if (disabled || isSubmitting) return;
    if ((!message.trim() && attachments.length === 0) || !date) return;
    
    toast({
      title: "Message scheduled",
      description: `Your message will be sent on ${format(date, 'PPP')}`,
    });
    
    setMessage('');
    setAttachments([]);
    setDate(undefined);
  };

  const handleEmojiClick = (emoji: string) => {
    if (disabled) return;
    setMessage(prev => prev + emoji);
  };

  const hasContent = message.trim() || attachments.length > 0;

  return (
    <div className="p-3 border-t border-border">
      <AttachmentsList 
        attachments={attachments}
        onRemove={removeAttachment}
      />
      
      <div className="flex items-end gap-2">
        <EmojiPicker onEmojiSelect={handleEmojiClick} disabled={disabled} />
        
        <AttachmentMenu onFileSelect={handleFileSelection} disabled={disabled} />
        
        <MessageTextarea
          value={message}
          onChange={handleMessageChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={disabled ? "Chat temporarily unavailable..." : "Type a message..."}
        />
        
        <MessageScheduler
          date={date}
          onDateSelect={setDate}
          onSchedule={handleScheduleSend}
          disabled={!hasContent || !date || disabled || isSubmitting}
        />
        
        <Button variant="ghost" size="icon" className="rounded-full" disabled={disabled}>
          <Mic className="h-5 w-5 text-muted-foreground" />
        </Button>
        
        <SendButton
          onClick={sendMessage}
          disabled={!hasContent || disabled || isSubmitting}
          isLoading={isSubmitting}
        />
      </div>
    </div>
  );
};

export default ChatInput;
