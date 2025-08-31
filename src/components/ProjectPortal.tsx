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