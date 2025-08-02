
import React from 'react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';

interface MessageSchedulerProps {
  date: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  onSchedule: () => void;
  disabled: boolean;
}

const MessageScheduler: React.FC<MessageSchedulerProps> = ({ 
  date, 
  onDateSelect, 
  onSchedule, 
  disabled 
}) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Calendar className="h-5 w-5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <div className="p-3">
          <h3 className="font-medium mb-2">Schedule message</h3>
          <CalendarComponent
            mode="single"
            selected={date}
            onSelect={onDateSelect}
            initialFocus
            className="rounded-md border"
          />
          <Button 
            onClick={onSchedule}
            disabled={disabled}
            className="w-full mt-3"
          >
            Schedule
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default MessageScheduler;
