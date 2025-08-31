import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle, FileText, ArrowRight, MoreHorizontal } from 'lucide-react';

interface ProjectPortalProps {
  projectName: string;
  userName: string;
  onNavigateToNotes: () => void;
}

const ProjectPortal = ({ projectName, userName, onNavigateToNotes }: ProjectPortalProps) => {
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
        <div>
          <h1 className="text-lg sm:text-xl font-semibold text-foreground">
            Good Morning, {userName}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {currentDate}
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Action Items */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle className="text-primary" size={18} />
              Awaiting Your Action
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {actionItems.length > 0 ? (
              <div className="space-y-2">
                {actionItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                    <Badge 
                      variant={item.priority === 'high' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-muted-foreground text-sm">You're all caught up on your tasks.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Bell className="text-primary" size={18} />
                Announcements
              </div>
              <Badge variant="secondary" className="text-xs">
                {announcements.length} of 2
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="p-3 rounded-lg bg-primary/5 border border-primary/20"
              >
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bell size={12} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground">
                      {announcement.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {announcement.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Your Top Apps */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your Top Apps</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">F</span>
              </div>
              <span className="text-sm font-medium">Finances</span>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20 cursor-pointer">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground text-xs font-bold">A</span>
              </div>
              <span className="text-sm font-medium">Academics</span>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <span className="text-sm font-medium">Personal Information</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          onClick={onNavigateToNotes}
          size="icon"
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <FileText size={20} />
        </Button>
      </div>
    </div>
  );
};

export default ProjectPortal;