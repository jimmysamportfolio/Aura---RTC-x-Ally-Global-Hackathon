import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Type, 
  Mic, 
  Camera, 
  Video, 
  Play, 
  Download,
  MoreVertical,
  Clock
} from 'lucide-react';

interface Note {
  id: string;
  type: 'text' | 'voice' | 'photo' | 'video';
  content?: string;
  files?: File[];
  blob?: Blob;
  timestamp: string;
}

interface NotesListProps {
  notes: Note[];
}

const NotesList = ({ notes }: NotesListProps) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return <Type className="w-4 h-4" />;
      case 'voice': return <Mic className="w-4 h-4" />;
      case 'photo': return <Camera className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      default: return <Type className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'text': return 'bg-blue-100 text-blue-800';
      case 'voice': return 'bg-green-100 text-green-800';
      case 'photo': return 'bg-purple-100 text-purple-800';
      case 'video': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (notes.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Type className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No notes yet</h3>
        <p className="text-muted-foreground">
          Start by creating your first note above
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 px-4 pb-4">
      <h2 className="text-lg font-semibold text-foreground mb-4">Recent Notes</h2>
      {notes.map((note) => (
        <Card key={note.id} className="p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <Badge variant="secondary" className={`${getTypeColor(note.type)} border-0`}>
                {getTypeIcon(note.type)}
                <span className="ml-1 capitalize">{note.type}</span>
              </Badge>
            </div>
            
            <div className="flex-1 min-w-0">
              {note.type === 'text' && (
                <p className="text-foreground text-sm leading-relaxed">
                  {note.content}
                </p>
              )}
              
              {note.type === 'voice' && (
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Play className="w-3 h-3" />
                  </Button>
                  <span className="text-sm text-muted-foreground">Voice recording</span>
                </div>
              )}
              
              {(note.type === 'photo' || note.type === 'video') && note.files && (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {note.files.length} {note.type}(s) uploaded
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {note.files.slice(0, 3).map((file, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {file.name.split('.').pop()?.toUpperCase()}
                      </Badge>
                    ))}
                    {note.files.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{note.files.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{formatTimestamp(note.timestamp)}</span>
                </div>
                
                <Button size="sm" variant="ghost">
                  <MoreVertical className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default NotesList;