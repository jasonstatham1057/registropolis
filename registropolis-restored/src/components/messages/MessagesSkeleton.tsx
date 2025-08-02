
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const MessagesSkeleton: React.FC = () => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-background to-accent/20 overflow-hidden">
      <div className="hidden md:block w-64">
        <Skeleton className="h-full w-full" />
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-80 lg:w-96 flex-col border-r border-border bg-card/95 backdrop-blur-sm">
          <Skeleton className="h-16 w-full mb-2" />
          <Skeleton className="h-10 w-full mx-3 mb-4" />
          <Skeleton className="h-20 w-full mb-2" />
          
          <div className="px-3 space-y-3">
            {Array(6).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-md" />
            ))}
          </div>
        </div>
        
        <div className="hidden md:flex flex-1 items-center justify-center">
          <Skeleton className="h-64 w-96 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default MessagesSkeleton;
