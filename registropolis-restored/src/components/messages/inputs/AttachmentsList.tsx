
import React from 'react';
import { X, Image, File } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface AttachmentsListProps {
  attachments: File[];
  onRemove: (index: number) => void;
}

const AttachmentsList: React.FC<AttachmentsListProps> = ({ attachments, onRemove }) => {
  if (attachments.length === 0) return null;
  
  return (
    <div className="flex flex-wrap gap-2 mb-2">
      {attachments.map((file, index) => (
        <Badge key={index} variant="secondary" className="flex items-center gap-1">
          {file.type.includes('image') ? <Image className="h-3 w-3" /> : <File className="h-3 w-3" />}
          <span className="max-w-[150px] truncate">{file.name}</span>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-4 w-4 ml-1 p-0" 
            onClick={() => onRemove(index)}
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
    </div>
  );
};

export default AttachmentsList;
