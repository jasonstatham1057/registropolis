
import { Users } from 'lucide-react';

const EmptyStateMessage = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full">
      <Users className="h-10 w-10 text-muted-foreground mb-4" />
      <p className="text-lg text-muted-foreground">
        Select a chat to start messaging
      </p>
    </div>
  );
};

export default EmptyStateMessage;
