import React, { useState } from 'react';
import Header from '@/components/Header';
import NoteTypeSelector from '@/components/NoteTypeSelector';
import NoteInput from '@/components/NoteInput';
import NotesList from '@/components/NotesList';

interface Note {
  id: string;
  type: 'text' | 'voice' | 'photo' | 'video';
  content?: string;
  files?: File[];
  blob?: Blob;
  timestamp: string;
}

const Index = () => {
  const [selectedNoteType, setSelectedNoteType] = useState<'text' | 'voice' | 'photo' | 'video'>('text');
  const [notes, setNotes] = useState<Note[]>([]);

  const handleSaveNote = (note: Note) => {
    setNotes(prev => [note, ...prev]);
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      
      <main className="max-w-4xl mx-auto">
        <div className="bg-surface-elevated border-b border-border">
          <NoteTypeSelector 
            selectedType={selectedNoteType}
            onTypeChange={setSelectedNoteType}
          />
        </div>
        
        <div className="py-6">
          <NoteInput 
            type={selectedNoteType}
            onSave={handleSaveNote}
          />
          
          <NotesList notes={notes} />
        </div>
      </main>
    </div>
  );
};

export default Index;
