import React from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Type, Camera, Video } from 'lucide-react';

interface NoteTypeSelectorProps {
  selectedType: 'text' | 'voice' | 'photo' | 'video';
  onTypeChange: (type: 'text' | 'voice' | 'photo' | 'video') => void;
}

const NoteTypeSelector = ({ selectedType, onTypeChange }: NoteTypeSelectorProps) => {
  const noteTypes = [
    { type: 'text' as const, icon: Type, label: 'Text' },
    { type: 'voice' as const, icon: Mic, label: 'Voice' },
    { type: 'photo' as const, icon: Camera, label: 'Photo' },
    { type: 'video' as const, icon: Video, label: 'Video' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4">
      {noteTypes.map(({ type, icon: Icon, label }) => (
        <Button
          key={type}
          variant={selectedType === type ? "default" : "secondary"}
          onClick={() => onTypeChange(type)}
          className="flex flex-col items-center space-y-2 h-auto py-4 transition-smooth"
        >
          <Icon className="w-6 h-6" />
          <span className="text-sm font-medium">{label}</span>
        </Button>
      ))}
    </div>
  );
};

export default NoteTypeSelector;