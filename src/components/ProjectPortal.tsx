import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, CheckCircle, FileText, ArrowRight, MoreHorizontal, Plus } from 'lucide-react';
import NotesModal from './NotesModal';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProjectPortalProps {
  projectName: string;
  userName: string;
  onNavigateToNotes: () => void;
}

const ProjectPortal = ({ projectName, userName, onNavigateToNotes }: ProjectPortalProps) => {
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const { user, userRole } = useAuth();
  const { t } = useLanguage();
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const actionItems = [
    {
      id: 1,
      title: "Review quarterly report",
      status: "pending",
      priority: "high"
    },
    {
      id: 2,
      title: "Update project timeline",
      status: "pending",
      priority: "medium"
    }
  ];

  const announcements = [
    {
      id: 1,
      title: "Team Meeting Scheduled",
      content: "Project sync meeting scheduled for tomorrow at 2 PM",
      type: "meeting"
    },
    {
      id: 2,
      title: "Deadline Reminder",
      content: "Phase 1 deliverables due end of week",
      type: "deadline"
    }
  ];

  return (
    <div className="min-h-screen bg-surface pb-20">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder-user.jpg" alt={user?.email} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-foreground">
                {t('portal.welcome')}, {userName}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {currentDate}
              </p>
            </div>
          </div>
          {userRole && (
            <Badge variant={userRole === 'admin' ? 'default' : 'secondary'} className="text-xs">
              {userRole === 'admin' ? 'Admin' : 'User'}
            </Badge>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Action Items & Announcements Side by Side */}
        <div className="grid grid-cols-2 gap-4">
          {/* Action Items */}
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center space-y-2">
                <CheckCircle className="text-primary" size={24} />
                <div className="text-2xl font-bold text-foreground">{actionItems.length}</div>
                <div className="text-sm font-medium text-foreground">Awaiting Your Action</div>
              </div>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center space-y-2">
                <Bell className="text-primary" size={24} />
                <div className="text-2xl font-bold text-foreground">{announcements.length}</div>
                <div className="text-sm font-medium text-foreground">Announcements</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Information */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="text-primary" size={18} />
              Project: {projectName}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Status</p>
                <Badge variant="secondary" className="text-xs">In Progress</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Due Date</p>
                <p className="text-sm font-medium">May 15, 2024</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Team Members</p>
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">JD</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-xs font-medium text-secondary-foreground">AS</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-xs font-medium text-accent-foreground">MK</span>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Progress</p>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-xs text-muted-foreground">65% Complete</p>
            </div>
          </CardContent>
        </Card>

        {/* Main Action Button */}
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onNavigateToNotes}>
          <CardContent className="p-6 text-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <FileText className="text-primary" size={32} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {t('portal.description')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Click here to start capturing your notes
                </p>
              </div>
              <Button className="mt-2">
                {t('portal.viewNotes')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
        <Button
          onClick={() => setIsNotesModalOpen(true)}
          size="icon"
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <Plus size={20} />
        </Button>
      </div>

      {/* Notes Modal */}
      <NotesModal 
        open={isNotesModalOpen} 
        onOpenChange={setIsNotesModalOpen} 
      />
    </div>
  );
};

export default ProjectPortal;