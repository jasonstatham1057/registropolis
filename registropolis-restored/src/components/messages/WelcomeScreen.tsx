
import React from 'react';
import { MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui/card';

const WelcomeScreen: React.FC = () => {
  return (
    <div className="flex-1 hidden md:flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-md p-8 shadow-lg bg-white/80 dark:bg-gray-900/50 backdrop-blur-sm border-opacity-40">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageSquare className="h-8 w-8 text-primary animate-float" />
        </div>
        <h2 className="text-2xl font-semibold text-center mb-4 bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
          Welcome to Buzzer
        </h2>
        <p className="text-muted-foreground text-center mb-6">
          Connect with friends, family, and colleagues in real-time. Share messages, photos, and stay connected with your community.
        </p>
        <p className="text-sm text-center text-muted-foreground">
          Select a conversation to start messaging
        </p>
      </Card>
    </div>
  );
};

export default WelcomeScreen;
