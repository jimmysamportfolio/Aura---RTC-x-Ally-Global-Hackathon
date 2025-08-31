import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Plus, 
  Mic, 
  X,
  Send
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface NotesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NotesModal = ({ open, onOpenChange }: NotesModalProps) => {
  const [noteContent, setNoteContent] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();

  // Placeholder events
  const events = [
    { id: '1', name: 'Weekly Team Meeting' },
    { id: '2', name: 'Project Kickoff' },
    { id: '3', name: 'Client Presentation' },
    { id: '4', name: 'Product Review' },
    { id: '5', name: 'Sprint Planning' },
  ];

  useEffect(() => {
    if (noteContent.length > 0 || isRecording) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  }, [noteContent, isRecording]);

  const handleSaveNote = () => {
    if (!noteContent.trim()) {
      toast({
        title: "Empty note",
        description: "Please enter some content before saving.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Note saved",
      description: "Your note has been saved successfully.",
    });
    
    setNoteContent('');
    onOpenChange(false);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    toast({
      title: "Recording started",
      description: "Speak your note now...",
    });
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    toast({
      title: "Recording completed",
      description: "Your voice note has been captured.",
    });
  };

  const handleAttachMedia = () => {
    toast({
      title: "Media attachment",
      description: "Photo/video attachment feature coming soon.",
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-black/20"
        onClick={() => onOpenChange(false)}
      />
      
      {/* Modal Container */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className={`
          w-full max-w-2xl
          bg-background rounded-3xl shadow-xl
          transition-all duration-500 ease-out
          ${isExpanded ? 'h-[70vh]' : 'h-32'}
          flex flex-col
        `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border flex-shrink-0">
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground">{format(new Date(), 'EEEE, MMMM d')}</span>
            <h2 className="text-lg font-medium">Create Note</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="rounded-full p-2 h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Content */}
        <div className="flex-1 p-6 flex flex-col min-h-0">
          <div className={`
            flex flex-col space-y-4 h-full
            ${isExpanded ? 'justify-start' : 'justify-center'}
          `}>
            {/* Event Selector */}
            <div className="w-full">
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger className="w-full rounded-2xl border-2 px-6 py-4 text-base">
                  <SelectValue placeholder="Select an event (optional)" />
                </SelectTrigger>
                <SelectContent>
                  {events.map((event) => (
                    <SelectItem key={event.id} value={event.id}>
                      {event.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Textarea Container */}
            <div className="flex-1 relative">
              <Textarea
                placeholder="Ask anything"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className={`
                  w-full h-full resize-none border-2 rounded-2xl px-6 py-4 text-base 
                  placeholder:text-muted-foreground focus:border-primary
                  transition-all duration-300
                  ${isExpanded ? 'min-h-[200px]' : 'min-h-[80px]'}
                `}
              />
              
              {/* Bottom Controls - positioned relative to textarea */}
              <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                <Button
                  onClick={handleAttachMedia}
                  size="sm"
                  variant="ghost"
                  className="rounded-full p-2 h-8 w-8"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                <Button
                  onClick={isRecording ? handleStopRecording : handleStartRecording}
                  size="sm"
                  variant={isRecording ? "destructive" : "ghost"}
                  className="rounded-full p-2 h-8 w-8"
                >
                  <Mic className="w-4 h-4" />
                </Button>
                <Button
                  onClick={handleSaveNote}
                  size="sm"
                  className="rounded-full p-2 h-8 w-8"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
              </div>
      </div>
    </div>
  );
};

export default NotesModal;