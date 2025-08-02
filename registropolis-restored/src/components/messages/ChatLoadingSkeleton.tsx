
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ChatLoadingSkeletonProps {
  isFullWidth?: boolean;
}

const ChatLoadingSkeleton: React.FC<ChatLoadingSkeletonProps> = ({ isFullWidth = false }) => {
  return (
    <div className={`flex flex-col h-full ${isFullWidth ? 'w-full' : ''}`}>
      {/* Header skeleton */}
      <div className="h-16 px-4 border-b border-border flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-5 w-40 mb-1" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      
      {/* Messages skeleton */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {Array(5).fill(0).map((_, i) => (
          <div key={i} className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
            {i % 2 !== 0 && <Skeleton className="h-8 w-8 rounded-full mr-2 flex-shrink-0" />}
            <div>
              <Skeleton className={`h-12 ${i % 2 === 0 ? 'w-64' : 'w-48'} rounded-lg`} />
              <Skeleton className="h-3 w-16 mt-1 ml-2" />
            </div>
          </div>
        ))}
      </div>
      
      {/* Input area skeleton */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 flex-1 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default ChatLoadingSkeleton;
