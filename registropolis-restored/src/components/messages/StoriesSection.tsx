
import React, { useState } from 'react';
import StoryBubble from './StoryBubble';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Sample story data - in a real app, this would come from a database
const stories = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    items: [
      {
        id: '1',
        type: 'image',
        url: 'https://source.unsplash.com/random/800x1200?city',
        time: '2 hours ago'
      },
      {
        id: '2',
        type: 'image',
        url: 'https://source.unsplash.com/random/800x1200?nature',
        time: '3 hours ago'
      }
    ]
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Jane Smith',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    items: [
      {
        id: '1',
        type: 'image',
        url: 'https://source.unsplash.com/random/800x1200?travel',
        time: '5 hours ago'
      }
    ]
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Alex Johnson',
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
    items: [
      {
        id: '1',
        type: 'image',
        url: 'https://source.unsplash.com/random/800x1200?food',
        time: '30 min ago'
      }
    ]
  },
  {
    id: '4',
    user: {
      id: '4',
      name: 'Emily Davis',
      avatar: 'https://i.pravatar.cc/150?img=9',
    },
    items: [
      {
        id: '1',
        type: 'image',
        url: 'https://source.unsplash.com/random/800x1200?beach',
        time: '1 day ago'
      }
    ]
  },
  {
    id: '5',
    user: {
      id: '5',
      name: 'Your Story',
      avatar: 'https://i.pravatar.cc/150?img=20',
      isYou: true
    },
    items: []
  }
];

interface StoryViewerProps {
  story: typeof stories[0];
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ story, onClose, onNext, onPrevious }) => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  
  // For an empty story (Your Story) show an upload option
  if (story.items.length === 0) {
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center bg-black/90 text-white">
        <div className="absolute top-4 right-4">
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white">
            <X className="h-6 w-6" />
          </Button>
        </div>
        
        <div className="text-center px-4">
          <h3 className="text-xl font-medium mb-2">Add to Your Story</h3>
          <p className="text-sm text-gray-300 mb-6">Share a photo or write something</p>
          <Button className="mb-4">Upload Photo</Button>
          <Button variant="outline" className="text-white border-white">Write Something</Button>
        </div>
      </div>
    );
  }
  
  const currentItem = story.items[currentItemIndex];
  
  const handleNext = () => {
    if (currentItemIndex < story.items.length - 1) {
      setCurrentItemIndex(prev => prev + 1);
    } else {
      onNext();
      setCurrentItemIndex(0);
    }
  };
  
  const handlePrevious = () => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(prev => prev - 1);
    } else {
      onPrevious();
      setCurrentItemIndex(0);
    }
  };
  
  return (
    <div className="relative h-full w-full flex flex-col">
      <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white">
          <X className="h-6 w-6" />
        </Button>
      </div>
      
      <div className="relative flex-1">
        {/* Image/Video Content */}
        <img 
          src={currentItem.url} 
          alt="Story" 
          className="w-full h-full object-contain bg-black"
        />
        
        {/* User info */}
        <div className="absolute top-4 left-4 flex items-center gap-2 text-white">
          <img 
            src={story.user.avatar} 
            alt={story.user.name} 
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="font-medium">{story.user.name}</span>
          <span className="text-xs opacity-80">{currentItem.time}</span>
        </div>
        
        {/* Navigation controls */}
        <button 
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 rounded-full p-1"
          onClick={handlePrevious}
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        
        <button 
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 rounded-full p-1"
          onClick={handleNext}
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>
      </div>
    </div>
  );
};

const StoriesSection: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<typeof stories[0] | null>(null);
  const [storyIndex, setStoryIndex] = useState(0);
  
  const handleOpenStory = (index: number) => {
    setStoryIndex(index);
    setSelectedStory(stories[index]);
  };
  
  const handleCloseStory = () => {
    setSelectedStory(null);
  };
  
  const handleNextStory = () => {
    const nextIndex = (storyIndex + 1) % stories.length;
    setStoryIndex(nextIndex);
    setSelectedStory(stories[nextIndex]);
  };
  
  const handlePreviousStory = () => {
    const prevIndex = storyIndex === 0 ? stories.length - 1 : storyIndex - 1;
    setStoryIndex(prevIndex);
    setSelectedStory(stories[prevIndex]);
  };
  
  return (
    <div className="px-2 py-4 overflow-x-auto flex space-x-3 border-b border-border no-scrollbar">
      {stories.map((story, index) => (
        <StoryBubble
          key={story.id}
          imageUrl={story.user.avatar}
          name={story.user.name}
          isYou={story.user.isYou}
          hasUnviewed={!story.user.isYou && story.items.length > 0}
          onClick={() => handleOpenStory(index)}
        />
      ))}
      
      <Dialog open={!!selectedStory} onOpenChange={(open) => !open && handleCloseStory()}>
        <DialogContent className="sm:max-w-3xl max-h-[80vh] p-0 overflow-hidden">
          {selectedStory && (
            <StoryViewer 
              story={selectedStory} 
              onClose={handleCloseStory}
              onNext={handleNextStory}
              onPrevious={handlePreviousStory}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StoriesSection;
