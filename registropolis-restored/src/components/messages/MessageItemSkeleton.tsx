
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const MessageItemSkeleton: React.FC = () => {
  return (
    <div className="flex items-center p-2 space-x-3">
      <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-1">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-40" />
      </div>
      <div className="flex flex-col items-end space-y-1">
        <Skeleton className="h-3 w-10" />
        <Skeleton className="h-5 w-5 rounded-full" />
      </div>
    </div>
  );
};

export default MessageItemSkeleton;
