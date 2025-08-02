
import React from 'react';
import { BadgeCheck, Briefcase } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface ChatItemProps {
  id: string;
  name: string;
  message?: string;
  time: string;
  unread?: number;
  imageUrl?: string;
  isOnline?: boolean;
  businessInfo?: string;
  businessType?: string;
  verified?: boolean;
  onClick: () => void;
  isSelected?: boolean;
}

const ChatItem: React.FC<ChatItemProps> = ({
  name,
  message,
  time,
  unread = 0,
  imageUrl,
  isOnline = false,
  businessInfo,
  businessType,
  verified = false,
  onClick,
  isSelected = false
}) => {
  // Business type to color mapping
  const businessTypeColors: Record<string, string> = {
    restaurant: 'bg-orange-100 text-orange-800',
    taxi: 'bg-yellow-100 text-yellow-800',
    event: 'bg-purple-100 text-purple-800',
    job: 'bg-blue-100 text-blue-800',
    marketplace: 'bg-green-100 text-green-800',
    realestate: 'bg-red-100 text-red-800',
    service: 'bg-indigo-100 text-indigo-800',
    default: 'bg-primary/10 text-primary-foreground'
  };

  const businessColor = businessType ? businessTypeColors[businessType] || businessTypeColors.default : businessTypeColors.default;

  return (
    <div 
      className={`flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors duration-200 ${isSelected ? 'bg-accent' : ''}`}
      onClick={onClick}
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-full overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-primary/10 flex items-center justify-center">
              <span className="text-xl font-semibold text-primary">
                {name.charAt(0)}
              </span>
            </div>
          )}
        </div>
        {isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline">
          <div className="flex items-center">
            <h3 className={`font-medium truncate ${unread > 0 ? 'font-semibold' : ''}`}>{name}</h3>
            {verified && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <BadgeCheck className="h-4 w-4 text-primary ml-1" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Verified Business</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
          <span className={`text-xs ${unread > 0 ? 'text-primary font-medium' : 'text-muted-foreground'} ml-2 whitespace-nowrap`}>
            {time}
          </span>
        </div>
        
        {businessInfo && (
          <div className="flex items-center gap-1 mt-0.5">
            <Briefcase className="h-3 w-3 text-muted-foreground" />
            <p className={`text-xs px-1.5 py-0.5 rounded-sm inline-block max-w-[170px] truncate ${businessColor}`}>
              {businessInfo}
            </p>
          </div>
        )}
        
        {message && (
          <p className={`text-sm ${unread > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'} truncate mt-0.5`}>
            {message}
          </p>
        )}
      </div>
      
      {unread > 0 && (
        <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
          <span className="text-xs text-primary-foreground">{unread}</span>
        </div>
      )}
    </div>
  );
};

export default ChatItem;
