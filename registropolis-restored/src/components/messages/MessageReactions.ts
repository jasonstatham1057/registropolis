
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Reaction {
  emoji: string;
  count: number;
  users?: User[]; // User objects who reacted
}

export interface MessageReactionsState {
  [messageId: string]: Reaction[];
}

export function useMessageReactions() {
  const { toast } = useToast();
  const [messageReactions, setMessageReactions] = useState<MessageReactionsState>(() => {
    try {
      const stored = localStorage.getItem('message_reactions');
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Failed to load reactions from localStorage:', error);
      return {};
    }
  });

  // Persist reactions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('message_reactions', JSON.stringify(messageReactions));
    } catch (error) {
      console.error('Failed to save reactions to localStorage:', error);
    }
  }, [messageReactions]);

  const handleReaction = (messageId: string, reaction: string, userId: string = 'current-user', userName: string = 'You') => {
    setMessageReactions(prev => {
      const currentReactions = prev[messageId] || [];
      const existingReactionIndex = currentReactions.findIndex(r => r.emoji === reaction);
      
      let updatedReactions: Reaction[];
      
      if (existingReactionIndex >= 0) {
        // Update existing reaction
        const existingReaction = currentReactions[existingReactionIndex];
        const existingUsers = existingReaction.users || [];
        
        // Check if user already reacted
        if (!existingUsers.some(user => user.id === userId)) {
          updatedReactions = [...currentReactions];
          updatedReactions[existingReactionIndex] = {
            ...existingReaction,
            count: existingReaction.count + 1,
            users: [...existingUsers, { id: userId, name: userName }]
          };
        } else {
          // User already reacted with this emoji, no change
          return prev;
        }
      } else {
        // Add new reaction
        updatedReactions = [
          ...currentReactions, 
          { 
            emoji: reaction, 
            count: 1,
            users: [{ id: userId, name: userName }]
          }
        ];
      }
      
      return {
        ...prev,
        [messageId]: updatedReactions
      };
    });

    toast({
      title: "Reaction added",
      description: `You reacted with ${reaction}`,
    });
  };

  const getReactionsForMessage = (messageId: string): Reaction[] => {
    return messageReactions[messageId] || [];
  };

  const removeReaction = (messageId: string, reaction: string, userId: string = 'current-user') => {
    setMessageReactions(prev => {
      const currentReactions = prev[messageId] || [];
      const existingReactionIndex = currentReactions.findIndex(r => r.emoji === reaction);
      
      if (existingReactionIndex >= 0) {
        const existingReaction = currentReactions[existingReactionIndex];
        const existingUsers = existingReaction.users || [];
        
        // Find if user has reacted
        const userIndex = existingUsers.findIndex(user => user.id === userId);
        
        if (userIndex >= 0) {
          const updatedReactions = [...currentReactions];
          
          if (existingReaction.count <= 1) {
            // Remove the reaction entirely if count would be 0
            updatedReactions.splice(existingReactionIndex, 1);
          } else {
            // Remove user from the reaction and decrement count
            const updatedUsers = existingUsers.filter(user => user.id !== userId);
            updatedReactions[existingReactionIndex] = {
              ...existingReaction,
              count: existingReaction.count - 1,
              users: updatedUsers
            };
          }
          
          return {
            ...prev,
            [messageId]: updatedReactions
          };
        }
      }
      
      return prev;
    });
    
    toast({
      title: "Reaction removed",
      description: `You removed your ${reaction} reaction`,
    });
  };

  const clearAllReactions = () => {
    setMessageReactions({});
    localStorage.removeItem('message_reactions');
  };

  return { 
    handleReaction, 
    getReactionsForMessage,
    removeReaction,
    messageReactions,
    clearAllReactions
  };
}
