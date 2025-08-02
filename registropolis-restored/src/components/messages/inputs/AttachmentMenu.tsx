
import React, { useRef, ChangeEvent } from 'react';
import { Paperclip, Image, File, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';

interface AttachmentMenuProps {
  onFileSelect: (files: File[]) => void;
  disabled?: boolean;
}

const AttachmentMenu: React.FC<AttachmentMenuProps> = ({ onFileSelect, disabled = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleAttachment = (type: 'image' | 'file' | 'location') => {
    if (disabled) return;
    
    if (type === 'location') {
      toast({
        title: "Location sharing",
        description: "Location sharing would be enabled in a real app",
      });
      return;
    }
    
    // Set accept attribute based on type
    if (fileInputRef.current) {
      fileInputRef.current.accept = type === 'image' ? 'image/*' : '*/*';
      fileInputRef.current.click();
    }
  };

  const handleFileSelection = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && !disabled) {
      const filesArray = Array.from(e.target.files);
      onFileSelect(filesArray);
      
      toast({
        title: "Files selected",
        description: `${filesArray.length} file(s) added`,
      });
      
      // Reset input value to allow selecting the same file again
      e.target.value = '';
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        multiple
        onChange={handleFileSelection}
        disabled={disabled}
      />
      
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full" disabled={disabled}>
            <Paperclip className="h-5 w-5 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-2">
          <div className="space-y-1">
            <Button 
              variant="ghost" 
              className="w-full justify-start" 
              onClick={() => handleAttachment('image')}
              disabled={disabled}
            >
              <Image className="h-4 w-4 mr-2" />
              Image
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start" 
              onClick={() => handleAttachment('file')}
              disabled={disabled}
            >
              <File className="h-4 w-4 mr-2" />
              Document
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start" 
              onClick={() => handleAttachment('location')}
              disabled={disabled}
            >
              <MapPin className="h-4 w-4 mr-2" />
              Location
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
};

export default AttachmentMenu;
