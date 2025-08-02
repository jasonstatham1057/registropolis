
import React from 'react';
import { ExternalLink, Calendar, MapPin, Phone, DollarSign } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type BusinessMessageType = 
  | 'product'
  | 'property'
  | 'service'
  | 'event'
  | 'job'
  | 'appointment';

export interface BusinessMessageProps {
  type: BusinessMessageType;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  price?: string;
  location?: string;
  date?: string;
  url?: string;
  details?: Record<string, string | number>;
  onButtonClick?: () => void;
  buttonText?: string;
}

const BusinessMessageTemplate: React.FC<BusinessMessageProps> = ({
  type,
  title,
  subtitle,
  imageUrl,
  price,
  location,
  date,
  url,
  details = {},
  onButtonClick,
  buttonText = "View Details"
}) => {
  
  // Type-specific badge colors
  const badgeColorMap: Record<BusinessMessageType, string> = {
    product: 'bg-blue-100 text-blue-800',
    property: 'bg-green-100 text-green-800',
    service: 'bg-purple-100 text-purple-800',
    event: 'bg-pink-100 text-pink-800',
    job: 'bg-amber-100 text-amber-800',
    appointment: 'bg-cyan-100 text-cyan-800'
  };
  
  // Type-specific icons
  const typeIcons: Record<BusinessMessageType, React.ReactNode> = {
    product: <DollarSign className="h-4 w-4" />,
    property: <MapPin className="h-4 w-4" />,
    service: <Phone className="h-4 w-4" />,
    event: <Calendar className="h-4 w-4" />,
    job: <DollarSign className="h-4 w-4" />,
    appointment: <Calendar className="h-4 w-4" />
  };

  return (
    <Card className="w-full max-w-md overflow-hidden">
      {imageUrl && (
        <div className="h-48 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover" 
          />
        </div>
      )}
      
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start">
          <div>
            <Badge className={badgeColorMap[type]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Badge>
            <h3 className="text-lg font-semibold mt-2">{title}</h3>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {price && (
            <div className="text-right">
              <span className="font-semibold">{price}</span>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          {location && (
            <div className="flex items-center text-sm">
              <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>{location}</span>
            </div>
          )}
          
          {date && (
            <div className="flex items-center text-sm">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>{date}</span>
            </div>
          )}
          
          {Object.entries(details).length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {Object.entries(details).map(([key, value]) => (
                <div key={key} className="text-sm">
                  <span className="text-muted-foreground">{key}: </span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-between">
        <Button 
          variant="default" 
          onClick={onButtonClick}
          className="w-full"
        >
          {buttonText}
        </Button>
        
        {url && (
          <Button variant="outline" size="icon" asChild className="ml-2">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default BusinessMessageTemplate;
