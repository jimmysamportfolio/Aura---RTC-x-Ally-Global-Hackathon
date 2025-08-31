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
  const [selectedType, setSelectedType] = useState<'text' | 'voice' | 'photo' | 'video'>('text');
  const [noteContent, setNoteContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();

  const noteTypes = [
    { type: 'text' as const, icon: Type, label: 'Text', active: selectedType === 'text' },
    { type: 'voice' as const, icon: Mic, label: 'Voice', active: selectedType === 'voice' },
    { type: 'photo' as const, icon: Camera, label: 'Photo', active: selectedType === 'photo' },
    { type: 'video' as const, icon: Video, label: 'Video', active: selectedType === 'video' },
  ];

  const handleSaveNote = () => {
    if (!noteContent.trim() && selectedType === 'text') {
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b border-border">
          <DialogTitle className="text-lg font-medium">Create Note</DialogTitle>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          {/* Note Type Selector */}
          <div className="flex items-center justify-center space-x-2">
            {noteTypes.map(({ type, icon: Icon, label, active }) => (
              <Button
                key={type}
                variant={active ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className="flex items-center space-x-2 rounded-full px-4 py-2"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </Button>
            ))}
          </div>

          {/* Input Area */}
          <div className="space-y-4">
            {selectedType === 'text' && (
              <div className="relative">
                <Textarea
                  placeholder="Ask anything"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="min-h-[120px] resize-none border-2 rounded-2xl px-6 py-4 text-base placeholder:text-muted-foreground focus:border-primary"
                />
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
            )}

            {selectedType === 'voice' && (
              <div className="text-center space-y-6 py-8">
                <div className="flex justify-center">
                  <Button
                    size="lg"
                    variant={isRecording ? "destructive" : "default"}
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className="w-20 h-20 rounded-full"
                  >
                    <Mic className="w-8 h-8" />
                  </Button>
                </div>
                <p className="text-muted-foreground text-lg">
                  {isRecording ? "Recording... Tap to stop" : "Tap to start recording"}
                </p>
              </div>
            )}

            {(selectedType === 'photo' || selectedType === 'video') && (
              <div className="text-center space-y-6 py-8">
                <div className="flex justify-center">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-20 h-20 rounded-full"
                  >
                    {selectedType === 'photo' ? (
                      <Camera className="w-8 h-8" />
                    ) : (
                      <Video className="w-8 h-8" />
                    )}
                  </Button>
                </div>
                <p className="text-muted-foreground text-lg">
                  Tap to capture {selectedType}
                </p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotesModal;