import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { 
  Mic, 
  MicOff, 
  Square, 
  Play, 
  Pause, 
  Upload, 
  Plus,
  Trash2 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

interface NoteInputProps {
  type: 'text' | 'voice' | 'photo' | 'video';
  onSave: (note: any) => void;
}

const NoteInput = ({ type, onSave }: NoteInputProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [textContent, setTextContent] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleStartRecording = () => {
    setIsRecording(true);
    // In a real app, you'd implement actual recording here
    toast({
      title: "Recording started",
      description: "Speak your note now...",
    });
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // Simulate recorded content
    const simulatedBlob = new Blob(['simulated audio'], { type: 'audio/wav' });
    setRecordedBlob(simulatedBlob);
    toast({
      title: "Recording completed",
      description: "Your voice note has been captured.",
    });
  };

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast({
        title: "Files uploaded",
        description: `${newFiles.length} file(s) added to your note.`,
      });
    }
  };

  const handleSave = () => {
    let noteContent = {};
    
    switch (type) {
      case 'text':
        if (!textContent.trim()) {
          toast({
            title: "Empty note",
            description: "Please enter some text before saving.",
            variant: "destructive",
          });
          return;
        }
        noteContent = { type: 'text', content: textContent };
        break;
      case 'voice':
        if (!recordedBlob) {
          toast({
            title: "No recording",
            description: "Please record a voice note before saving.",
            variant: "destructive",
          });
          return;
        }
        noteContent = { type: 'voice', blob: recordedBlob };
        break;
      case 'photo':
      case 'video':
        if (uploadedFiles.length === 0) {
          toast({
            title: "No files",
            description: `Please upload at least one ${type} before saving.`,
            variant: "destructive",
          });
          return;
        }
        noteContent = { type, files: uploadedFiles };
        break;
    }

    onSave({
      ...noteContent,
      timestamp: new Date().toISOString(),
      id: Date.now().toString(),
    });

    // Reset form
    setTextContent('');
    setRecordedBlob(null);
    setUploadedFiles([]);
    
    toast({
      title: "Note saved",
      description: "Your note has been saved successfully.",
    });
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <Card className="p-4 mx-4 mb-4">
      <div className="space-y-4">
        {type === 'text' && (
          <Textarea
            placeholder={t('notes.input.placeholder')}
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            rows={6}
            className="resize-none"
          />
        )}

        {type === 'voice' && (
          <div className="text-center space-y-4">
            {!recordedBlob ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <Button
                    size="lg"
                    variant={isRecording ? "destructive" : "default"}
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className="w-24 h-24 rounded-full"
                  >
                    {isRecording ? (
                      <Square className="w-8 h-8" />
                    ) : (
                      <Mic className="w-8 h-8" />
                    )}
                  </Button>
                </div>
                <p className="text-muted-foreground">
                  {isRecording ? "Recording... Tap to stop" : "Tap to start recording"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-center items-center space-x-4">
                  <Button size="sm" variant="outline">
                    <Play className="w-4 h-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground">Voice note recorded</span>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setRecordedBlob(null)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {(type === 'photo' || type === 'video') && (
          <div className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={type === 'photo' ? 'image/*' : 'video/*'}
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
            />
            
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="w-full"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload {type === 'photo' ? 'Photos' : 'Videos'}
            </Button>

            {uploadedFiles.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="relative">
                    <div className="bg-muted rounded-lg p-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="truncate">{file.name}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFile(index)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {(file.size / 1024 / 1024).toFixed(1)} MB
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <Button 
          onClick={handleSave} 
          className="w-full"
          size="lg"
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('notes.save')}
        </Button>
      </div>
    </Card>
  );
};

export default NoteInput;