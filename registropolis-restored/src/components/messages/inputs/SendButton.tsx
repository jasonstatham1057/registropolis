
import React from 'react';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SendButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading?: boolean;
}

const SendButton: React.FC<SendButtonProps> = ({ onClick, disabled, isLoading = false }) => {
  return (
    <Button 
      variant={disabled ? "ghost" : "default"} 
      size="icon" 
      className={cn(
        "rounded-full transition-all duration-200",
        disabled ? "opacity-50" : "hover:scale-105",
        !disabled && "bg-primary text-primary-foreground hover:bg-primary/90"
      )}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Send className="h-5 w-5" />
      )}
      <span className="sr-only">Send message</span>
    </Button>
  );
};

export default SendButton;
