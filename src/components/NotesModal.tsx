import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Mic, 
  Camera, 
  Video, 
  Type,
  X,
  Send
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface NotesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NotesModal = ({ open, onOpenChange }: NotesModalProps) => {
  const [noteContent, setNoteContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();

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

  const handleAttachMedia = () => {
    toast({
      title: "Media attachment",
      description: "Photo/video attachment feature coming soon.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b border-border">
          <DialogTitle className="text-lg font-medium">Create Note</DialogTitle>
        </DialogHeader>
        
        <div className="p-6">
          <div className="relative">
            <Textarea
              placeholder="Ask anything"
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              className="min-h-[120px] resize-none border-2 rounded-2xl px-6 py-4 text-base placeholder:text-muted-foreground focus:border-primary"
            />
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
                size="sm"
                variant="ghost"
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
      </DialogContent>
    </Dialog>
  );
};

export default NotesModal;