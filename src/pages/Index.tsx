import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import NoteTypeSelector from '@/components/NoteTypeSelector';
import NoteInput from '@/components/NoteInput';
import NotesList from '@/components/NotesList';
import ProjectPortal from '@/components/ProjectPortal';

interface Note {
  id: string;
  type: 'text' | 'voice' | 'photo' | 'video';
  content?: string;
  files?: File[];
  blob?: Blob;
  timestamp: string;
}

const Index = () => {
  const { t } = useLanguage();
  const [selectedNoteType, setSelectedNoteType] = useState<'text' | 'voice' | 'photo' | 'video'>('text');
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentView, setCurrentView] = useState<'portal' | 'notes'>('portal');

  const handleSaveNote = (note: Note) => {
    setNotes(prev => [note, ...prev]);
  };

  const handleNavigateToNotes = () => {
    setCurrentView('notes');
  };

  const handleBackToPortal = () => {
    setCurrentView('portal');
  };

  if (currentView === 'portal') {
    return (
      <ProjectPortal 
        projectName={t('project.name')}
        userName={t('user.name')}
        onNavigateToNotes={handleNavigateToNotes}
      />
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Header onBackToPortal={handleBackToPortal} />
      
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
